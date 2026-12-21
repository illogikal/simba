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
			<div.docs-DropIndicatorPreview
				.docs-DropIndicatorPreview--row=store.vertical
			>
				<div.docs-DropIndicatorPreview-item>
				<DropIndicator store=store style=styleText>
				<div.docs-DropIndicatorPreview-item>

global css .docs-DropIndicatorPreview
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-200)
	inline-size: 320px
	max-inline-size: 100%

global css .docs-DropIndicatorPreview--row
	flex-direction: row
	align-items: stretch
	block-size: 96px

global css .docs-DropIndicatorPreview-item
	flex: 1
	min-block-size: 44px
	border-radius: var(--spectrum-corner-radius-100)
	background: var(--spectrum-gray-200)
