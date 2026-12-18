import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything a DropIndicator shows.
export const DropIndicatorStore = types.model('DropIndicatorStore', {
	# the line lies across a column of rows by default; `vertical` stands it up between two
	# things in a row, which is the same mark turned ninety degrees
	vertical: types.optional(types.boolean, no)
	# What a reader is told the line means. It is not an element a reader's software has a
	# name for, so this is said in words or not at all — "Drop here", "Insert before Chapter 2".
	label: types.optional(types.string, '')
}).views(do(store)
	{
		get directionClass
			store.vertical ? 'spectrum-DropIndicator--vertical' : 'spectrum-DropIndicator--horizontal'
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A DropIndicatorStore from loose values (invalid ones are dropped instead of throwing).
export const createDropIndicatorStore = storeFactory(DropIndicatorStore)
