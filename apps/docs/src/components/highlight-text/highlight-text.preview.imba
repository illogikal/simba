import { HighlightText, HighlightTextStore } from 'simba/highlight-text'
import { t } from '../../i18n/index'

# Renders a HighlightText for the docs from the playground's values (see
# highlight-text.docs.ts), carried into the tag by one HighlightTextStore.
#
# The words are given twice over, which is the point of the demo: the first marked phrase takes
# them from the slot — written between the tags, the way the code window shows it — and the
# second takes them from the store's `label`. Both draw the same thing; a slot wins where both
# are given, so an app can mark a phrase in the middle of a sentence without putting the
# sentence in a store.
export tag HighlightTextPreview
	prop values = {}
	prop styleText = ''

	store = HighlightTextStore.create!

	css self
		max-inline-size: 36ch
		text-align: center
		font-family: var(--spectrum-sans-font-family-stack)
		font-size: var(--spectrum-font-size-100)
		color: var(--spectrum-neutral-content-color-default)
		line-height: 1.8

	css .line
		margin: 0

	css .who
		color: var(--spectrum-gray-600)
		font-size: var(--spectrum-font-size-75)

	def render
		store.update(values)
		<self>
			<p.line>
				<HighlightText store=store style=styleText> store.label
				<span.who> " — {t('components.highlight-text.demo.fromTheSlot')}"
			<p.line>
				<HighlightText store=store style=styleText>
				<span.who> " — {t('components.highlight-text.demo.fromTheStore')}"
