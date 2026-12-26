import { types } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'
import { guideAt } from './docs/guides'
import { docIdForPath } from './docs/registry'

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

# The site's state, by slice. Deliberately without `storeActions`: a `reset` on the root would
# clear every slice at once, which nothing needs and something would eventually call by mistake.
export const AppStore = types.model('AppStore', {
	route: types.optional(RouteModel, {})
	nav: types.optional(NavModel, {})
})

# Creates the store, starting at whatever address the page was opened on.
#
# `storage` is taken and not yet used: the slices that persist — the palette, remembered
# playground values, which theme is active — arrive in later stages, and the signature should not
# change when they do. Pass `null` in tests that must not touch storage.
export def createAppStore storage = null
	const store = AppStore.create({})
	# Set before the first render, not in `mount`: a tag renders before it mounts, and a store
	# that still held '' would draw the not-found page for one frame on every reload.
	const where = globalThis.location
	store.route.went(where ? where.pathname : '')
	store

# One store for the whole site, as `themeOverrides` is one set of themes for the whole site.
# A module-level const, so it survives navigation: a tag field initializer would not, because
# `app.imba` renders `<{Page} key=path>` and a changed key rebuilds the tag.
export const app = createAppStore()
