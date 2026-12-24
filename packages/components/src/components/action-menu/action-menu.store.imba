import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const ACTION_MENU_SIZES = ['XS', 'S', 'M', 'L', 'XL']

# Which side of the button the menu opens on. It flips to the other side when there is no room
# on this one (the Popover's own placement).
export const ACTION_MENU_PLACEMENTS = ['bottom', 'top', 'start', 'end']

# Which edge of the button the menu lines up with on the other axis: its start, its end, or
# its middle (where Spectrum's tip points from).
export const ACTION_MENU_ALIGNMENTS = ['start', 'end', 'center']

# Everything an ActionMenu shows. Add a field per attribute; `<ActionMenu size='L'>` sets it.
export const ActionMenuStore = types.model('ActionMenuStore', {
	size: types.optional(types.enumeration('ActionMenuSize', ACTION_MENU_SIZES), 'M')
	# The button's accessible name: it carries an icon and no words, so it says nothing about
	# itself without one. "More actions", "File options".
	label: types.optional(types.string, 'More actions')
	# The icon on the button. The three dots are what an action menu wears nearly everywhere.
	icon: types.optional(types.string, 'More')
	placement: types.optional(types.enumeration('ActionMenuPlacement', ACTION_MENU_PLACEMENTS), 'bottom')
	alignment: types.optional(types.enumeration('ActionMenuAlignment', ACTION_MENU_ALIGNMENTS), 'start')
	# Spectrum's little triangle on the menu, pointing back at the button
	tip: types.optional(types.boolean, no)
	quiet: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# Whether the menu is showing. The tag keeps this in step with the popup itself, so closing
	# the menu with Escape or a click elsewhere comes back here too.
	open: types.optional(types.boolean, no)
}).views(do(store)
	{
		# the menu list has no XS of its own: it takes the smallest Spectrum draws
		get menuSize
			store.size == 'XS' ? 'S' : store.size

		get buttonSize
			store.size
	}
).actions(do(store)
	{
		...storeActions(store)

		# Both ways of saying it, so a page can bind one handler or flip the menu itself.
		setOpen: do(open) store.open = !!open
		toggle: do store.open = !store.open
	}
)

# An ActionMenuStore from loose values (invalid ones are dropped instead of throwing).
export const createActionMenuStore = storeFactory(ActionMenuStore)
