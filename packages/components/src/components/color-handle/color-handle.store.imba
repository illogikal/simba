import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything a ColorHandle shows. Add a field per attribute; `<ColorHandle color='#1473e6'>`.
export const ColorHandleStore = types.model('ColorHandleStore', {
	# The colour inside the ring: whatever the handle is sitting on. Any CSS colour.
	color: types.optional(types.string, '#1473e6')
	# The control it belongs to has the keyboard's attention. Spectrum grows the handle.
	focused: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		# Spectrum's own rule paints the middle from this variable, so the colour is handed to
		# the CSS rather than written onto the element it paints.
		get pickedStyle
			"--spectrum-picked-color: {store.color}"
	}
).actions(do(store) { ...storeActions(store) })

# A ColorHandleStore from loose values (invalid ones are dropped instead of throwing).
export const createColorHandleStore = storeFactory(ColorHandleStore)
