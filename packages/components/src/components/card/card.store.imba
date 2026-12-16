import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# standard: the card is a panel with a border. quiet: no border, for a grid of them on a page
# that is already divided up.
export const CARD_VARIANTS = ['standard', 'quiet']

export const CARD_ORIENTATIONS = ['vertical', 'horizontal']

# Everything a Card shows. Add a field per attribute; `<Card title='…'>` sets it.
export const CardStore = types.model('CardStore', {
	# The three lines of words a card carries, in the order Spectrum draws them.
	title: types.optional(types.string, '')
	subtitle: types.optional(types.string, '')
	description: types.optional(types.string, '')
	# The picture across the top (or down the side, laid out horizontally). A card with
	# neither this nor a preview child is all words, which is a fine card.
	coverPhoto: types.optional(types.string, '')
	# The small print under the body: a date, a file size, who shared it.
	footer: types.optional(types.string, '')
	variant: types.optional(types.enumeration('CardVariant', CARD_VARIANTS), 'standard')
	orientation: types.optional(types.enumeration('CardOrientation', CARD_ORIENTATIONS), 'vertical')
	# The card can be picked. It then answers a click and the Enter key, and says what it is.
	selectable: types.optional(types.boolean, no)
	selected: types.optional(types.boolean, no)
	# Something is being dragged over it.
	dropTarget: types.optional(types.boolean, no)
}).views(do(store)
	{
		get variantClass
			store.variant == 'quiet' ? 'spectrum-Card--quiet' : ''

		get orientationClass
			store.orientation == 'horizontal' ? 'spectrum-Card--horizontal' : ''

		# A horizontal card is a row: the cover photo sits beside the words rather than over
		# them, and Spectrum leaves out the footer and the actions.
		get horizontal
			store.orientation == 'horizontal'

		get hasBody
			!!(store.title or store.subtitle or store.description)

		get coverPhotoStyle
			store.coverPhoto ? "background-image: url('{store.coverPhoto}')" : ''

	}
).actions(do(store)
	{
		...storeActions(store)

		# A card that cannot be picked does not change when it is clicked.
		toggle: do
			return unless store.selectable
			store.selected = !store.selected
	}
)

# A CardStore from loose values (invalid ones are dropped instead of throwing).
export const createCardStore = storeFactory(CardStore)
