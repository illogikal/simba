import { SplitView, SplitViewStore } from 'simba/split-view'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a SplitView for the docs from the playground's values (see split-view.docs.ts),
# carried into the tag by one SplitViewStore.
#
# The view takes the room it is given, so the demo gives it a box with a size; the panes hold
# a line of words each, which is enough to see where the bar has put them.
export tag SplitViewPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = SplitViewStore.create!

	#applied = {}

	def moved e
		return unless change
		const detail = e.detail or {}
		#applied = { ...#applied, split: detail.split, collapsed: detail.collapsed }
		change('split', Math.round(detail.split))
		change('collapsed', !!detail.collapsed)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.docs-SplitViewDemo>
			<SplitView store=store style=styleText @change=moved>
				<div.docs-SplitViewDemo-pane slot='first'> t('components.split-view.demo.first')
				<div.docs-SplitViewDemo-pane slot='second'> t('components.split-view.demo.second')

global css .docs-SplitViewDemo
	inline-size: min(420px, 100%)
	block-size: 180px

global css .docs-SplitViewDemo-pane
	padding: var(--spectrum-spacing-200)
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-100)
