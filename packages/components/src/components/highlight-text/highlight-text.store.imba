import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# How the colour is laid on the words: a marker stripe across the lower half of them, the
# whole line filled, or a thick line just under the text.
export const HIGHLIGHT_TEXT_TREATMENTS = ['marker', 'full', 'underline']

# The colours a highlight can be: Spectrum's own, so they follow the theme. For anything else,
# `customColor` takes any CSS colour — `<HighlightText customColor='rgb(0 0 0 / 0.1)'>`.
export const HIGHLIGHT_TEXT_COLORS = ['yellow', 'green', 'blue', 'magenta', 'orange', 'none']

# Everything a HighlightText shows. Add a field per attribute;
# `<HighlightText color='green'>` sets it.
export const HighlightTextStore = types.model('HighlightTextStore', {
	label: types.optional(types.string, '')
	color: types.optional(types.enumeration('HighlightTextColor', HIGHLIGHT_TEXT_COLORS), 'yellow')
	# any CSS colour, which wins over `color` when it is set
	customColor: types.optional(types.string, '')
	treatment: types.optional(types.enumeration('HighlightTextTreatment', HIGHLIGHT_TEXT_TREATMENTS), 'marker')
	# how deep the marker stripe is, as a share of the line: 1 is the whole line
	weight: types.optional(types.number, 0.5)
}).views(do(store)
	{
		# a Spectrum colour at the transparency a marker pen has, so the words stay readable
		# and the colour follows the theme — unless a colour of your own says otherwise
		get shownColor
			return store.customColor if store.customColor
			return 'transparent' if store.color == 'none'
			"rgb(var(--spectrum-{store.color}-400-rgb), 0.45)"

		# How deep the band is, and where it sits. Both are in em — the size of the words
		# themselves — rather than a share of the box: a marked phrase in a line of text is as
		# tall as its line, while the box around it is whatever the page made it, so a band
		# measured in percentages lands in a different place on every page it is used on.
		get bandSize
			switch store.treatment
				when 'full' then '100%'
				when 'underline' then '0.18em'
				else "{(Math.min(Math.max(store.weight, 0), 1) * 1.1).toFixed(2)}em"

		# From the bottom of the line up, so the words keep their tops clear and it reads as a
		# pen stroke rather than a line through them.
		get bandPosition
			store.treatment == 'full' ? '0 0' : '0 95%'
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A HighlightTextStore from loose values (invalid ones are dropped instead of throwing).
export const createHighlightTextStore = storeFactory(HighlightTextStore)
