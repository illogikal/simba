import { VisuallyHidden } from 'simba/visually-hidden'
import { t } from '../../i18n/index'

# Renders a VisuallyHidden for the docs, as plain props. There is nothing to see, which is the
# point, so the preview says so beside it; with `focusable` it holds a link that shows when Tab
# reaches it.
export tag VisuallyHiddenPreview
	prop values = {}
	prop styleText = ''

	def render
		<self.docs-HiddenDemo>
			<p.docs-HiddenDemo-note> values.focusable ? t("components.visually-hidden.demo.tab") : t("components.visually-hidden.demo.note")
			<VisuallyHidden focusable=values.focusable style=styleText>
				if values.focusable
					<a href='#'> t("components.visually-hidden.demo.skip")
				else
					t("components.visually-hidden.demo.hidden")

global css .docs-HiddenDemo-note
	margin: 0 0 8px
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-neutral-subdued-content-color-default)
