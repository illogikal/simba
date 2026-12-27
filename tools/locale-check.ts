/**
 * Reports locale keys nothing references, and references no locale has.
 *
 *   bun run locale:check
 *
 * There are nearly four thousand strings across five languages. Rot in that is invisible: a
 * component is deleted and its words stay behind, a key is renamed and the old one lingers, a
 * reference is misspelt and the page quietly shows `[missing "…"]` on a path nobody walks. This
 * says so.
 *
 * **It derives the dynamic families rather than keeping a list of them.** Around sixty call sites
 * build their key, `t("components.{id}.name")` and the like. A hand-kept allowlist of those
 * prefixes would be one more thing to forget, so the scan turns each interpolated call into a
 * pattern — `{…}` becomes one path segment — and a key counts as referenced if any pattern matches
 * it. Add a call site and it is covered; delete one and its keys go dead, which is the point.
 *
 * **The component keys are resolved by running the specs, not by reading them.** `defineDocs` builds
 * its keys with a template literal — `` t(`${base}.${path}`) `` — where `base` is the component and
 * `path` comes from the spec's own prop, slot, event and preset names. No scan of the source can
 * resolve that, and a pattern broad enough to cover it (`components.*.*.*`) would excuse every dead
 * component key, which is most of them. So the check loads every spec and touches every field that
 * carries words; the getters call `t`, `t` notes the key it was asked for (`i18n/seen.ts`), and the
 * result is the exact set those specs read. A prop removed from a spec leaves its description
 * genuinely unreachable, and this says so.
 *
 * What it still cannot see: a key held in a variable (`t(someKey)`). The count is reported.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

// before anything imports `t`: the recording in i18n/seen.ts is behind this
process.env.NODE_ENV = "development";

const root = resolve(import.meta.dir, "..");
const srcDir = join(root, "apps/docs/src");
const check = process.argv.includes("--check");

/** CLDR plural forms: a reference to the parent covers these leaves. */
const PLURALS = new Set(["zero", "one", "two", "few", "many", "other"]);

/** Strips `//` and `#` line comments, so an example key in a comment is not read as a reference. */
function withoutComments(text: string): string {
	return text
		.split("\n")
		.map((line) => line.replace(/^\s*(?:\/\/|#(?!\{)).*$/, ""))
		.join("\n");
}

function sourceFiles(dir: string, found: string[] = []): string[] {
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) sourceFiles(path, found);
		else if (/\.(imba|ts)$/.test(entry.name) && !entry.name.includes(".generated.") && !/locales\//.test(path)) {
			found.push(path);
		}
	}
	return found;
}

/** Every leaf key of a messages tree, as the dotted path `t` takes. */
function leaves(node: unknown, at = "", out: string[] = []): string[] {
	for (const [key, value] of Object.entries(node as Record<string, unknown>)) {
		const path = at ? `${at}.${key}` : key;
		if (typeof value === "string") out.push(path);
		else if (value && typeof value === "object") leaves(value, path, out);
	}
	return out;
}

/**
 * Every key a file refers to: the literal ones, and a pattern for each built one.
 *
 * It matches `t("…")`, `t('…')`, `tIn(code, "…")` and `i18n.t("…")` — the last because
 * `setLibraryStrings` reaches the `library.*` keys that way rather than through `t`.
 */
function referencesIn(text: string): { literal: string[]; patterns: string[]; unresolved: number } {
	const literal: string[] = [];
	const patterns: string[] = [];
	let unresolved = 0;
	const calls = /(?:\bi18n\.t|\btIn|\bt)\(\s*(?:[A-Za-z_$][\w$.]*\s*,\s*)?(["'])([^"']*)\1/g;
	for (const [, , key] of text.matchAll(calls)) {
		// `<…>` or a space means prose: a key written out in a comment or a doc string
		if (!key || /[<>\s]/.test(key)) continue;
		if (key.includes("{")) patterns.push(key.replace(/\{[^}]*\}/g, "\u0000"));
		else literal.push(key);
	}
	// a key held in a variable: nothing in the source says what it is
	for (const _ of text.matchAll(/(?:\bi18n\.t|\btIn|\bt)\(\s*[A-Za-z_$][\w$.]*\s*\)/g)) unresolved++;
	return { literal, patterns, unresolved };
}

const files = sourceFiles(srcDir);
const literal = new Set<string>();
const patterns = new Set<string>();
let unresolved = 0;
for (const file of files) {
	const found = referencesIn(withoutComments(readFileSync(file, "utf8")));
	for (const key of found.literal) literal.add(key);
	for (const key of found.patterns) patterns.add(key);
	unresolved += found.unresolved;
}

/**
 * A built key becomes a pattern. A placeholder in the middle — `components.{id}.name` — is bounded
 * by text on both sides and stands for exactly one path segment. A placeholder at the **end** can
 * stand for a whole path, because a page often wraps `t` in a helper that prefixes:
 *
 *     def say key, options = {}
 *         t("showcase.admin.{key}", options)
 *     say("columns.{key}")          # → showcase.admin.columns.email
 *
 * so a trailing one matches any depth. The cost is honest: every key under such a prefix counts as
 * reachable, and a dead one there cannot be told from a live one without running the page.
 */
const matchers = [...patterns].map((p) => {
	const parts = p.split("\u0000").map(quoted);
	const trailing = p.endsWith("\u0000");
	const body = parts.join("[^.]+");
	return new RegExp(`^${trailing ? `${body.replace(/\[\^\.\]\+$/, ".+")}` : body}$`);
});
function quoted(part: string): string {
	return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Every key the component specs read, by running them: see the note at the top.
const { loadAllDocs } = await import(join(srcDir, "docs/registry.ts"));
const { seenAnywhere, seenOptional } = await import(join(srcDir, "i18n/seen.ts"));
for (const spec of await loadAllDocs()) {
	void spec.name;
	void spec.description;
	for (const prop of Object.values(spec.props ?? {}) as Record<string, unknown>[]) {
		void prop.description;
		void prop.placeholder;
	}
	// an enum prop's option labels are `docs.values.<value>`, built the same way
	for (const prop of Object.values(spec.props ?? {}) as Record<string, unknown>[])
		for (const option of (prop.options ?? []) as Record<string, unknown>[]) void option.label;
	for (const slot of (spec.slots ?? []) as Record<string, unknown>[]) void slot.description;
	for (const event of (spec.events ?? []) as Record<string, unknown>[]) void event.description;
	for (const preset of (spec.presets ?? []) as Record<string, unknown>[]) void preset.name;
}
// `app.imba` names each guide with `t(g.key)`, a key held in the guide list rather than written
// out, so the list is read here as well.
const { GUIDES } = await import(join(srcDir, "docs/guides.ts"));
for (const guide of GUIDES as { key: string }[]) literal.add(guide.key);

for (const key of seenAnywhere()) literal.add(key);

const en = (await import(join(srcDir, "i18n/locales/en.ts"))).default as Record<string, unknown>;
const keys = leaves(en);

/** Whether anything in the source can reach this key. */
function referenced(key: string): boolean {
	if (literal.has(key)) return true;
	// a plural leaf is reached through its parent: t('showcase.lines', { count })
	const cut = key.lastIndexOf(".");
	if (cut > 0 && PLURALS.has(key.slice(cut + 1)) && referenced(key.slice(0, cut))) return true;
	return matchers.some((m) => m.test(key));
}

const dead = keys.filter((key) => !referenced(key));
// A key asked for with a `defaultValue` is allowed not to exist: `defineDocs` asks every prop for
// a placeholder and most props have none.
const spare = new Set<string>(seenOptional());
const missing = [...literal].filter(
	(key) => !spare.has(key) && !keys.includes(key) && !keys.some((k) => k.startsWith(`${key}.`)),
);

console.log(`locale: ${keys.length} keys, ${literal.size} literal references, ${patterns.size} built`);
if (unresolved) console.log(`  ${unresolved} call(s) pass a key held in a variable; those cannot be resolved here`);

if (missing.length) {
	console.log(`\n${missing.length} reference(s) no locale has:`);
	for (const key of missing.sort()) console.log(`  ${key}`);
}
if (dead.length) {
	console.log(`\n${dead.length} key(s) nothing references:`);
	const bySection = new Map<string, string[]>();
	for (const key of dead.sort()) {
		const section = key.split(".")[0] as string;
		bySection.set(section, [...(bySection.get(section) ?? []), key]);
	}
	for (const [section, list] of [...bySection].sort((a, b) => b[1].length - a[1].length)) {
		console.log(`  ${section} (${list.length})`);
		for (const key of list) console.log(`    ${key}`);
	}
}
if (!dead.length && !missing.length) console.log("locale: every key is reachable, every reference exists");

// Only a missing reference fails a build: it is a page showing `[missing "…"]`. A dead key is
// something to tidy, and failing `bun run lint` over one would make deleting a page a two-step job.
if (check && missing.length) {
	console.error(`\n${missing.length} reference(s) no locale has — see above`);
	process.exit(1);
}
console.log(
	`\n${relative(process.cwd(), srcDir)}: scanned ${files.length} files` +
		(dead.length ? `; the dead keys above are reported, not an error` : ""),
);
