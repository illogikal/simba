# The Flex's own rules: there is no Spectrum CSS for layout, so they are all in the file's
# "Local styles" section.
import './flex.styles'
import { FlexStore } from './flex.store'
import { connectProps } from '../../lib/store-tag'
import { applyLayoutVars, layoutSpacing, markListItems } from '../../lib/layout'

export * from './flex.store'

# Children in a row or a column, with room between them.
#
#   <Flex gap='300'> <Button> "Save"; <Button> "Cancel"
#   <Flex direction='column' gap='100' list> for row in rows: <MailRow row=row>
#   <Flex justify='between' align='center'> <Heading> "Inbox"; <ActionButton …>
#
# The gap and padding are Spectrum spacing numbers or CSS values (lib/layout). A Flex keeps no
# store unless it is given one (see `connectProps`), so it costs about what a div does: it is
# the flex container itself, with no element of its own inside.
export tag Flex
	def rendered
		applyLayoutVars(self, {
			'--spectrum-flex-gap': layoutSpacing(self.gap)
			'--spectrum-flex-padding': layoutSpacing(self.padding)
		})
		markListItems(self, self.list)

	def render
		const role = self.list ? 'list' : (self.label ? 'group' : null)
		<self.spectrum-Flex
			.spectrum-Flex--column=(self.direction == 'column')
			.spectrum-Flex--wrap=self.wrap
			.spectrum-Flex--inline=self.inline
			.spectrum-Flex--padded=!!self.padding
			.spectrum-Flex--align-{self.align}
			.spectrum-Flex--justify-{self.justify}
			role=role
			ariaLabel=(role and self.label ? self.label : null)
		>
			<slot>

connectProps(Flex, FlexStore)
