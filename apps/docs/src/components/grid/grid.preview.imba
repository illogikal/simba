import { Grid } from 'simba/grid'
import '../flex/layout-demo.css'

# Renders a Grid for the docs from the playground's values (see grid.docs.ts), as plain props.
# Six numbered blocks, so the columns and the stacking have something to arrange.
export tag GridPreview
	prop values = {}
	prop styleText = ''

	def render
		<self.docs-LayoutDemo>
			<Grid.docs-LayoutDemo-frame
				columns=values.columns minItemWidth=values.minItemWidth gap=values.gap rowGap=values.rowGap
				align=values.align stackBelow=values.stackBelow list=values.list label=values.label
				style=styleText
			>
				for n in [1, 2, 3, 4, 5, 6]
					<div.docs-LayoutDemo-cell> String(n)
