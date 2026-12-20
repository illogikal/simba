import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const CLOSE_BUTTON_SIZES = ['S', 'M', 'L', 'XL']

# On a coloured or photographic background, where the theme's own colours would be unreadable.
export const CLOSE_BUTTON_STATICS = ['none', 'white', 'black']

# Everything a CloseButton shows. Add a field per attribute; `<CloseButton size='L'>` sets it.
export const CloseButtonStore = types.model('CloseButtonStore', {
	size: types.optional(types.enumeration('CloseButtonSize', CLOSE_BUTTON_SIZES), 'M')
	static: types.optional(types.enumeration('CloseButtonStatic', CLOSE_BUTTON_STATICS), 'none')
	disabled: types.optional(types.boolean, no)
	# The button draws a cross and has no text, so this is its whole accessible name. It
	# defaults to English rather than to nothing: a close button with no name is unusable with a
	# screen reader, and a wrong language is a smaller failure than silence.
	label: types.optional(types.string, 'Close')
}).views(do(store)
	{
		get sizeClass
			"spectrum-CloseButton--size{store.size}"

		get staticClass
			store.static == 'none' ? '' : "spectrum-CloseButton--static{store.static == 'white' ? 'White' : 'Black'}"

		# Which of Spectrum's crosses this button draws. The cross is a UI icon, so its class
		# sizes it from the matching token and the drawing holds both scales.
		get crossName
			({ S: 'Cross75', M: 'Cross100', L: 'Cross200', XL: 'Cross300' })[store.size] or 'Cross100'

		get crossClass
			"spectrum-UIIcon-{store.crossName}"
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A CloseButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createCloseButtonStore = storeFactory(CloseButtonStore)
