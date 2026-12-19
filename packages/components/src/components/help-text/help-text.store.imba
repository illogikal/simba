import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const HELP_TEXT_SIZES = ['S', 'M', 'L', 'XL']

# Neutral is the hint under a field; negative is what went wrong with it. Spectrum has no
# third colour here: a field that is valid says so with its own icon, not with help text.
export const HELP_TEXT_VARIANTS = ['neutral', 'negative']

# Everything a HelpText shows. Add a field per attribute; `<HelpText size='L'>` sets it.
export const HelpTextStore = types.model('HelpTextStore', {
	size: types.optional(types.enumeration('HelpTextSize', HELP_TEXT_SIZES), 'M')
	variant: types.optional(types.enumeration('HelpTextVariant', HELP_TEXT_VARIANTS), 'neutral')
	label: types.optional(types.string, '')
	# the alert triangle in front of the words. Spectrum only draws it on negative help text,
	# so it is ignored on neutral rather than drawing a triangle next to a hint
	icon: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		get sizeClass
			"spectrum-HelpText--size{store.size}"

		get variantClass
			"spectrum-HelpText--{store.variant}"

		get isNegative
			store.variant == 'negative'

		get showsIcon
			store.icon and store.isNegative
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A HelpTextStore from loose values (invalid ones are dropped instead of throwing).
export const createHelpTextStore = storeFactory(HelpTextStore)
