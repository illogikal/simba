import { Drawer, DrawerStore } from 'simba/drawer'
import { Button, createButtonStore } from 'simba/button'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a Drawer for the docs from the playground's values (see drawer.docs.ts), carried
# into the tag by one DrawerStore.
#
# Like a dialog, a drawer is nothing until something opens it, so the preview gives it the
# button a page would. The playground's own `open` switch is the same field, and the two are
# kept in step by hand: a press on either, or the drawer putting itself away, tells the other.
export tag DrawerPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = DrawerStore.create!
	openStore = createButtonStore({ variant: 'accent' })
	doneStore = createButtonStore({ treatment: 'outline' })

	#applied = {}

	# The demo's own button and the switch in the options form are two ways to the same field, so
	# each has to tell the other. The button sets the store, which the playground cannot see by
	# itself, and the drawer can put itself away — Escape, a press on the backdrop, its own
	# buttons — which the form would otherwise never hear about either.
	def opened
		#applied = { ...#applied, open: yes }
		store.show!
		change('open', yes) if change

	def closed
		#applied = { ...#applied, open: no }
		change('open', no) if change

	def dismiss
		store.hide!
		closed!

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		openStore.update({ label: t('components.drawer.demo.open') })
		doneStore.update({ label: t('components.drawer.demo.done') })
		<self.docs-DrawerDemo>
			<Button store=openStore @click=opened>
			<Drawer store=store style=styleText @close=closed>
				<div.docs-DrawerDemo-footer slot='footer'>
					<Button store=doneStore @click=dismiss>

global css .docs-DrawerDemo
	display: flex
	justify-content: center
	padding: var(--spectrum-spacing-300)

global css .docs-DrawerDemo-footer
	padding: var(--spectrum-spacing-300)
	padding-block-start: 0
