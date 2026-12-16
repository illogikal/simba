import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything an AssetList shows of itself. The rows are its children — see asset-list.imba.
export const AssetListStore = types.model('AssetListStore', {
	# The list's accessible name: what this is a list of.
	label: types.optional(types.string, '')
	# Rows carry a tick when the list is one you pick from.
	selectable: types.optional(types.boolean, no)
}).views(do(store)
	{
		get accessibleLabel
			store.label or null
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# An AssetListStore from loose values (invalid ones are dropped instead of throwing).
export const createAssetListStore = storeFactory(AssetListStore)
