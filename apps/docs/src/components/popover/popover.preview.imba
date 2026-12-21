import { Popover, PopoverStore } from 'simba/popover'
import { Button, createButtonStore } from 'simba/button'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a Popover for the docs from the playground's values (see popover.docs.ts), carried
# into the tag by one PopoverStore.
#
# A popover is nothing until something puts it up, and it hangs off whatever that something is,
# so the preview does what a page does: a button, and the popover anchored to it. The
# playground's `open` switch works the same field, so the two stay in step.
export tag PopoverPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = PopoverStore.create!
	buttonStore = createButtonStore({ treatment: 'outline' })

	#applied = {}

	# It can put itself away — Escape, a press elsewhere — so the playground is told, and its
	# `open` switch follows.
	def opened e
		return unless change
		const open = !!e.detail
		return if open == !!#applied.open
		#applied = { ...#applied, open: open }
		change('open', open)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		buttonStore.update({ label: t('components.popover.demo.open') })
		<self.docs-PopoverDemo>
			<Button$button store=buttonStore @click=store.toggle!>
			<Popover store=store anchor=$button style=styleText @open=opened>
				<div.docs-PopoverDemo-body>
					<p.docs-PopoverDemo-text> t('components.popover.demo.text')

global css .docs-PopoverDemo
	display: flex
	justify-content: center
	padding: var(--spectrum-spacing-300)

global css .docs-PopoverDemo-body
	max-inline-size: 240px
	padding: var(--spectrum-spacing-200)

global css .docs-PopoverDemo-text
	margin: 0
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-100)
	color: var(--spectrum-neutral-content-color-default)
