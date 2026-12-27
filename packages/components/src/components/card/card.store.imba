import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# that is already divided up.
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
	# No border, for a grid of cards on a page that is already a surface. It was an enum of
	# two — 'standard' and 'quiet' — which is a yes-or-no question wearing a dropdown.
	quiet: types.optional(types.boolean, no)
	orientation: types.optional(types.enumeration('CardOrientation', CARD_ORIENTATIONS), 'vertical')
	# The card can be picked. It then answers a click and the Enter key, and says what it is.
	selectable: types.optional(types.boolean, no)
	selected: types.optional(types.boolean, no)
	# Something is being dragged over it.
	dropTarget: types.optional(types.boolean, no)
	# Where the card goes: the whole card is then a link. The title is the link's text, so a
	# screen reader says the name rather than every word on the card, and a click anywhere on
	# the card follows it. A selectable card is a button already, and leaves this alone.
	href: types.optional(types.string, '')
	# Makes the title a heading of this level (2–6), so a grid of cards sits in the page's
	# outline under its own heading. 0 leaves the title as plain text.
	headingLevel: types.optional(types.refinement(types.number, do(n) n == 0 or (Number.isInteger(n) and n >= 2 and n <= 6)), 0)
}).views(do(store)
	{
		get variantClass
			store.quiet ? 'spectrum-Card--quiet' : ''

		get orientationClass
			store.orientation == 'horizontal' ? 'spectrum-Card--horizontal' : ''

		# A horizontal card is a row: the cover photo sits beside the words rather than over
		# them, and Spectrum leaves out the footer and the actions.
		get horizontal
			store.orientation == 'horizontal'

		get hasBody
			!!(store.title or store.subtitle or store.description)

		# a link only when it has somewhere to go, a title to be read out, and is not a button
		get isLink
			!!(store.href and store.title and !store.selectable)

		get titleTag
			store.headingLevel ? "h{store.headingLevel}" : 'div'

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
