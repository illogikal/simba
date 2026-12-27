import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'
import { guideAt } from './docs/guides'
import { docIdForPath } from './docs/registry'
import { pageStorage, read, keep } from './docs/storage'
import { hashSource, overrideKey, fromOverrideKey, asMessages } from './i18n/overrides'

# One store for the whole docs site: what outlives a page change.
#
# A tag reads it by being `reactive` (simba/store-tag) and reading a field — no subscription, no
# disposal, and a view or volatile state re-renders the tag the same way a field does. That is
# the whole mechanism; there is nothing to wire.
#
#     import { reactive } from 'simba/store-tag'
#     import { app } from '../app.store'
#
#     export tag SomePage
#         def render
#             <self> app.nav.query
#     reactive(SomePage)
#
# What does NOT belong here: anything a page can throw away when it closes (a dialog being open,
# a hovered row), and anything the reader authors. Theme overrides are a document — they have
# undo, a change log, an export format and an import that reads it back — so this store holds
# which theme is active and `theme-overrides.store` holds the themes. See APP-STORE-PLAN.md.

# Where the reader is.
#
# `imba.router` is still the navigator: it is told to go somewhere, and it changes the address.
# This mirrors what it holds, so every page reads one thing instead of reaching for the router.
# Reads go through the views below rather than `imba.router.pathname`, so the day navigation
# becomes an action here, the call sites do not move.
const RouteModel = types.model('DocsRoute', {
	path: types.optional(types.string, '')
}).views(do(route)
	{
		# The component whose page this is, or ''.
		get docId
			docIdForPath(route.path) or ''

		# The guide whose page this is, or null. A component's page and the home page are null.
		get guide
			guideAt(route.path)

		get isHome
			route.path == '' or route.path == '/'

		# Neither a component, nor a guide, nor home: what the reader sees as "not found".
		get isUnknown
			!route.docId and !route.guide and !route.isHome
	}
).actions(do(route)
	{
		...storeActions(route)

		# Told by the router's own 'change', and by the first render. Nothing else sets this:
		# to go somewhere, use `imba.router.go`, and this follows.
		went: do(path)
			route.path = String(path or '')
	}
)

# What the sidebar's component filter holds.
#
# Which components match is worked out in `app.imba`, not here, because matching compares the
# names as the reader sees them and those come from i18n. The translations are not observable,
# so a view here would not recompute when the language changed — it would go stale, and only on
# a language change, which is the kind of bug that survives a long time.
const NavModel = types.model('DocsNav', {
	query: types.optional(types.string, '')
}).views(do(nav)
	{
		# What to pass to SideNavItem's `highlight`, which marks the matched run in a label.
		get highlight
			nav.query.trim!
	}
).actions(do(nav)
	{
		...storeActions(nav)

		typed: do(value)
			nav.query = String(value or '')

		clear: do
			nav.query = ''
	}
)

# One string someone edited on the page.
#
# `source` is the hash of the text the edit was written against. If that text later changes — the
# English is reworded, say — the edit now describes something the page no longer says, and the
# mismatch is how that is noticed rather than shipped. gettext calls such an entry fuzzy.
const OverrideModel = types.model('TextOverride', {
	locale: types.string
	key: types.string
	value: types.optional(types.string, '')
	source: types.optional(types.string, '')
	createdAt: types.optional(types.number, 0)
	updatedAt: types.optional(types.number, 0)
})

# The site's language, and the text edited on the page.
#
# It holds `locale`, which languages have arrived, and the edits — not the languages themselves.
# `locales/en.ts` is 223 KB as JSON; five of those in this slice would be serialised to storage on
# every change. i18n-js keeps the one copy and does the formatting (plurals, `%{…}`, fallback);
# this says which language is current and what has been edited over it.
#
# Reading it is what makes a render depend on the language: `t()` reads `locale` and the override
# for the key it is asked about, so a language change redraws everything and an edit redraws only
# what shows that string.
const I18nModel = types.model('DocsI18n', {
	locale: types.optional(types.string, 'en')
	overrides: types.map(OverrideModel)
}).volatile(do(i18n)
	# Which languages have been fetched. **Volatile, so it is never part of a snapshot.** It
	# describes this page's memory, not the visitor's choices: a saved `['en', 'de']` restored
	# into a fresh page would claim German was ready when i18n-js had never been given it, and
	# `tIn` would answer in English while saying it had not. Volatile state is still observable,
	# so a render that reads it is redrawn when a language arrives.
	{ loaded: ['en'] }
).views(do(i18n)
	{
		# The edit for a key in the current language, or null. Reading a map entry that is not
		# there is still a read, so a render that asks about a key is redrawn when that key is
		# later edited — and is not redrawn when some other key is.
		textFor: do(key)
			const made = i18n.overrides.get(overrideKey(i18n.locale, key))
			made ? made.value : null

		at: do(locale, key)
			i18n.overrides.get(overrideKey(locale, key)) or null

		has: do(code)
			i18n.loaded.includes(code)

		# Every edit for one language, oldest first.
		forLocale: do(locale)
			const list = []
			for made in Array.from(i18n.overrides.values!)
				list.push(made) if made.locale == locale
			list.sort(do(a, b) a.createdAt - b.createdAt)

		# What the edits for a language amount to: how many, when they started, when they last
		# moved. Worked out rather than stored, so it cannot drift from the edits themselves.
		metaFor: do(locale)
			const list = i18n.forLocale(locale)
			let first = 0
			let last = 0
			for made in list
				first = made.createdAt if !first or (made.createdAt and made.createdAt < first)
				last = made.updatedAt if made.updatedAt > last
			{ count: list.length, createdAt: first, updatedAt: last }

		# The edits whose source text has since changed, as `{ override, now }`. `sourceOf` gives
		# the text a key says today, which is the page's to supply: the store does not hold the
		# languages, so it cannot look it up itself.
		staleIn: do(locale, sourceOf)
			const list = []
			for made in i18n.forLocale(locale)
				continue unless made.source
				const now = sourceOf(made.key)
				list.push({ override: made, now: now }) unless hashSource(String(now or '')) == made.source
			list

		get languages
			i18n.loaded.slice!
	}
).actions(do(i18n)
	{
		...storeActions(i18n)

		# Told by `setLocale`, which fetches the words first. Nothing else sets this.
		wentTo: do(code)
			i18n.locale = String(code or 'en')

		arrived: do(code)
			i18n.loaded = i18n.loaded.concat(code) unless i18n.loaded.includes(code)

		# `was` is the text the edit was made against, which is what the hash is taken over. An
		# edit to a key already edited keeps its `createdAt` and moves its `updatedAt`.
		#
		# An edit made against nothing stores an empty `source`, not the hash of an empty string:
		# `hashSource('')` is a real hash (the FNV basis), so storing it would make "we do not
		# know what this was written against" indistinguishable from "this was written against an
		# empty string", and every such edit would then be reported stale the moment the key had
		# any text at all.
		edit: do(locale, key, value, was = '')
			const at = overrideKey(locale, key)
			const now = Date.now()
			const had = i18n.overrides.get(at)
			const source = was ? hashSource(String(was)) : ''
			if had
				had.value = value
				had.source = source
				had.updatedAt = now
			else
				i18n.overrides.set(at, {
					locale: locale
					key: key
					value: value
					source: source
					createdAt: now
					updatedAt: now
				})

		forget: do(locale, key)
			i18n.overrides.delete(overrideKey(locale, key))

		# Every edit for one language, or all of them when no language is named.
		clear: do(locale = '')
			for at in Array.from(i18n.overrides.keys!)
				i18n.overrides.delete(at) if !locale or fromOverrideKey(at).locale == locale
	}
)

# The site's state, by slice. Deliberately without `storeActions`: a `reset` on the root would
# clear every slice at once, which nothing needs and something would eventually call by mistake.
export const AppStore = types.model('AppStore', {
	route: types.optional(RouteModel, {})
	nav: types.optional(NavModel, {})
	i18n: types.optional(I18nModel, {})
})

# Where each slice that persists is kept. A slice not named here is not saved: `route` is the
# address, which the browser already holds, and `nav` is a filter nobody wants back a day later.
export const STORAGE_KEYS = { i18n: 'docs-app-i18n' }

# Creates the store, starting at whatever address the page was opened on, and keeps the slices
# that persist saved.
#
# **One watcher per slice, never one over the tree.** A watcher on the root fires for every change
# anywhere in it and serialises all of it — a keystroke in the sidebar filter would write out the
# language slice as well. Watching each slice separately means a change only pays for its own.
#
# Pass `null` to keep everything in memory, as `createThemeOverrides` does, for tests and for a
# server render.
export def createAppStore storage = pageStorage!
	const saved = { i18n: read(storage, STORAGE_KEYS.i18n) }
	const store = AppStore.create({ i18n: saved.i18n or {} })
	# Set before the first render, not in `mount`: a tag renders before it mounts, and a store
	# that still held '' would draw the not-found page for one frame on every reload.
	const where = globalThis.location
	store.route.went(where ? where.pathname : '')
	keep(store.i18n, storage, STORAGE_KEYS.i18n) if storage
	store

# One store for the whole site, as `themeOverrides` is one set of themes for the whole site.
# A module-level const, so it survives navigation: a tag field initializer would not, because
# `app.imba` renders `<{Page} key=path>` and a changed key rebuilds the tag.
export const app = createAppStore()
