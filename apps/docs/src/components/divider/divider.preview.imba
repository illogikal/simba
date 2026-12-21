import { Divider, DividerStore } from 'simba/divider'

# Renders a Divider for the docs from the playground's values (see divider.docs.ts),
# carried into the tag by one DividerStore.
#
# A divider takes its length from whatever holds it, and a vertical one takes its height the
# same way, so the preview gives it something to sit in: a row with a block either side when
# it is vertical, a block of a fixed width when it is across. The blocks are plain shapes
# rather than words, so there is nothing here for a reader of another language to miss.
export tag DividerPreview
	prop values = {}
	prop styleText = ''

	store = DividerStore.create!

	def render
		store.update(values)
		<self>
			if store.vertical
				<div.docs-DividerPreview-row>
					<div.docs-DividerPreview-side>
					<Divider store=store style=styleText>
					<div.docs-DividerPreview-side>
			else
				<div.docs-DividerPreview-block>
					<Divider store=store style=styleText>

global css .docs-DividerPreview-row
	display: flex
	align-items: center
	gap: var(--spectrum-spacing-200)
	block-size: 72px

global css .docs-DividerPreview-side
	inline-size: 96px
	block-size: 48px
	border-radius: var(--spectrum-corner-radius-100)
	background: var(--spectrum-gray-200)

global css .docs-DividerPreview-block
	inline-size: 320px
	max-inline-size: 100%
