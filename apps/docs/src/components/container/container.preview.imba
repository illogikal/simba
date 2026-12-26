import { Container } from 'simba/container'
import { t } from '../../i18n/index'
import '../flex/layout-demo.css'

# Renders a Container for the docs, as plain props, in a dashed frame the width of the stage, so
# its width and its padding can both be seen.
export tag ContainerPreview
	prop values = {}
	prop styleText = ''

	def render
		<self.docs-LayoutDemo.docs-ContainerDemo>
			<div.docs-LayoutDemo-frame>
				<Container size=values.size maxWidth=values.maxWidth padding=values.padding centered=values.centered style=styleText>
					<div.docs-LayoutDemo-cell> t("components.container.demo.content")

global css .docs-ContainerDemo
	max-inline-size: none
