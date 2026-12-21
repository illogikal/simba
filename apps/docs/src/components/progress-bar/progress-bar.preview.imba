import { ProgressBar, ProgressBarStore } from 'simba/progress-bar'

# Renders a ProgressBar for the docs from the playground's values (see progress-bar.docs.ts),
# carried into the tag by one ProgressBarStore.
export tag ProgressBarPreview
	prop values = {}
	prop styleText = ''

	store = ProgressBarStore.create!

	def render
		store.update(values)
		<self.docs-ProgressBarDemo>
			<ProgressBar store=store style=styleText>

global css .docs-ProgressBarDemo
	display: flex
	justify-content: center
	min-inline-size: 240px
