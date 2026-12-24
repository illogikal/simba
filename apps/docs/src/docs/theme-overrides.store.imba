import { types, onSnapshot } from 'mobx-state-tree'
import { storeActions } from 'simba/store-tag'
import { applyOverrides, isValidOverride, OVERRIDE_SCOPES, parseTheme } from './theme-overrides'

export const OVERRIDES_STORAGE_KEY = 'simba:theme-overrides'

# What a theme is called until it is renamed. Not translated: it is stored, not displayed text,
# and it travels with the theme into the exported file's name.
export const DEFAULT_THEME_NAME = 'My theme'

# One variable given a new value, for both color schemes or for one of them.
export const OverrideModel = types.model('Override', {
	name: types.string
	value: types.string
	scope: types.optional(types.enumeration('OverrideScope', OVERRIDE_SCOPES), 'all')
})

# A theme: a name and the variables it changes.
export const ThemeModel = types.model('ThemeOverrideSet', {
	id: types.identifier
	name: types.optional(types.string, DEFAULT_THEME_NAME)
	items: types.array(OverrideModel)
})

# Multiple themes, one of them active. The active one is applied to the page as it changes, so
# the whole site previews it, and it exports as one file. Keeping more than one means a theme
# can be tried without losing the last, which is how themes actually get made.
export const ThemeOverridesStore = types.model('ThemeOverridesStore', {
	themes: types.array(ThemeModel)
	activeId: types.optional(types.string, '')
}).views(do(store)
	{
		get active
			store.themes.find(do $1.id == store.activeId) or store.themes[0]

		get name
			store.active ? store.active.name : DEFAULT_THEME_NAME

		get count
			store.active ? store.active.items.length : 0

		# the active theme's overrides as plain objects, which is what the exporters take.
		# A loop, not .map(do({…})): Imba reads those braces as the function's body, not as an
		# object literal, and the compiler gives up on it.
		get list
			const out = []
			if store.active
				for item in store.active.items
					out.push({ name: item.name, value: item.value, scope: item.scope })
			out

		# what this variable is set to in this scope, or null. Not `valueOf`: that is a property
		# of every object, and mobx-state-tree refuses to shadow one with a view.
		lookup: do(name, scope)
			const found = store.active and store.active.items.find(do $1.name == name and $1.scope == scope)
			found ? found.value : null

		# every scope this variable is set in, for a list that shows what is overridden
		scopesFor: do(name)
			const out = []
			if store.active
				for item in store.active.items when item.name == name
					out.push(item.scope)
			out
	}
).actions(do(store)
	Object.assign(storeActions(store), {
		# Sets a variable in the active theme, replacing any value it already has in that scope.
		# An empty value removes it, so one field can both set and clear.
		set: do(name, value, scope = 'all')
			return unless store.active
			const trimmed = String(value or '').trim()
			const items = store.active.items
			const at = items.findIndex(do $1.name == name and $1.scope == scope)
			if not trimmed
				items.splice(at, 1) if at >= 0
				return
			return unless isValidOverride(name, trimmed)
			if at >= 0
				items[at].value = trimmed
			else
				items.push({ name: name, value: trimmed, scope: scope })

		# Takes a variable out of the active theme, in one scope or in all of them.
		remove: do(name, scope = null)
			return unless store.active
			const keep = store.active.items.filter(do $1.name != name or (scope and $1.scope != scope))
			store.active.items.replace(keep)

		removeAt: do(index)
			store.active.items.splice(index, 1) if store.active

		clear: do
			store.active.items.clear! if store.active

		rename: do(name)
			store.active.name = String(name or '').trim() or DEFAULT_THEME_NAME if store.active

		select: do(id)
			store.activeId = id if store.themes.some(do $1.id == id)

		# A new theme, empty or holding what was given, and active from now on.
		add: do(name = DEFAULT_THEME_NAME, items = [])
			const id = "theme-{Date.now!}-{Math.round(Math.random! * 1e6)}"
			store.themes.push({ id: id, name: name, items: items })
			store.activeId = id
			id

		# Removes a theme; the store always keeps at least one, so the page never has none.
		removeTheme: do(id)
			const at = store.themes.findIndex(do $1.id == id)
			return if at < 0
			store.themes.splice(at, 1)
			store.add! unless store.themes.length
			store.activeId = store.themes[Math.min(at, store.themes.length - 1)].id

		# Reads a theme file (either export) into a new theme, and returns how many it found.
		import: do(text, name = 'Imported theme')
			const parsed = parseTheme(String(text or ''))
			return 0 unless parsed.length
			store.add(name, parsed)
			parsed.length

		# Replaces the active theme's overrides with the ones in a file.
		load: do(text)
			return 0 unless store.active
			const parsed = parseTheme(String(text or ''))
			store.active.items.replace(parsed)
			parsed.length
	})
)

# The page's localStorage, or null where reading it throws (sandboxed frames, blocked storage).
def pageStorage
	try
		globalThis.localStorage or null
	catch
		null

const validItems = do(items)
	(Array.isArray(items) ? items : []).filter do(item)
		item and isValidOverride(String(item.name), String(item.value)) and OVERRIDE_SCOPES.indexOf(item.scope) >= 0

# Reads what was saved, in either shape: the current { themes, activeId }, or the single
# { name, items } theme the first version of this store wrote.
export def themesFromSnapshot saved
	const themes = []
	if saved and Array.isArray(saved.themes)
		for theme, index in saved.themes
			themes.push(id: String(theme.id or "theme-{index}"), name: String(theme.name or DEFAULT_THEME_NAME), items: validItems(theme.items))
	elif saved and (saved.items or saved.name)
		themes.push(id: 'theme-0', name: String(saved.name or DEFAULT_THEME_NAME), items: validItems(saved.items))
	themes.push(id: 'theme-0', name: DEFAULT_THEME_NAME, items: []) unless themes.length
	const activeId = themes.some(do $1.id == saved..activeId) ? saved.activeId : themes[0].id
	{ themes: themes, activeId: activeId }

# Creates the store from what is saved, keeps it saved, and keeps the page showing the active
# theme. Pass `storage: null` to keep themes in memory (tests, embedded pages).
export def createThemeOverrides storage = pageStorage!
	let saved = null
	try
		saved = JSON.parse(storage..getItem(OVERRIDES_STORAGE_KEY) or 'null')
	catch
		saved = null
	const store = ThemeOverridesStore.create(themesFromSnapshot(saved))
	applyOverrides(store.list) if globalThis.document
	onSnapshot(store) do(snapshot)
		applyOverrides(store.list) if globalThis.document
		try
			storage..setItem(OVERRIDES_STORAGE_KEY, JSON.stringify(snapshot))
		catch
			# storage can be unavailable (private mode, sandboxed frames); the theme still applies
			yes
	store

# One set of themes for the whole site, so overrides made anywhere show on every page.
export const themeOverrides = createThemeOverrides()
