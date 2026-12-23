import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# The same four ways of showing a pick the asset card has, so a wall of gallery cards and a
# wall of asset cards behave alike: 'none' cannot be picked, 'checkbox' puts a mark in the
# corner, 'ordered' numbers them in the order they were picked, 'highlight' only tints the card.
export const GALLERY_CARD_SELECTIONS = ['none', 'checkbox', 'ordered', 'highlight']

# Everything a GalleryCard shows. Add a field per attribute; `<GalleryCard title='…'>` sets it.
export const GalleryCardStore = types.model('GalleryCardStore', {
	title: types.optional(types.string, '')
	subtitle: types.optional(types.string, '')
	description: types.optional(types.string, '')
	# The picture the card is mostly made of. A gallery card without one is a card.
	coverPhoto: types.optional(types.string, '')
	# How tall the picture stands against its width, as a CSS ratio. Spectrum's gallery cards
	# are wide and short, which is what a row of them reads best as.
	ratio: types.optional(types.string, '3 / 2')
	selection: types.optional(types.enumeration('GalleryCardSelection', GALLERY_CARD_SELECTIONS), 'none')
	selected: types.optional(types.boolean, no)
	# Where this card comes in the picked order, for 'ordered'. 0 means "not numbered".
	order: types.optional(types.number, 1)
}).views(do(store)
	{
		get selectionClass
			store.selection == 'none' ? '' : "spectrum-GalleryCard--{store.selection}Selection"

		get selectable
			store.selection != 'none'

		get showsIndicator
			store.selection == 'checkbox' or store.selection == 'ordered'

		get shownOrder
			store.order > 0 ? String(store.order) : ''

		get hasBody
			!!(store.title or store.subtitle or store.description)

		get coverPhotoStyle
			const ratio = "--spectrum-gallery-card-ratio: {store.ratio}"
			store.coverPhoto ? "{ratio}; background-image: url('{store.coverPhoto}')" : ratio

	}
).actions(do(store)
	{
		...storeActions(store)

		toggle: do
			return unless store.selectable
			store.selected = !store.selected
	}
)

# A GalleryCardStore from loose values (invalid ones are dropped instead of throwing).
export const createGalleryCardStore = storeFactory(GalleryCardStore)
