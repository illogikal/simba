import { ScrollArea, ScrollAreaStore } from 'simba/scroll-area'
import { t } from '../../i18n/index'
import '../flex/layout-demo.css'

# Renders a ScrollArea for the docs from the playground's values, carried into the tag by one
# ScrollAreaStore: twenty numbered rows down, or twelve numbered steps across.
export tag ScrollAreaPreview
	prop values = {}
	prop styleText = ''

	store = ScrollAreaStore.create!

	def render
		store.update(values)
		<self.docs-LayoutDemo>
			<ScrollArea.docs-LayoutDemo-frame store=store style=styleText>
				if store.direction == 'horizontal'
					<div.docs-ScrollDemo-row>
						for n in [1 .. 12]
							<div.docs-LayoutDemo-cell> String(n)
				else
					for n in [1 .. 20]
						<p.docs-ScrollDemo-line> t("components.scroll-area.demo.row", n: n)

global css .docs-ScrollDemo-row
	display: flex
	gap: 8px
	inline-size: max-content

global css .docs-ScrollDemo-line
	margin: 0
	padding: 6px 8px
	border-block-end: 1px solid var(--spectrum-gray-200)
	font-size: var(--spectrum-font-size-100)
