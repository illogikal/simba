import { DropIndicator, DropIndicatorStore } from 'simba/drop-indicator'

# Renders a DropIndicator for the docs from the playground's values (see
# drop-indicator.docs.ts), carried into the tag by one DropIndicatorStore.
#
# The line only means anything between two things, so the preview puts it between two plain
# blocks — the rows of a list being reordered, with the line where the dragged one would land.
export tag DropIndicatorPreview
	prop values = {}
	prop styleText = ''

	store = DropIndicatorStore.create!

	def render
		store.update(values)
		<self>
			<div.isn-DropIndicatorPreview
				.isn-DropIndicatorPreview--row=store.vertical
			>
				<div.isn-DropIndicatorPreview-item>
				<DropIndicator store=store style=styleText>
				<div.isn-DropIndicatorPreview-item>

global css .isn-DropIndicatorPreview
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-200)
	inline-size: 320px
	max-inline-size: 100%

global css .isn-DropIndicatorPreview--row
	flex-direction: row
	align-items: stretch
	block-size: 96px

global css .isn-DropIndicatorPreview-item
	flex: 1
	min-block-size: 44px
	border-radius: var(--spectrum-corner-radius-100)
	background: var(--spectrum-gray-200)
