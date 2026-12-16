import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# What the asset stands for. An image shows itself; a file and a folder are drawn, because
# there is nothing to show yet.
export const ASSET_KINDS = ['image', 'file', 'folder']

# Everything an Asset shows. Add a field per attribute; `<Asset kind='folder'>` sets it.
export const AssetStore = types.model('AssetStore', {
	kind: types.optional(types.enumeration('AssetKind', ASSET_KINDS), 'image')
	src: types.optional(types.string, '')
	# What the image is of. An asset that stands for a file or a folder is decoration beside the
	# name next to it, so it is hidden from a screen reader unless this says otherwise.
	label: types.optional(types.string, '')
}).views(do(store)
	{
		# An image with nothing to show falls back to the file drawing rather than a broken
		# picture: the asset is usually the first thing on a card, and an empty frame reads as a
		# fault rather than as a file.
		get shownKind
			store.kind == 'image' and !store.src ? 'file' : store.kind

		get isImage
			store.shownKind == 'image'

		get accessibleLabel
			store.label or null
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# An AssetStore from loose values (invalid ones are dropped instead of throwing).
export const createAssetStore = storeFactory(AssetStore)
