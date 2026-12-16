import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const ACTION_MENU_SIZES = ['XS', 'S', 'M', 'L', 'XL']

# Which corner the menu hangs from. The menu opens downwards unless there is no room below it,
# and lines up with the button's start or end edge.
export const ACTION_MENU_ALIGNMENTS = ['start', 'end']

# Everything an ActionMenu shows. Add a field per attribute; `<ActionMenu size='L'>` sets it.
export const ActionMenuStore = types.model('ActionMenuStore', {
	size: types.optional(types.enumeration('ActionMenuSize', ACTION_MENU_SIZES), 'M')
	# The button's accessible name: it carries an icon and no words, so it says nothing about
	# itself without one. "More actions", "File options".
	label: types.optional(types.string, 'More actions')
	# The icon on the button. The three dots are what an action menu wears nearly everywhere.
	icon: types.optional(types.string, 'More')
	alignment: types.optional(types.enumeration('ActionMenuAlignment', ACTION_MENU_ALIGNMENTS), 'start')
	quiet: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# Whether the menu is showing. The tag keeps this in step with the popup itself, so closing
	# the menu with Escape or a click elsewhere comes back here too.
	open: types.optional(types.boolean, no)
}).views(do(store)
	{
		get sizeClass
			# the menu list has no XS of its own: it takes the smallest Spectrum draws
			"spectrum-Menu--size{store.size == 'XS' ? 'S' : store.size}"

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
