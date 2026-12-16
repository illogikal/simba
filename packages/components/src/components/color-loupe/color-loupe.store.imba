import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything a ColorLoupe shows. Add a field per attribute; `<ColorLoupe open>`.
export const ColorLoupeStore = types.model('ColorLoupeStore', {
	# The colour the bubble is filled with. Any CSS colour.
	color: types.optional(types.string, '#1473e6')
	# The bubble is up. The colour components raise it while a drag is in progress.
	open: types.optional(types.boolean, no)
	# Turned over, hanging below the handle rather than above it. A loupe near the top of the
	# window would otherwise be drawn off the edge, where the thing being picked cannot be
	# seen — which is the whole point of it. The colour components set this as they drag.
	flipped: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		# Spectrum's own rule fills the bubble from this variable.
		get pickedStyle
			"--spectrum-picked-color: {store.color}"
	}
).actions(do(store) { ...storeActions(store) })

# A ColorLoupeStore from loose values (invalid ones are dropped instead of throwing).
export const createColorLoupeStore = storeFactory(ColorLoupeStore)
