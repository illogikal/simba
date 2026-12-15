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

		# Spectrum's CSS colours the cross but never sizes it, so the size comes from here. The
		# steps follow the UI icon Spectrum pairs with each button size (Cross75 … Cross300).
		get crossSize
			({ S: 8, M: 10, L: 12, XL: 14 })[store.size] or 10

		get crossStroke
			store.size == 'S' ? 1.25 : store.size == 'XL' ? 2 : 1.5
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A CloseButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createCloseButtonStore = storeFactory(CloseButtonStore)
