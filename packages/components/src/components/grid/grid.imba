# The Grid's own rules: there is no Spectrum CSS for layout, so they are all in the file's
# "Local styles" section.
import './grid.styles'
import { GridStore } from './grid.store'
import { connectProps } from '../../lib/store-tag'
import { applyLayoutVars, gridColumns, layoutLength, layoutSpacing, markListItems, unwatchWidth, watchWidth } from '../../lib/layout'

export * from './grid.store'

# Children in columns.
#
#   <Grid columns='auto' minItemWidth=240> for card in cards: <Card …>
#   <Grid columns='4fr 3fr' stackBelow=720> <Chart>; <RecentSales>
#   <Grid columns='3' gap='400' list> …
#
# `stackBelow` is measured on the Grid itself, so a grid in a narrow card or a docs preview
# stacks where *it* runs out of room. Columns are always allowed to shrink (`minmax(0, …)`),
# so a long line in one cell scrolls there instead of widening the page.
export tag Grid
	#width = -1

	get stacked
		const line = Number.parseFloat(layoutLength(self.stackBelow))
		line > 0 and #width >= 0 and #width < line

	def mount
		watchWidth(self) do(width)
			const was = stacked
			#width = width
			imba.commit! if stacked != was

	def unmount
		unwatchWidth(self)

	def rendered
		applyLayoutVars(self, {
			'--spectrum-grid-columns': stacked ? 'minmax(0, 1fr)' : gridColumns(self.columns, self.minItemWidth)
			'--spectrum-grid-gap': layoutSpacing(self.gap)
			'--spectrum-grid-row-gap': layoutSpacing(self.rowGap)
		})
		markListItems(self, self.list)

	def render
		const role = self.list ? 'list' : (self.label ? 'group' : null)
		<self.spectrum-Grid
			.is-stacked=stacked
			.spectrum-Grid--align-{self.align}
			role=role
			ariaLabel=(role and self.label ? self.label : null)
		>
			<slot>

connectProps(Grid, GridStore)
