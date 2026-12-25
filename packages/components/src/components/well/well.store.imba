import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# How much room the frame keeps round what is in it. `none` is for content that brings its
# own, such as a player or a list whose rows already have padding.
export const WELL_PADDINGS = ['default', 'none']

# Everything a Well shows. Its content is its children; `<Well padding='none'>`.
export const WellStore = types.model('WellStore', {
	padding: types.optional(types.enumeration('WellPadding', WELL_PADDINGS), 'default')
	# What the framed content is, read out by a screen reader as a named region. Empty leaves
	# the frame as decoration, which is what most wells are.
	label: types.optional(types.string, '')
}).views(do(store)
	{
		get role
			store.label ? 'region' : null
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A WellStore from loose values (invalid ones are dropped instead of throwing).
export const createWellStore = storeFactory(WellStore)
