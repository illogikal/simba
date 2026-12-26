import { types, onPatch, onSnapshot } from 'mobx-state-tree'
import { UndoManager } from 'mst-middlewares'
import { storeActions } from 'simba/store-tag'
import { applyOverrides, isValidOverride, OVERRIDE_SCOPES, parseTheme, parseThemeMeta } from './theme-overrides'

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

# How many steps of undo a theme keeps. Deep enough to walk back a wrong turn, shallow enough that
# the history does not dominate what localStorage holds — the overrides are the point, not the log.
export const HISTORY_LIMIT = 25

# A theme: a name, the variables it changes, and when it was made and last touched.
#
# `updatedAt` is written by `updateTheme` and by nothing else, so there is one place to look when it
# is wrong. It only ever moves forward: an undo restores the variables but not the clock, because
# the file you download after undoing was written now, not at the moment you are stepping back to.
#
# There is deliberately no `userUpdatedAt` yet. Telling a person's edit from the machine's only
# starts earning its keep when a theme has more than one editor, and until then the second field
# would be a second thing to keep correct for no reader. See NEXT-BATCH.md.
export const ThemeModel = types.model('ThemeOverrideSet', {
	id: types.identifier
	name: types.optional(types.string, DEFAULT_THEME_NAME)
	items: types.array(OverrideModel)
	# Optional with a 0 default rather than required: a theme stored before these fields existed
	# still loads, and reads as "no time recorded" instead of refusing to parse.
	createdAt: types.optional(types.number, 0)
	updatedAt: types.optional(types.number, 0)
})

# Multiple themes, one of them active. The active one is applied to the page as it changes, so
# the whole site previews it, and it exports as one file. Keeping more than one means a theme
# can be tried without losing the last, which is how themes actually get made.
# What the change now running is, for the patch mirror below to file once UndoManager has decided
# the change was real. Module-level and deliberately not in the tree: it lives for the length of one
# action, and a value that exists between two statements is not state worth persisting.
let pendingChange = null

# What one undo step was, in data rather than words, so the History tab can say it in the reader's
# language. UndoManager's own entries hold patches and nothing else — no label, no time — so this
# runs alongside, one entry per step, kept in step by mirroring the patches that change its history.
export const HISTORY_KINDS = ['set', 'remove', 'clear', 'load']

export const HistoryEntryModel = types.model('ThemeHistoryEntry', {
	at: types.optional(types.number, 0)
	kind: types.optional(types.enumeration('ThemeHistoryKind', HISTORY_KINDS), 'set')
	name: types.optional(types.string, '')
	value: types.optional(types.string, '')
	count: types.optional(types.number, 0)
})

export const ThemeOverridesStore = types.model('ThemeOverridesStore', {
	themes: types.array(ThemeModel)
	activeId: types.optional(types.string, '')
	# Whether the page shows the active theme or simba's own look. Off compares the two without
	# losing anything: the themes stay as they are, only the page stops showing them.
	applied: types.optional(types.boolean, yes)
	# The undo stack lives in the tree rather than beside it, so it is part of the snapshot and
	# survives a reload with the themes it describes. UndoManager never records its own subtree,
	# so holding it here does not make every undo a change worth undoing.
	history: types.optional(UndoManager, {})
	# One per entry in `history`, same order, same length. Carried in the tree so a reload shows the
	# history it restored rather than a list of blanks.
	entries: types.array(HistoryEntryModel)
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

		# what the page shows: the active theme's overrides, or none while the theme is switched off
		get shown
			store.applied ? store.list : []

		# what this variable is set to in this scope, or null. Not `valueOf`: that is a property
		# of every object, and mobx-state-tree refuses to shadow one with a view.
		lookup: do(name, scope)
			const found = store.active and store.active.items.find(do $1.name == name and $1.scope == scope)
			found ? found.value : null

		# every scope this variable is set in, for a list that shows what is overridden
		# Whether moving `name` from one scope to another would write over something already set
		# there. The page asks before allowing it, rather than silently losing a value.
		clashesAt: do(name, scope)
			!!store.lookup(name, scope)

		scopesFor: do(name)
			const out = []
			if store.active
				for item in store.active.items when item.name == name
					out.push(item.scope)
			out
	}
).actions(do(store)
	Object.assign(storeActions(store), {
		# Mirrors one patch from UndoManager's history onto `entries`, so the two arrays stay the
		# same length in the same order however UndoManager got there — a push for a new change, a
		# splice when a change made after an undo drops the redo tail, a shift when the cap bites.
		# Reacting to its patches rather than guessing which of those happened is why this holds.
		mirrorHistory: do(patch)
			const parts = String(patch.path or '').split('/')
			return unless parts[1] == 'history'
			const at = Number(parts[2])
			return unless Number.isInteger(at)
			if patch.op == 'add'
				store.entries.splice(at, 0, pendingChange or { at: Date.now!, kind: 'set' })
				pendingChange = null
			elif patch.op == 'remove'
				store.entries.splice(at, 1) if at < store.entries.length

		# Throws the stack away, both halves at once. The two arrays are only useful together, so
		# there is no path that empties one and leaves the other.
		# Both halves inside withoutUndo. Emptying `entries` is a change to the tree like any other,
		# and recorded it would become an undo step whose patches put the history list back — so
		# clearing the stack would leave one entry on it, which is how "New theme" kept its history.
		forgetHistory: do
			store.history.withoutUndo(do store.entries.clear!)
			store.history.clear!

		# Says what the change about to run is. Called by the public actions before they mutate.
		describe: do(kind, name = '', value = '', count = 0)
			pendingChange = { at: Date.now!, kind: kind, name: name, value: value, count: count }

		# Writes `updatedAt`, and nothing else writes it. Kept out of the undo stack: an undo should
		# put the variables back without claiming the theme was last edited at that older moment.
		# Every edit, undo and redo runs through here, so it also switches the theme back on: an
		# edit to a theme the page isn't showing would change nothing anyone can see.
		stamp: do
			store.active.updatedAt = Date.now! if store.active
			store.applied = yes

		# Shows the active theme on the page, or simba's own look in its place. Not an edit to the
		# theme, so not a step in its history.
		setApplied: do(on)
			store.history.withoutUndo(do store.applied = !!on)

		# The one road every edit to a theme's variables takes. It runs the change, then stamps the
		# clock outside the history, so each public action below is exactly one undo step — an
		# import of forty variables included, because the whole of `mutate` is one action.
		updateTheme: do(mutate)
			return unless store.active
			const result = mutate()
			store.history.withoutUndo(do store.stamp!)
			result

		# Sets a variable in the active theme, replacing any value it already has in that scope.
		# An empty value removes it, so one field can both set and clear.
		set: do(name, value, scope = 'all')
			store.describe(String(value or '').trim() ? 'set' : 'remove', name, String(value or '').trim())
			store.updateTheme(do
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
			)

		# Editing an override in place, as it is typed.
		#
		# Two paths, because typing and remembering want different things. `editLive` writes on
		# every keystroke so the page repaints under the cursor, but outside the undo stack: a
		# twelve-character colour would otherwise be twelve steps and fill a 25-step history from
		# one edit. `commitEdit` then records a single step holding the value the field settled on.
		#
		# A keystroke that is not yet a valid value (half a hex colour) still writes nothing, so the
		# last *valid* value is what both the page and the history end up with.
		editLive: do(name, value, scope = 'all')
			return unless store.active
			const trimmed = String(value or '').trim()
			return unless trimmed and isValidOverride(name, trimmed)
			store.history.withoutUndo(do
				const items = store.active.items
				const at = items.findIndex(do $1.name == name and $1.scope == scope)
				if at >= 0
					items[at].value = trimmed
				else
					items.push({ name: name, value: trimmed, scope: scope })
				store.stamp!
			)

		# One undo step for the edit that has just finished, carrying what is in the store now —
		# which is the last valid thing typed. Nothing is recorded when the value never changed,
		# so moving through fields without editing does not litter the history.
		#
		# It rewinds before it records, and that is the whole trick. The live writes moved the value
		# where the undo stack could not see them, so recording "set it to what it already is"
		# produced no patch at all and therefore no step — and the next undo then jumped back past
		# the edit to whatever was there before it, throwing the typing away. Putting the old value
		# back silently and then setting the new one for real gives the stack a patch it can invert.
		commitEdit: do(name, scope = 'all', before = '')
			return unless store.active
			const now = store.lookup(name, scope)
			return if now == before
			store.history.withoutUndo(do
				const items = store.active.items
				const at = items.findIndex(do $1.name == name and $1.scope == scope)
				if before and at >= 0
					items[at].value = before
				elif at >= 0
					items.splice(at, 1)
				store.stamp!
			)
			store.set(name, now, scope)

		# Renaming an override: the value and scope stay, the variable it belongs to changes. One
		# step, and the old name is gone rather than left behind as a second override — a rename
		# that adds is a copy, and the field says rename.
		renameOverride: do(oldName, newName, scope = 'all')
			return unless store.active
			const trimmed = String(newName or '').trim()
			return if not trimmed or trimmed == oldName
			const value = store.lookup(oldName, scope)
			return unless value and isValidOverride(trimmed, value)
			store.describe('set', trimmed, value)
			store.updateTheme(do
				const items = store.active.items
				const from = items.findIndex(do $1.name == oldName and $1.scope == scope)
				const onto = items.findIndex(do $1.name == trimmed and $1.scope == scope)
				items.splice(onto, 1) if onto >= 0 and onto != from
				const at = items.findIndex(do $1.name == oldName and $1.scope == scope)
				items[at].name = trimmed if at >= 0
			)

		# Moving an override to another scope. The page asks first when something is already set
		# there, because the move would write over it — see `clashesAt`.
		moveScope: do(name, from, to)
			return unless store.active
			return if from == to
			const value = store.lookup(name, from)
			return unless value
			store.describe('set', name, value)
			store.updateTheme(do
				const items = store.active.items
				const onto = items.findIndex(do $1.name == name and $1.scope == to)
				items.splice(onto, 1) if onto >= 0
				const at = items.findIndex(do $1.name == name and $1.scope == from)
				items[at].scope = to if at >= 0
			)

		# Takes a variable out of the active theme, in one scope or in all of them.
		remove: do(name, scope = null)
			store.describe('remove', name)
			store.updateTheme(do
				const keep = store.active.items.filter(do $1.name != name or (scope and $1.scope != scope))
				store.active.items.replace(keep)
			)

		removeAt: do(index)
			const item = store.active and store.active.items[index]
			store.describe('remove', item ? item.name : '')
			store.updateTheme(do store.active.items.splice(index, 1))

		clear: do
			store.describe('clear', '', '', store.count)
			store.updateTheme(do store.active.items.clear!)

		# Renaming is a theme-level edit, not a variable one, so it stamps the clock but stays out
		# of the undo stack: stepping back through names is not what undo is for here.
		rename: do(name)
			return unless store.active
			store.history.withoutUndo(do
				store.active.name = String(name or '').trim() or DEFAULT_THEME_NAME
				store.stamp!
			)

		# Switching theme throws the history away, because the stack holds patches addressed to the
		# theme that was active when they were recorded — replaying them against a different theme
		# would write one theme's history into another. The page asks before calling this.
		select: do(id)
			return unless store.themes.some(do $1.id == id)
			store.history.withoutUndo(do store.activeId = id)
			store.forgetHistory!

		undo: do
			store.history.undo! if store.history.canUndo
			store.history.withoutUndo(do store.stamp!)

		redo: do
			store.history.redo! if store.history.canRedo
			store.history.withoutUndo(do store.stamp!)

		# A new theme, empty or holding what was given, and active from now on. Creating a theme is
		# not an edit to one, so it is outside the undo stack — and it clears the stack for the same
		# reason switching does: the patches belonged to the theme that is no longer active.
		add: do(name = DEFAULT_THEME_NAME, items = [])
			const id = "theme-{Date.now!}-{Math.round(Math.random! * 1e6)}"
			const now = Date.now!
			store.history.withoutUndo(do
				store.themes.push({ id: id, name: name, items: items, createdAt: now, updatedAt: now })
				store.activeId = id
			)
			store.forgetHistory!
			id

		# Removes a theme; the store always keeps at least one, so the page never has none.
		removeTheme: do(id)
			const at = store.themes.findIndex(do $1.id == id)
			return if at < 0
			store.history.withoutUndo(do
				store.themes.splice(at, 1)
			)
			if store.themes.length
				store.history.withoutUndo(do store.activeId = store.themes[Math.min(at, store.themes.length - 1)].id)
				store.forgetHistory!
			else
				store.add!

		# Reads a theme file (either export) into a new theme, and returns how many it found.
		#
		# The file's own comment wins where it has one: a theme written by this page carries its
		# name and the day it was made, and coming back through the door should not reset either.
		# The file name is the fallback, which is all a hand-written file gives us.
		import: do(text, name = 'Imported theme')
			const body = String(text or '')
			const parsed = parseTheme(body)
			return 0 unless parsed.length
			const meta = parseThemeMeta(body)
			const id = store.add(meta.name or name, parsed)
			if meta.createdAt
				const made = store.themes.find(do $1.id == id)
				store.history.withoutUndo(do made.createdAt = meta.createdAt) if made
			parsed.length

		# Replaces the active theme's overrides with the ones in a file. One undo step, however many
		# variables the file held, because the whole replacement is one action.
		load: do(text)
			return 0 unless store.active
			const parsed = parseTheme(String(text or ''))
			store.describe('load', '', '', parsed.length)
			store.updateTheme(do store.active.items.replace(parsed))
			parsed.length
	})
)

# The page's localStorage, or null where reading it throws (sandboxed frames, blocked storage).
def pageStorage
	try
		globalThis.localStorage or null
	catch
		null

# A stored number, or 0 where it is missing or nonsense. A theme written before these fields
# existed reads as "no time recorded", which the page shows as nothing rather than as 1970.
const stamped = do(value)
	const n = Number(value)
	Number.isFinite(n) and n >= 0 ? n : 0

const validItems = do(items)
	(Array.isArray(items) ? items : []).filter do(item)
		item and isValidOverride(String(item.name), String(item.value)) and OVERRIDE_SCOPES.indexOf(item.scope) >= 0

# Reads what was saved, in either shape: the current { themes, activeId }, or the single
# { name, items } theme the first version of this store wrote.
export def themesFromSnapshot saved
	const themes = []
	if saved and Array.isArray(saved.themes)
		for theme, index in saved.themes
			themes.push(
				id: String(theme.id or "theme-{index}")
				name: String(theme.name or DEFAULT_THEME_NAME)
				items: validItems(theme.items)
				createdAt: stamped(theme.createdAt)
				updatedAt: stamped(theme.updatedAt)
			)
	elif saved and (saved.items or saved.name)
		themes.push(id: 'theme-0', name: String(saved.name or DEFAULT_THEME_NAME), items: validItems(saved.items), createdAt: 0, updatedAt: 0)
	themes.push(id: 'theme-0', name: DEFAULT_THEME_NAME, items: [], createdAt: Date.now!, updatedAt: Date.now!) unless themes.length
	const activeId = themes.some(do $1.id == saved..activeId) ? saved.activeId : themes[0].id

	# The stack is only restored whole: a history whose two halves disagree, or which outruns the
	# cap, is dropped rather than half-trusted. Losing an undo stack costs a reader nothing they
	# can see; replaying patches against the wrong index would cost them their theme.
	let history = { history: [], undoIdx: 0 }
	let entries = []
	const savedHistory = saved..history
	const savedEntries = Array.isArray(saved..entries) ? saved.entries : []
	if savedHistory and Array.isArray(savedHistory.history) and savedHistory.history.length == savedEntries.length and savedHistory.history.length <= HISTORY_LIMIT
		const idx = Number(savedHistory.undoIdx)
		if Number.isInteger(idx) and idx >= 0 and idx <= savedHistory.history.length
			history = { history: savedHistory.history, undoIdx: idx }
			entries = savedEntries.map do(entry)
				{
					at: stamped(entry..at)
					kind: HISTORY_KINDS.indexOf(entry..kind) >= 0 ? entry.kind : 'set'
					name: String(entry..name or '')
					value: String(entry..value or '')
					count: stamped(entry..count)
				}

	# a theme is shown unless it was switched off
	{ themes: themes, activeId: activeId, applied: saved..applied !== false, history: history, entries: entries }

# Creates the store from what is saved, keeps it saved, and keeps the page showing the active
# theme. Pass `storage: null` to keep themes in memory (tests, embedded pages).
export def createThemeOverrides storage = pageStorage!
	let saved = null
	try
		saved = JSON.parse(storage..getItem(OVERRIDES_STORAGE_KEY) or 'null')
	catch
		saved = null
	# maxHistoryLength reaches UndoManager through the environment, not as a model field, so the cap
	# has to be set here at creation; there is nowhere else to put it.
	const store = ThemeOverridesStore.create(themesFromSnapshot(saved), { maxHistoryLength: HISTORY_LIMIT })
	# Mirrors every change to the undo stack onto the labelled entries beside it.
	onPatch(store.history) do(patch)
		store.mirrorHistory(patch)
	applyOverrides(store.shown) if globalThis.document
	onSnapshot(store) do(snapshot)
		applyOverrides(store.shown) if globalThis.document
		try
			storage..setItem(OVERRIDES_STORAGE_KEY, JSON.stringify(snapshot))
		catch
			# storage can be unavailable (private mode, sandboxed frames); the theme still applies
			yes
	store

# One set of themes for the whole site, so overrides made anywhere show on every page.
export const themeOverrides = createThemeOverrides()
