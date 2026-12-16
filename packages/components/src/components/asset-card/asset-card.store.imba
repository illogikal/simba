import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { ASSET_KINDS } from '../asset/asset.store'

# How picking a card is shown. 'none' is a card that cannot be picked; 'checkbox' puts a mark
# in the corner; 'ordered' numbers the cards in the order they were picked; 'highlight' only
# tints the card and draws its asset in a little, for a gallery where one thing is chosen.
export const ASSET_CARD_SELECTIONS = ['none', 'checkbox', 'ordered', 'highlight']

# Everything an AssetCard shows. Add a field per attribute; `<AssetCard title='Boat'>` sets it.
export const AssetCardStore = types.model('AssetCardStore', {
	title: types.optional(types.string, '')
	# The small text beside the title: a file type, a size, a date.
	detail: types.optional(types.string, '')
	# A line or two under the header.
	content: types.optional(types.string, '')
	# The asset itself — a card is a frame around one, so it carries its fields.
	kind: types.optional(types.enumeration('AssetCardAssetKind', ASSET_KINDS), 'image')
	src: types.optional(types.string, '')
	selection: types.optional(types.enumeration('AssetCardSelection', ASSET_CARD_SELECTIONS), 'none')
	selected: types.optional(types.boolean, no)
	# Where this card comes in the picked order, for 'ordered'. It starts at 1, because a card
	# numbered 0 is not a thing anyone picked first; 0 means "not numbered" and draws an empty
	# ring, which is what a card waiting for its turn looks like.
	order: types.optional(types.number, 1)
	# Something is being dragged onto the card. Spectrum shows it the way it shows a picked card.
	dropTarget: types.optional(types.boolean, no)
}).views(do(store)
	{
		get selectionClass
			store.selection == 'none' ? '' : "spectrum-AssetCard--{store.selection}Selection"

		get selectable
			store.selection != 'none'

		get showsIndicator
			store.selection == 'checkbox' or store.selection == 'ordered'

		get shownOrder
			store.order > 0 ? String(store.order) : ''

		# The card is one control, so what a screen reader hears is the whole of it: the name,
		# then the detail and the description that sit under it.
		get accessibleLabel
			[store.title, store.detail, store.content].filter(do(part) part).join(', ')
	}
).actions(do(store)
	{
		...storeActions(store)

		def toggle
			return unless store.selectable
			store.selected = !store.selected
	}
)

# An AssetCardStore from loose values (invalid ones are dropped instead of throwing).
export const createAssetCardStore = storeFactory(AssetCardStore)
