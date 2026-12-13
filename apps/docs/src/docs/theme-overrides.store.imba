import { types, onSnapshot } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'
import { applyOverrides, isValidOverride, OVERRIDE_SCOPES, parseTheme } from './theme-overrides'

export const OVERRIDES_STORAGE_KEY = 'simba:theme-overrides'

# One variable given a new value, for both color schemes or for one of them.
export const OverrideModel = types.model('Override', {
	name: types.string
	value: types.string
	scope: types.optional(types.enumeration('OverrideScope', OVERRIDE_SCOPES), 'all')
})

# A theme of the user's own: the Spectrum variables they have overridden. The list is applied
# to the page as it changes, so the whole docs site previews the theme, and it exports as one
# file. `name` is what the exported file calls itself.
export const ThemeOverridesStore = types.model('ThemeOverridesStore', {
	name: types.optional(types.string, 'My theme')
	items: types.array(OverrideModel)
}).views(do(store)
	{
		get count
			store.items.length

		# the overrides as plain objects, which is what the export and apply functions take.
		# A loop, not .map(do({…})): Imba reads those braces as the function's body, not as an
		# object literal, and the compiler gives up on it.
		get list
			const out = []
			for item in store.items
				out.push({ name: item.name, value: item.value, scope: item.scope })
			out

		# what this variable is set to in this scope, or null. Not `valueOf`: that is a property
		# of every object, and mobx-state-tree refuses to shadow one with a view.
		lookup: do(name, scope)
			const found = store.items.find(do $1.name == name and $1.scope == scope)
			found ? found.value : null
	}
).actions(do(store)
	Object.assign(storeActions(store), {
		# Sets a variable, replacing any value it already has in that scope. An empty value
		# removes it, so one field can both set and clear.
		set: do(name, value, scope = 'all')
			const trimmed = String(value or '').trim()
			const at = store.items.findIndex(do $1.name == name and $1.scope == scope)
			if not trimmed
				store.items.splice(at, 1) if at >= 0
				return
			return unless isValidOverride(name, trimmed)
			if at >= 0
				store.items[at].value = trimmed
			else
				store.items.push({ name: name, value: trimmed, scope: scope })

		removeAt: do(index) store.items.splice(index, 1)
		clear: do store.items.clear!
		rename: do(name) store.name = String(name or '').trim() or 'My theme'

		# Replaces the whole theme with one read from a file.
		load: do(text)
			const parsed = parseTheme(String(text or ''))
			store.items.replace(parsed)
			parsed.length
	})
)

# The page's localStorage, or null where reading it throws (sandboxed frames, blocked storage).
def pageStorage
	try
		globalThis.localStorage or null
	catch
		null

# Creates the store from the theme saved in localStorage, keeps it saved, and keeps the page
# showing it. Pass `storage: null` to keep a theme in memory (tests, embedded pages).
export def createThemeOverrides storage = pageStorage!
	let saved = {}
	try
		saved = JSON.parse(storage..getItem(OVERRIDES_STORAGE_KEY) or '{}')
	catch
		saved = {}
	const items = (Array.isArray(saved.items) ? saved.items : []).filter do(item)
		item and isValidOverride(String(item.name), String(item.value)) and OVERRIDE_SCOPES.indexOf(item.scope) >= 0
	const store = ThemeOverridesStore.create(name: String(saved.name or 'My theme'), items: items)
	applyOverrides(store.list) if globalThis.document
	onSnapshot(store) do(snapshot)
		applyOverrides(store.list) if globalThis.document
		try
			storage..setItem(OVERRIDES_STORAGE_KEY, JSON.stringify(snapshot))
		catch
			# storage can be unavailable (private mode, sandboxed frames); the theme still applies
			yes
	store

# One theme for the whole site, so overrides made in the color studio show on every page.
export const themeOverrides = createThemeOverrides()
