import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Words for a screen reader and nobody else. Like the layout components it keeps no store of
# its own (see `connectProps`); this describes its one prop.
export const VisuallyHiddenStore = types.model('VisuallyHiddenStore', {
	# Shown while something inside it has keyboard focus: a "Skip to content" link, which a
	# keyboard user has to be able to see once they reach it.
	focusable: types.optional(types.boolean, no)
}).actions(do(store)
	{
		...storeActions(store)
	}
)

# A VisuallyHiddenStore from loose values (invalid ones are dropped instead of throwing).
export const createVisuallyHiddenStore = storeFactory(VisuallyHiddenStore)
