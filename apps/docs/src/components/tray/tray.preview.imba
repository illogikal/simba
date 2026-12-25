import { Tray, TrayStore } from 'simba/tray'
import { Button, createButtonStore } from 'simba/button'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a Tray for the docs from the playground's values (see tray.docs.ts), carried into the
# tag by one TrayStore. A tray is nothing until something opens it, so a button does, as on a
# page; the playground's `open` switch does too. In it, a short list of choices stands in for
# the menu or picker a tray usually holds, and picking one closes it.
export tag TrayPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = TrayStore.create!
	openStore = createButtonStore({ variant: 'accent' })
	#applied = {}

	def closed
		change('open', no) if change

	def choose
		store.hide!
		closed!

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		openStore.update({ label: t('components.tray.demo.open') })
		<self.docs-TrayDemo>
			<Button store=openStore @click=store.show!>
			<Tray store=store style=styleText @close=closed>
				<div.docs-TrayDemo-content>
					<h2.docs-TrayDemo-heading> t('components.tray.demo.heading')
					for key in ['name', 'date', 'size']
						<button.docs-TrayDemo-choice type='button' @click=choose> t("components.tray.demo.{key}")

global css .docs-TrayDemo
	display: flex
	justify-content: center
	padding: var(--spectrum-spacing-300)

global css .docs-TrayDemo-content
	display: flex
	flex-direction: column
	padding-inline: var(--spectrum-spacing-300)

global css .docs-TrayDemo-heading
	margin: 0 0 var(--spectrum-spacing-200)
	font-size: var(--spectrum-font-size-300)
	color: var(--spectrum-heading-color)

global css .docs-TrayDemo-choice
	all: unset
	padding: var(--spectrum-spacing-200) var(--spectrum-spacing-100)
	font-size: var(--spectrum-font-size-100)
	color: var(--spectrum-neutral-content-color-default)
	border-radius: var(--spectrum-corner-radius-100)
	cursor: pointer

global css .docs-TrayDemo-choice@hover
	background: var(--spectrum-gray-200)

global css .docs-TrayDemo-choice@focus-visible
	outline: 2px solid var(--spectrum-focus-indicator-color)
	outline-offset: 0
