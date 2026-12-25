# Packs that need a source

The nineteen packs that ship today are all *closed*: the data is either a constant (blood types,
the NATO alphabet), derived from the engine's own CLDR (countries, currencies, languages), or
written out once and checked yearly. None of them needs the network, which is why `data:check` can
be honest without making a request.

The ones left over are different. Area codes, airports, address formats, bank identifiers and
public holidays all change on someone else's schedule, and the authority is a file on a server
rather than a table in the browser. This note is about how to take those without the library
becoming something that needs a network connection and an account to work.

## The shape

Separate **what a pack is** from **where its rows came from**. A pack keeps its current shape; a
provider is a thing that can answer for one.

```ts
type Provider = {
	id: string;                       // "ourairports", "nager", "loqate"
	tier: "bundled" | "free" | "paid";
	supplies: readonly string[];      // pack ids it can answer for
	fetch(packId: string, o?: FetchOptions): Promise<Entry[]>;

	license: string;                  // "public domain", "CC-BY-4.0", "commercial"
	attribution?: string;             // some free sources REQUIRE this on screen
	auth?: "none" | "key" | "oauth";
	ttl?: number;                     // how long an answer stays fresh, in seconds
};
```

Five rules make this work rather than become a second configuration system.

### 1. The bundled snapshot is never optional

Every fetch-sourced pack ships a dated snapshot in the repo, exactly like the closed packs do. A
provider is an **upgrade**, never a requirement.

That one rule buys most of the value here. The library keeps working with no network, server
rendering stays deterministic, tests do not need fixtures, and an expired API key degrades the app
to last month's airport list instead of an empty picker. It also means the decision "should we pay
for this" can be deferred indefinitely without blocking the component.

### 2. Providers register at runtime; the library imports none of them

The same decision the icon packs took: `registerProvider(…)` at app startup, nothing imported by
default. The library ships no vendor SDK, no API key, no `fetch` to a third party unless the app
asked for it.

This is what keeps "free or paid" from leaking into the component. A paid provider is an npm
package *the app* depends on, adapted to the `Provider` shape in ten lines. Simba never gains a
commercial dependency, and nobody auditing the bundle finds a call to an analytics-adjacent
endpoint they did not ask for.

### 3. Resolution order is explicit, and every answer says who gave it

```
cache → registered providers, in registration order → bundled snapshot
```

The result carries the provider id, so the docs page and any debugging UI can say where a row came
from. "The list is wrong" is a much easier bug when the answer names its source.

### 4. Free versus paid is a property, not a branch

Never `if (paid)`. A provider declares `tier` and `auth`; the application decides what to register
and in what order. A shop with a Loqate contract registers Loqate first and OurAirports second; an
open-source project registers only the free one; neither configuration is a different code path.

### 5. Licence and attribution are load-bearing, not documentation

This is the one that bites, and it is worth stating plainly: **several of the good free sources are
not free to bundle.**

- **Public domain** (OurAirports, NANPA's own files) — bundle freely.
- **CC-BY** (GeoNames) — bundle, but the attribution must appear somewhere a user can see. Not in a
  comment. On screen.
- **ODbL** (OpenFlights, anything OSM-derived) — share-alike. Bundling an ODbL extract into a
  component library can oblige downstream users to license *their* derived database the same way.
  Do not bundle these. Fetch them at runtime if an app opts in, or avoid them.

So `license` and `attribution` are fields on the provider, and `data:check` should fail when a
registered provider requires attribution that the app has not declared it renders. A licence
violation found by a test is a cheap problem; one found by a letter is not.

### What not to do

**Do not auto-apply fetched data over the snapshot in CI.** The drift check should *report* that
the snapshot and the provider disagree, and leave the update to a person. Data that silently
changes under a running product is how a list of countries quietly loses one on a Tuesday.

## Sources worth using, per pack

Licences noted because they decide whether a pack can bundle the data or must fetch it.

### NANP area codes

| | |
|---|---|
| Free | **NANPA**'s own published files — the administrator, so this is the authority rather than a mirror. Effectively public domain. Bundleable. |
| Paid | **Twilio Lookup**, **Telnyx** — these answer a different question (is *this number* valid and what carrier) and are worth it only if that is what you need. |

Cadence: area codes split a few times a year, always with long notice. Yearly is enough.

### Airports

| | |
|---|---|
| Free | **OurAirports** — public domain, ~80k rows, includes IATA and ICAO codes. The right default, and bundleable. |
| Avoid bundling | **OpenFlights** — ODbL, share-alike. Good data, wrong licence for this. |
| Paid | **Amadeus** (self-serve, has a free tier), **Cirium**, **IATA** itself (official, expensive, aimed at airlines). |

Ship a reduced snapshot: large commercial airports only, perhaps 4–5k rows. Nobody fills a form
with a field containing 80,000 options, and the full set is what a provider is for.

### Address and postal formats

| | |
|---|---|
| Free | **Google's libaddressinput** metadata — Apache 2.0, and the thing Chrome itself uses for address autofill. It gives field order, required fields and local labels per country, which is the actual hard part. Bundleable. |
| Paid | **Loqate**, **Smarty**, **Melissa** — these do *verification*, a different job from formatting. |

This is the highest-value one on the list: a correctly ordered address form for 200 countries is a
genuinely hard thing that this data makes easy.

### Bank identifiers

| | |
|---|---|
| Free | The **IBAN registry** (SWIFT publish the structure openly) and ISO 13616 — enough to validate an IBAN's shape and checksum offline, with no lookup. Bundleable, and small. |
| Paid | **SWIFT's BIC directory** — the only authoritative list of actual institutions, and licensed. |

Worth splitting: *format validation* is free, offline and belongs in the library. *Does this bank
exist* is a paid lookup and belongs behind a provider.

### Public holidays

| | |
|---|---|
| Free | **Nager.Date** (MIT, ~100 countries) and **date-holidays** (npm, rule-based rather than a fetched list, so it computes future years offline). |
| Paid | **Calendarific**, **HolidayAPI**, **Abstract** — broader coverage and regional holidays. |

The one pack where a bundled snapshot is genuinely awkward: holidays are per-year, so a snapshot
goes stale on a schedule you cannot control. Prefer the rule-based library, which calculates rather
than looks up.

## Three different shapes, and only one of them is a pack

Writing the above made it look like five more packs. They are not. Sorting them by what they
actually are changes what to build and in what order.

**A pack** — a list of rows someone picks one of, which is what every existing pack is and what
`DataPicker` renders:

- **Area codes.** The only one left of this shape. Small, stable, bundleable, public-domain source.

**Not a pack — structured metadata that drives a form's layout:**

- **Address formats.** libaddressinput gives a format string per country (`"%N%n%O%n%A%n%C, %S %Z"`),
  which fields are required, which are uppercased, a postal-code regex, and what that country calls
  a "state" (province, prefecture, emirate). None of that is an options list. It is the input to an
  **`AddressForm` component** that reorders and relabels its own fields per country, and it is a
  batch of its own.
- **IBAN.** Also not a list: it is a format per country plus a checksum. The library wants a
  *validator*, not a picker. `ibantools` (MIT) does the whole job offline with no data to go stale,
  so this is a thin wrapper rather than a pack.

**Not bundleable — the one that actually needs a provider:**

- **Airports.** A reduced snapshot is bundleable, but the full set is what a provider is for.
- **Holidays.** Per-year, so any snapshot goes stale on a schedule you do not control.

## So: do not build the provider machinery yet

Everything in the first two groups works offline with bundled data. Building `Provider`, the
registry and the resolution order now would be designing against a requirement nothing has.

Build it when the first pack that genuinely cannot be bundled arrives — airports at full size, or
holidays — and let that pack's real needs shape it. The design above is worth keeping as a sketch;
it is not worth implementing speculatively.

## Suggested order

1. **Area codes** — the only remaining pack-shaped item. Small, offline, finishes the pack story.
2. **IBAN validation** — a thin wrapper over `ibantools`, offline, and form validation is a thing
   that is wrong everywhere.
3. **`AddressForm`** — the biggest payoff on the list and a batch of its own, because it is a
   component rather than a pack.
4. **Airports / holidays, with the provider machinery** — last, together, because they are what the
   machinery is for.

## A licence correction

`date-holidays`, which the holidays row above recommends, publishes as **`(ISC AND CC-BY-SA-4.0)`**
— the code is ISC but **the holiday data is share-alike**. That is the same trap as ODbL and the
reason this note exists: a permissive-looking npm package can carry non-permissive data. Check what
a package's licence field actually covers before bundling its data, not just before using its code.
