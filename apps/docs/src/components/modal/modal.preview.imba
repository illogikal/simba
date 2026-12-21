import { Modal, ModalStore } from 'simba/modal'
import { Button, createButtonStore } from 'simba/button'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a Modal for the docs from the playground's values (see modal.docs.ts), carried into
# the tag by one ModalStore.
#
# A modal is nothing until something opens it, so the preview does what a page does: a button
# that puts it up. The playground's own `open` switch does the same thing, and the two stay in
# step because they are the one field.
#
# What is inside it is the page's own — that is the whole point of a Modal rather than a
# Dialog — so the demo puts a heading, a line of words and a button to close it in there.
export tag ModalPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = ModalStore.create!
	openStore = createButtonStore({ variant: 'accent' })
	closeStore = createButtonStore({ treatment: 'outline' })

	#applied = {}

	# Closing is something the modal does to itself — Escape, a press on the dimmed page — so
	# the playground is told, and its `open` switch follows.
	def closed
		return unless change
		#applied = { ...#applied, open: no }
		change('open', no)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		openStore.update({ label: t('components.modal.demo.open') })
		closeStore.update({ label: t('components.modal.demo.close') })
		<self.docs-ModalDemo>
			<Button store=openStore @click=store.show!>
			<Modal store=store style=styleText @close=closed>
				<div.docs-ModalDemo-body>
					<h2.docs-ModalDemo-heading> t('components.modal.demo.heading')
					<p.docs-ModalDemo-text> t('components.modal.demo.text')
					<Button store=closeStore @click=(do store.hide!; closed!)>

global css .docs-ModalDemo
	display: flex
	justify-content: center
	padding: var(--spectrum-spacing-300)

global css .docs-ModalDemo-body
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-200)
	align-items: flex-start
	padding: var(--spectrum-spacing-400)
	font-family: var(--spectrum-sans-font-family-stack)
	color: var(--spectrum-neutral-content-color-default)

global css .docs-ModalDemo-heading
	margin: 0
	font-size: var(--spectrum-font-size-300)

global css .docs-ModalDemo-text
	margin: 0
	font-size: var(--spectrum-font-size-100)
