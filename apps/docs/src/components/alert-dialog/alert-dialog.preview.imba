import { AlertDialog, AlertDialogStore, confirm } from 'simba/alert-dialog'
import { Button, createButtonStore } from 'simba/button'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders an AlertDialog for the docs from the playground's values (see alert-dialog.docs.ts),
# carried into the tag by one AlertDialogStore.
#
# An alert dialog is nothing until something asks the question, so the preview does what a
# page does: a button that opens it, which the playground's `open` switch also does. On the
# playground a second button asks the same question with `confirm()` and shows the answer.
export tag AlertDialogPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = AlertDialogStore.create!
	openStore = createButtonStore({ variant: 'accent' })
	askStore = createButtonStore({ treatment: 'outline', variant: 'secondary' })
	#applied = {}
	#answer = ''

	def closed
		change('open', no) if change

	def ask
		const { open, ...rest } = values
		#answer = await confirm(rest)
		imba.commit!

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		openStore.update({ label: t('components.alert-dialog.demo.open') })
		askStore.update({ label: t('components.alert-dialog.demo.ask') })
		<self.docs-AlertDialogDemo>
			<Button store=openStore @click=store.show!>
			if change
				<Button store=askStore @click=ask>
				if #answer
					<output.docs-AlertDialogDemo-answer> "{t('components.alert-dialog.demo.answer')} {#answer}"
			<AlertDialog store=store style=styleText @close=closed>

global css .docs-AlertDialogDemo
	display: flex
	flex-wrap: wrap
	align-items: center
	justify-content: center
	gap: var(--spectrum-spacing-300)
	padding: var(--spectrum-spacing-300)

global css .docs-AlertDialogDemo-answer
	font-size: var(--spectrum-font-size-100)
	color: var(--spectrum-neutral-subdued-content-color-default)
