import { ProgressCircle } from './progress-circle'
import { ProgressCircleStore } from './progress-circle.store'

# Renders a ProgressCircle for the docs from the playground's values
# (see progress-circle.docs.ts), carried into the tag by one ProgressCircleStore.
export tag ProgressCirclePreview
	prop values = {}
	prop style_text = ''

	store = ProgressCircleStore.create!

	def render
		store.update(values)
		<self>
			<ProgressCircle store=store style=style_text>
