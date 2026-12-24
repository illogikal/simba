import { SplitButton, SplitButtonStore } from 'simba/split-button'
import { Menu, MenuItem } from 'simba/menu'
import { Popover } from 'simba/popover'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a SplitButton for the docs from the playground's values (see split-button.docs.ts),
# carried into the tag by one SplitButtonStore.
#
# What the chevron opens is the page's own, so the demo writes a menu of three rows and shows
# what came back from the last press.
export tag SplitButtonPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = SplitButtonStore.create!

	#applied = {}
	picked = ''

	def acted e
		picked = t('components.split-button.demo.acted')
		imba.commit!

	def chose e
		picked = e.detail and e.detail.label or ''
		imba.commit!

	def opened e
		return unless change
		const open = !!e.detail
		return if open == !!#applied.open
		#applied = { ...#applied, open: open }
		change('open', open)

	# The popover reports its own state as well, and both halves have to reach the playground or
	# `open` goes out of step with what is on screen: the button says it opened, the popover says
	# it shut, and whichever spoke last wins. Both are routed through `opened`, which already
	# ignores anything that is not a change.
	def handlePopover e
		opened(e)

	def handleDismiss
		opened({ detail: no })

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.docs-SplitButtonDemo>
			<SplitButton$splitButton store=store style=styleText @action=acted @select=chose @open=opened>
			<span.docs-SplitButtonDemo-picked> picked
			<Popover$popup
				anchor=$splitButton
				minWidth=yes
				open=#applied.open
				@open=handlePopover
				@dismiss=handleDismiss
			>
				<Menu size=store.size>
					<MenuItem label=t('components.split-button.demo.copy') value='copy'>
					<MenuItem label=t('components.split-button.demo.template') value='template'>
					<MenuItem label=t('components.split-button.demo.export') value='export'>

global css .docs-SplitButtonDemo
	display: flex
	flex-direction: column
	align-items: center
	gap: var(--spectrum-spacing-100)

global css .docs-SplitButtonDemo-picked
	min-block-size: 1.2em
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-neutral-content-color-default)
