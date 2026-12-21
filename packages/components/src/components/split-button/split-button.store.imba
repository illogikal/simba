import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { BUTTON_SIZES, BUTTON_TREATMENTS, BUTTON_VARIANTS } from '../button/button.store'
import { strings } from '../../lib/strings'

export const SPLIT_BUTTON_SIZES = BUTTON_SIZES
export const SPLIT_BUTTON_VARIANTS = BUTTON_VARIANTS
export const SPLIT_BUTTON_TREATMENTS = BUTTON_TREATMENTS
# Which end the chevron sits on. `left` is the old library's word for it, and what a
# right-to-left page wants in a left-to-right one.
export const SPLIT_BUTTON_SIDES = ['right', 'left']

# Everything a SplitButton shows: the thing it does, and the chevron that opens the rest.
# The rows of that list are the component's children — a <Menu>, or anything else.
export const SplitButtonStore = types.model('SplitButtonStore', {
	label: types.optional(types.string, '')
	icon: types.optional(types.string, '')
	variant: types.optional(types.enumeration('SplitButtonVariant', SPLIT_BUTTON_VARIANTS), 'accent')
	treatment: types.optional(types.enumeration('SplitButtonTreatment', SPLIT_BUTTON_TREATMENTS), 'fill')
	size: types.optional(types.enumeration('SplitButtonSize', SPLIT_BUTTON_SIZES), 'M')
	side: types.optional(types.enumeration('SplitButtonSide', SPLIT_BUTTON_SIDES), 'right')
	# the list is up
	open: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# the main half is unavailable but the list is not — a page where there is nothing to do by
	# default but plenty to choose from
	actionDisabled: types.optional(types.boolean, no)
	# what the chevron half is called, for a screen reader
	menuLabel: types.optional(types.string, do strings.showOptions)
}).views(do(store)
	{
		# The two halves are <Button>s, so the variant, treatment and size go to them as props
		# rather than being turned into classes here — one copy of what a button looks like.
		get buttonSettings
			{ variant: store.variant, treatment: store.treatment, size: store.size }

		get sideClass
			"spectrum-SplitButton--{store.side}"

		# the main half cannot be pressed, by its own flag or because the whole thing is off
		get isActionDisabled
			store.disabled or store.actionDisabled
	}
).actions(do(store)
	{
		...storeActions(store)
		setOpen: do(open) store.set('open', !!open) # type: (open: boolean) => boolean
	}
)

# A SplitButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createSplitButtonStore = storeFactory(SplitButtonStore)
