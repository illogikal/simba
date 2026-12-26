import { Flex } from 'simba/flex'
import './layout-demo.css'

# Renders a Flex for the docs from the playground's values (see flex.docs.ts). A Flex keeps no
# store of its own, so the values go in as plain props — the same way a page writes them. Its
# children are numbered blocks of different sizes, so the alignment has something to show.
export tag FlexPreview
	prop values = {}
	prop styleText = ''

	def render
		<self.docs-LayoutDemo>
			<Flex.docs-LayoutDemo-frame
				direction=values.direction gap=values.gap align=values.align justify=values.justify
				wrap=values.wrap inline=values.inline padding=values.padding list=values.list label=values.label
				style=styleText
			>
				for n, i in (values.wrap ? [1, 2, 3, 4, 5, 6, 7, 8] : [1, 2, 3])
					<div.docs-LayoutDemo-cell .docs-LayoutDemo-cell--tall=(i == 1)> String(n)
