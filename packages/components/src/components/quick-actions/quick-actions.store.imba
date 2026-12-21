import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Which corner of the thing it floats over.
export const QUICK_ACTIONS_PLACEMENTS = ['top-start', 'top-end', 'bottom-start', 'bottom-end', 'center']

# Everything a QuickActions bar is: where it sits over the thing it belongs to, and whether it
# is showing. The buttons are its children.
export const QuickActionsStore = types.model('QuickActionsStore', {
	# Whether the bar is up. A page usually leaves this alone and lets `onHover` do it.
	open: types.optional(types.boolean, no)
	# Show the bar while the pointer is over the thing it belongs to, or while anything inside
	# that thing has the keyboard. Off for a bar a page shows itself — when something is
	# selected, say.
	onHover: types.optional(types.boolean, yes)
	placement: types.optional(types.enumeration('QuickActionsPlacement', QUICK_ACTIONS_PLACEMENTS), 'top-end')
	# What the set of buttons is for, read out as the name of the group.
	label: types.optional(types.string, 'Quick actions')
	# A scrim behind the buttons, for a bar over a picture where the buttons would otherwise
	# have nothing to stand on.
	overlay: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		get placementClass
			"spectrum-QuickActions--{store.placement}"

		# whether anything is drawn at all: a disabled bar is not a dimmed bar, it is no bar
		get shown
			store.open and !store.disabled
	}
).actions(do(store)
	{
		...storeActions(store)
		setOpen: do(open) store.set('open', !!open) # type: (open: boolean) => boolean
	}
)

# A QuickActionsStore from loose values (invalid ones are dropped instead of throwing).
export const createQuickActionsStore = storeFactory(QuickActionsStore)
