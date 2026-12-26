import { Box } from 'simba/box'
import { t } from '../../i18n/index'

# Renders a Box for the docs from the playground's values (see box.docs.ts), as plain props. A
# box has nothing of its own to show, so it holds a short paragraph.
export tag BoxPreview
	prop values = {}
	prop styleText = ''

	def render
		<self.docs-BoxDemo>
			<Box layer=values.layer padding=values.padding bordered=values.bordered radius=values.radius label=values.label style=styleText>
				<p.docs-BoxDemo-text> t("components.box.demo.text")

global css .docs-BoxDemo
	display: block
	max-inline-size: 280px

global css .docs-BoxDemo-text
	margin: 0
	font-size: var(--spectrum-font-size-100)
	line-height: var(--spectrum-line-height-100)
