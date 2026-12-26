# The Box's own rules: there is no Spectrum CSS for layout, so they are all in the file's
# "Local styles" section.
import './box.styles'
import { BoxStore } from './box.store'
import { connectProps } from '../../lib/store-tag'
import { applyLayoutVars, layoutSpacing } from '../../lib/layout'

export * from './box.store'

# A surface: one of Spectrum's background layers, with room inside and, usually, an edge.
#
#   <Box> <Heading> "Revenue"; <p> "$48,210"
#   <Box layer='2' padding='200' radius='S' bordered=no> …
#   <Box label='Recent sales'> …   # a region a screen reader can jump to
#
# Card is for a thing with a heading, a picture and actions; Well is Spectrum's sunken frame.
# A Box is the plain surface under both. It keeps no store unless given one.
export tag Box
	def rendered
		applyLayoutVars(self, { '--spectrum-box-padding': layoutSpacing(self.padding) })

	def render
		<self.spectrum-Box
			.spectrum-Box--layer-{self.layer}
			.spectrum-Box--radius{self.radius}
			.spectrum-Box--bordered=self.bordered
			role=(self.label ? 'region' : null)
			ariaLabel=(self.label or null)
		>
			<slot>

connectProps(Box, BoxStore)
