import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything an Underlay shows: the dimmed layer behind an overlay of a page's own, fading in and
# out with Spectrum's timing. `<Underlay open=menuOpen @press=close>`
export const UnderlayStore = types.model('UnderlayStore', {
	open: types.optional(types.boolean, no)
	# Dims its positioned parent rather than the whole window: for a panel that covers only
	# itself while something in it is busy.
	contained: types.optional(types.boolean, no)
}).actions(do(store)
	{
		...storeActions(store)
	}
)

# An UnderlayStore from loose values (invalid ones are dropped instead of throwing).
export const createUnderlayStore = storeFactory(UnderlayStore)
