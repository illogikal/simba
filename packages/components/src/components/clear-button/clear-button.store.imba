import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const CLEAR_BUTTON_SIZES = ['S', 'M', 'L', 'XL']

# Where the button sits: on the page, on a colour or picture of its own, or on a dark surface
# that wants a white cross whatever the theme says.
export const CLEAR_BUTTON_TREATMENTS = ['standard', 'overBackground', 'staticWhite']

# Everything a ClearButton shows. Add a field per attribute; `<ClearButton size='L'>` sets it.
export const ClearButtonStore = types.model('ClearButtonStore', {
	# What it clears. The button is a cross and no words, so without this a screen reader is
	# left with "button" and nothing else.
	label: types.optional(types.string, 'Clear')
	size: types.optional(types.enumeration('ClearButtonSize', CLEAR_BUTTON_SIZES), 'M')
	treatment: types.optional(types.enumeration('ClearButtonTreatment', CLEAR_BUTTON_TREATMENTS), 'standard')
	# Drops the round background until the pointer is on it.
	quiet: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		# Which of Spectrum's crosses this button draws: a UI icon, sized by the class it
		# carries rather than by anything written here.
		get crossName
			({ S: 'Cross75', M: 'Cross100', L: 'Cross200', XL: 'Cross300' })[store.size] or 'Cross100'

		get crossClass
			"spectrum-UIIcon-{store.crossName}"

		# M is the size Spectrum draws without a class of its own.
		get sizeClass
			store.size == 'M' ? '' : "spectrum-ClearButton--size{store.size}"

		get treatmentClass
			store.treatment == 'standard' ? '' : "spectrum-ClearButton--{store.treatment}"
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A ClearButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createClearButtonStore = storeFactory(ClearButtonStore)
