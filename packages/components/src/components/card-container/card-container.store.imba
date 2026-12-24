import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# How much air between the cards.
export const CARD_CONTAINER_GAPS = ['S', 'M', 'L']

const GAP_TOKENS = {
	S: 'var(--spectrum-spacing-200)'
	M: 'var(--spectrum-spacing-300)'
	L: 'var(--spectrum-spacing-500)'
}

# Everything a CardContainer lays out. Add a field per attribute; `<CardContainer gap='L'>`.
export const CardContainerStore = types.model('CardContainerStore', {
	gap: types.optional(types.enumeration('CardContainerGap', CARD_CONTAINER_GAPS), 'M')
	# The narrowest a card may be drawn before the grid drops a column. The grid works this out
	# for itself from there, so a page sets one number rather than a set of breakpoints.
	minCardWidth: types.optional(types.number, 240)
	# One row that scrolls sideways, rather than a grid that wraps. For a shelf of cards under
	# a heading, the way a store front shows a category.
	scrolls: types.optional(types.boolean, no)
	padded: types.optional(types.boolean, no)
	# What the set is, read out before it. A page with one group of cards rarely needs it; a
	# page with multiple does.
	label: types.optional(types.string, '')
}).views(do(store)
	{
		get gapValue
			GAP_TOKENS[store.gap]

		# The whole layout comes from two numbers, so it is one style rather than a class per
		# combination.
		get layoutStyle
			"--spectrum-card-container-gap: {store.gapValue}; --spectrum-card-container-min: {store.minCardWidth}px"
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A CardContainerStore from loose values (invalid ones are dropped instead of throwing).
export const createCardContainerStore = storeFactory(CardContainerStore)
