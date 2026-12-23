# All of the HighlightText's styles. Spectrum has no highlighter, so every rule is simba's
# own, in the file's "Local styles" section.
import './highlight-text.styles'
import { HighlightTextStore } from './highlight-text.store'
import { connectStore } from '../../lib/store-tag'

export * from './highlight-text.store'

# A marker pen: words with a stripe of color behind them. Its own data lives in a
# HighlightTextStore (highlight-text.store.imba).
#
#   <HighlightText> "the part that matters"
#   <HighlightText color='green' treatment='underline'> "a thick line under it"
#   <HighlightText color='rgb(0 0 0 / 0.08)' treatment='full'> "the whole line"
#   <HighlightText store=myStore>
#
# The color is decoration: it carries no meaning a screen reader could pass on, so nothing
# here is announced. Where the highlight is the meaning — a search hit, say — put the words
# in a <mark> of your own.
export tag HighlightText
	<self.spectrum-HighlightText
		[--spectrum-highlight-text-color: {store.shownColor}]
		[--spectrum-highlight-text-size: {store.bandSize}]
		[--spectrum-highlight-text-position: {store.bandPosition}]
	>
		<slot> store.label

connectStore(HighlightText, HighlightTextStore)
