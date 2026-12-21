import { Drawer, DrawerStore } from 'simba/drawer'
import { Button, createButtonStore } from 'simba/button'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a Drawer for the docs from the playground's values (see drawer.docs.ts), carried
# into the tag by one DrawerStore.
#
# Like a dialog, a drawer is nothing until something opens it, so the preview gives it the
# button a page would. The playground's own `open` switch does the same thing, and the two
# stay in step because they are the one field.
export tag DrawerPreview
	prop values = {}
	prop styleText = ''

	store = DrawerStore.create!
	openStore = createButtonStore({ variant: 'accent' })
	doneStore = createButtonStore({ treatment: 'outline' })

	#applied = {}

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		openStore.update({ label: t('components.drawer.demo.open') })
		doneStore.update({ label: t('components.drawer.demo.done') })
		<self.docs-DrawerDemo>
			<Button store=openStore @click=store.show!>
			<Drawer store=store style=styleText>
				<div.docs-DrawerDemo-footer slot='footer'>
					<Button store=doneStore @click=store.hide!>

global css .docs-DrawerDemo
	display: flex
	justify-content: center
	padding: var(--spectrum-spacing-300)

global css .docs-DrawerDemo-footer
	padding: var(--spectrum-spacing-300)
	padding-block-start: 0
