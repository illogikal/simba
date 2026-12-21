import { Dialog, DialogStore } from 'simba/dialog'
import { Button, createButtonStore } from 'simba/button'
import { ButtonGroup, createButtonGroupStore } from 'simba/button-group'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a Dialog for the docs from the playground's values (see dialog.docs.ts), carried
# into the tag by one DialogStore.
#
# A dialog is nothing until something opens it, so the preview does what a page does: a button
# that puts it up. The playground's own `open` switch does the same thing, and the two stay in
# step because they are the one field.
#
# The two buttons at the bottom are the page's rather than the dialog's — a dialog holds
# whatever buttons the question needs — so they stand in for a real pair and both close it.
export tag DialogPreview
	prop values = {}
	prop styleText = ''

	store = DialogStore.create!
	openStore = createButtonStore({ variant: 'accent' })
	cancelStore = createButtonStore({ treatment: 'outline' })
	confirmStore = createButtonStore({ variant: 'negative' })
	groupStore = createButtonGroupStore({})

	#applied = {}

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		openStore.update({ label: t('components.dialog.demo.open') })
		cancelStore.update({ label: t('components.dialog.demo.cancel') })
		confirmStore.update({ label: t('components.dialog.demo.confirm') })
		<self.docs-DialogDemo>
			<Button store=openStore @click=store.show!>
			<Dialog store=store style=styleText @close=(values.open = no)>
				<ButtonGroup store=groupStore slot='buttons'>
					<Button store=cancelStore @click=store.hide!>
					<Button store=confirmStore @click=store.hide!>

global css .docs-DialogDemo
	display: flex
	justify-content: center
	padding: var(--spectrum-spacing-300)
