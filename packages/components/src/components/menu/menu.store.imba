import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const MENU_SIZES = ['S', 'M', 'L', 'XL']

# What the menu is for, which decides what a screen reader calls it and what it calls its rows:
#   menu      things to do — the rows are menuitem, and picking one does something
#   listbox   things to choose between — the rows are option, and picking one sets a value
#   group     neither: a list of rows inside something that is already one of the above
export const MENU_ROLES = ['menu', 'listbox', 'group']

# How many rows can be chosen at once. 'none' is a menu of actions, where nothing stays picked.
export const MENU_SELECTIONS = ['none', 'single', 'multiple']

# Everything a Menu shows. Add a field per attribute; `<Menu size='L'>` sets it.
export const MenuStore = types.model('MenuStore', {
	size: types.optional(types.enumeration('MenuSize', MENU_SIZES), 'M')
	# what the menu as a whole is called, for a screen reader
	label: types.optional(types.string, '')
	role: types.optional(types.enumeration('MenuRole', MENU_ROLES), 'menu')
	selection: types.optional(types.enumeration('MenuSelection', MENU_SELECTIONS), 'none')
	# the arrow keys move focus from row to row. Off where focus belongs somewhere else — a
	# combo box keeps it in the field and points at the row with aria-activedescendant.
	roving: types.optional(types.boolean, yes)
}).views(do(store)
	{
		# M is the size Spectrum draws without a class of its own.
		get sizeClass
			store.size == 'M' ? '' : "spectrum-Menu--size{store.size}"

		get isSelectable
			store.selection != 'none'

		get isMultiple
			store.selection == 'multiple'

		# Spectrum keeps room for the tick on every row of a menu you can pick from, so the
		# rows do not shift when one is picked.
		get selectionClass
			switch store.selection
				when 'multiple' then 'is-selectableMultiple'
				when 'single' then 'is-selectable'
				else ''

		# A row of a menu of actions can be a checkbox (a setting that is on or off); a row of
		# a listbox is an option whatever the selection is.
		get itemRole
			return 'option' if store.role == 'listbox'
			switch store.selection
				when 'multiple' then 'menuitemcheckbox'
				when 'single' then 'menuitemradio'
				else 'menuitem'

		# A listbox may hold options and groups of them and nothing else, so a line between two
		# runs of rows is decoration there rather than a separator.
		get dividerRole
			store.role == 'listbox' ? 'presentation' : 'separator'

		# 'group' is a list inside a menu that is already named: it is not a menu of its own,
		# so it takes no role and no label.
		get ariaRole # type: string | null
			store.role == 'group' ? null : store.role

		get ariaMultiSelectable # type: string | null
			store.role == 'listbox' and store.isMultiple ? 'true' : null
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A MenuStore from loose values (invalid ones are dropped instead of throwing).
export const createMenuStore = storeFactory(MenuStore)
