import { Flex } from 'simba/flex'
import { Spacer } from 'simba/spacer'
import '../flex/layout-demo.css'

# Renders a Spacer for the docs, as plain props, in a row between two blocks: growing, it
# pushes the second to the far end; with a size, it keeps exactly that much room.
export tag SpacerPreview
	prop values = {}
	prop styleText = ''

	def render
		<self.docs-LayoutDemo>
			<Flex.docs-LayoutDemo-frame gap='0' align='center'>
				<div.docs-LayoutDemo-cell> '1'
				<Spacer size=values.size style=styleText>
				<div.docs-LayoutDemo-cell> '2'
