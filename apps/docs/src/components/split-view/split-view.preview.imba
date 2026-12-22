import { SplitView, SplitViewStore } from 'simba/split-view'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a SplitView for the docs from the playground's values (see split-view.docs.ts),
# carried into the tag by one SplitViewStore.
#
# The view takes the room it is given, so the demo gives it a box with a size; the panes hold
# a line of words each, which is enough to see where the bars have put them. How many panes the
# demo shows is its own control, `panes`, because the view counts the children it is given rather
# than being told a number.
export tag SplitViewPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = SplitViewStore.create!

	#applied = {}

	def moved e
		return unless change
		const detail = e.detail or {}
		#applied = { ...#applied, split: detail.split, collapsed: detail.collapsed, sizes: detail.sizes }
		change('split', Math.round(detail.split))
		change('collapsed', !!detail.collapsed)
		change('sizes', (detail.sizes or []).map(do(share) Math.round(share)))

	def render
		# `panes` is a control for the demo rather than a field of the store, so it is taken out
		# before the rest is handed over.
		const { panes, ...rest } = values
		const count = Math.min(4, Math.max(2, Number(panes) or 2))
		const changed = changedValues(#applied, rest)
		if changed
			#applied = { ...rest }
			store.update(changed)
		# Written out one by one rather than built from the index, so the keys stay findable.
		const words = [
			t('components.split-view.demo.pane1')
			t('components.split-view.demo.pane2')
			t('components.split-view.demo.pane3')
			t('components.split-view.demo.pane4')
		]
		<self.docs-SplitViewDemo>
			<SplitView store=store style=styleText @change=moved>
				for index in [0 ... count]
					<div.docs-SplitViewDemo-pane> words[index]

global css .docs-SplitViewDemo
	inline-size: min(420px, 100%)
	block-size: 180px

global css .docs-SplitViewDemo-pane
	padding: var(--spectrum-spacing-200)
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-100)
