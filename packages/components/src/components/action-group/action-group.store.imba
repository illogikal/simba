import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const ACTION_GROUP_SIZES = ['XS', 'S', 'M', 'L', 'XL']

# What the group is. A toolbar is a set of controls that act on something — the default, and
# the one that answers to the arrow keys. A group is a plain container, for buttons that happen
# to sit together and are each reached by Tab alone.
export const ACTION_GROUP_ROLES = ['toolbar', 'group']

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
	# The group's accessible name. A toolbar of icon buttons says nothing about itself without
	# one, so it is worth a few words: "Text formatting", "View".
	label: types.optional(types.string, '')
}).views(do(store)
	{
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
