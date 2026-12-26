# The Container's own rules: there is no Spectrum CSS for layout, so they are all in the file's
# "Local styles" section.
import './container.styles'
import { ContainerStore, CONTAINER_WIDTHS } from './container.store'
import { connectProps } from '../../lib/store-tag'
import { applyLayoutVars, layoutLength, layoutSpacing } from '../../lib/layout'

export * from './container.store'

# Content kept to a readable width, with room either side.
#
#   <Container> <PageHeader heading='Settings'>; <Form …>
#   <Container size='S'> <article> …         # a column of reading
#   <Container maxWidth='1280' padding='600'>
#
# It keeps no store unless given one.
export tag Container
	def rendered
		applyLayoutVars(self, {
			'--spectrum-container-max-width': layoutLength(self.maxWidth) or CONTAINER_WIDTHS[self.size] or ''
			'--spectrum-container-padding': layoutSpacing(self.padding)
		})

	def render
		<self.spectrum-Container .spectrum-Container--centered=self.centered>
			<slot>

connectProps(Container, ContainerStore)
