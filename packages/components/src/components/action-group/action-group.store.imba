import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

export const ACTION_GROUP_SIZES = ['XS', 'S', 'M', 'L', 'XL']

# What the group is. A toolbar is a set of controls that act on something — the default, and
# the one that answers to the arrow keys. A group is a plain container, for buttons that happen
# to sit together and are each reached by Tab alone.
export const ACTION_GROUP_ROLES = ['toolbar', 'group']

# On a photo or a colored banner: every button in the group in Spectrum's static white or black.
export const ACTION_GROUP_STATIC = ['none', 'white', 'black']

# Everything an ActionGroup shows. Add a field per attribute; `<ActionGroup size='L'>` sets it.
export const ActionGroupStore = types.model('ActionGroupStore', {
	size: types.optional(types.enumeration('ActionGroupSize', ACTION_GROUP_SIZES), 'M')
	role: types.optional(types.enumeration('ActionGroupRole', ACTION_GROUP_ROLES), 'toolbar')
	vertical: types.optional(types.boolean, no)
	# The buttons share one outline, with no gaps between them.
	compact: types.optional(types.boolean, no)
	quiet: types.optional(types.boolean, no)
	# The buttons stretch to fill the row.
	justified: types.optional(types.boolean, no)
	# These four are for every button in the group at once, and add to each button's own: a
	# button marked `item` is emphasized, disabled or icon-only when it or its group says so,
	# and takes the group's static color unless it has one of its own. `quiet` (above) works
	# the same way.
	emphasized: types.optional(types.boolean, no)
	static: types.optional(types.enumeration('ActionGroupStatic', ACTION_GROUP_STATIC), 'none')
	disabled: types.optional(types.boolean, no)
	# Every button shows its icon alone; its label stays as its accessible name.
	iconOnly: types.optional(types.boolean, no)
	# An icon-only button in the group shows its label in a Tooltip on hover and focus, so the
	# words a screen reader hears can be seen too. Off for a page that sets its own tooltips.
	tooltips: types.optional(types.boolean, yes)
	# A row that is too narrow folds the buttons from the end into a "More" menu, rather than
	# wrapping onto a second line. Not for a vertical group, which has no width to run out of.
	overflow: types.optional(types.boolean, no)
	# What the "More" menu is called. Empty is simba's own word for it, in the page's language.
	moreLabel: types.optional(types.string, '')
	# The group's accessible name. A toolbar of icon buttons says nothing about itself without
	# one, so it is worth a few words: "Text formatting", "View".
	label: types.optional(types.string, '')
}).views(do(store)
	{
		get folds
			store.overflow and !store.vertical

		get moreName
			store.moreLabel or strings.more

		get sizeClass
			"spectrum-ActionGroup--size{store.size}"

		get orientation
			store.vertical ? 'vertical' : 'horizontal'

		# A toolbar answers to the arrow keys; a plain group leaves them to the page.
		get takesArrowKeys
			store.role == 'toolbar'
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# An ActionGroupStore from loose values (invalid ones are dropped instead of throwing).
export const createActionGroupStore = storeFactory(ActionGroupStore)
