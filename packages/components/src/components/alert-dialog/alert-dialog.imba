# All of the AlertDialog's styles: Spectrum's alert dialog CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section. The dialog
# element, the dimmed page and the box that fades in are the Modal's.
import './alert-dialog.styles'
import '../modal/modal.styles'
import { AlertDialogStore, createAlertDialogStore } from './alert-dialog.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'
import { Button } from '../button/button'
import { ButtonGroup } from '../button-group/button-group'
import { Divider } from '../divider/divider'

export * from './alert-dialog.store'

let dialogs = 0

# Spectrum alert dialog: a question or a warning that the page waits on — "Delete 3 files?",
# "Unsaved changes" — with a few words about it and up to three buttons. Its data lives in an
# AlertDialogStore (alert-dialog.store.imba); `open` shows it.
#
#   <AlertDialog open=asking heading='Delete 3 files?' variant='destructive'
#       primaryLabel='Delete' cancelLabel='Cancel' @primary=remove @close=(asking = no)>
#       "They go to the bin for 30 days."
#
# Or without any markup, from code, with `confirm()` (below).
#
# `variant` is Spectrum's kind: confirmation (an accent button), information, warning and error
# (an outline primary button; warning and error with a mark), destructive (a red one). The
# buttons go cancel, secondary, primary, and each fires its own event — `primary`,
# `secondary`, `cancel` — then shuts the dialog, which fires `close`. Escape is `cancel`.
#
# **It is a real `<dialog>`** with the `alertdialog` role, named by its heading and described
# by its words, opened with `showModal`: the rest of the page is inert until it is answered.
# It opens on the primary button, except a destructive one, which opens on Cancel. A press on
# the dimmed page does nothing: an alert is answered with a button.
export tag AlertDialog
	#id = "spectrum-AlertDialog-{++dialogs}"
	#shown = no

	def mount
		reconcile!

	def rendered
		reconcile!
		# attributes, not `=`, so an absent one is absent rather than the word "null"
		if $dialog
			$dialog.setAttribute('role', 'alertdialog')
			store.heading ? $dialog.setAttribute('aria-labelledby', "{#id}-heading") : $dialog.removeAttribute('aria-labelledby')
			$dialog.setAttribute('aria-describedby', "{#id}-content")

	# The store and the element can disagree (a page sets `open`, the reader presses Escape);
	# this settles them toward the store, as Modal and Dialog do.
	def reconcile
		return unless $dialog and $dialog.isConnected
		const wanted = store.open
		return if wanted == $dialog.open
		if wanted
			$dialog.showModal()
			if globalThis.requestAnimationFrame
				globalThis.requestAnimationFrame(&) do
					#shown = yes
					# this element, not imba.commit: one that `confirm()` put in the page is
					# outside the app's render tree, which commit doesn't reach
					render!
					# only now: until `.is-open` the box is hidden, and a hidden button can't
					# take focus
					focusAnswer!
			else
				#shown = yes
		else
			$dialog.close()
			#shown = no

	def focusAnswer
		const target = $dialog.querySelector("[data-answer='{store.focusOn}'] button")
		target.focus! if target

	def answer kind
		emit(kind)
		store.hide!
		emit('close', { answer: kind })

	# Escape: a cancel, or refused for one that must be answered with a button
	def handleCancel e
		e.preventDefault!
		answer('cancel') if store.dismissOnEscape

	# the browser closed it some other way (a form inside submitting): the store follows
	def handleClose
		return unless store.open
		store.hide!
		emit('close', { answer: 'cancel' })

	def render
		<self.spectrum-AlertDialog-host>
			<dialog$dialog.spectrum-Modal-element @cancel=handleCancel @close=handleClose>
				<div.spectrum-Modal.spectrum-Modal-panel.spectrum-AlertDialog-panel .is-open=#shown>
					<section.spectrum-AlertDialog.{store.variantClass}>
						<div.spectrum-AlertDialog-grid>
							<div.spectrum-AlertDialog-header>
								<h2.spectrum-AlertDialog-heading id="{#id}-heading"> store.heading
								if store.icon
									<Icon name=store.icon size='M'>
							<Divider.spectrum-AlertDialog-divider size='M'>
							<section.spectrum-AlertDialog-content id="{#id}-content">
								<slot> store.content
							<ButtonGroup.spectrum-AlertDialog-buttonGroup alignment='end'>
								if store.cancelLabel
									<Button data-answer='cancel' variant='secondary' treatment='outline' label=store.cancelLabel @click=answer('cancel')>
								if store.secondaryLabel
									<Button data-answer='secondary' variant='secondary' treatment='outline' label=store.secondaryLabel @click=answer('secondary')>
								<Button data-answer='primary' variant=store.primaryButton.variant treatment=store.primaryButton.treatment label=store.primaryLabel @click=answer('primary')>

connectStore(AlertDialog, AlertDialogStore)

# Asks with an alert dialog from code and waits for the answer: "primary", "secondary" or
# "cancel" (Escape is a cancel). The dialog is put in the page for the question and taken away
# after it.
#
#   if await confirm({ heading: 'Delete 3 files?', variant: 'destructive',
#           primaryLabel: 'Delete', cancelLabel: 'Cancel' }) == 'primary'
#       remove!
#
# A cancel button is added ("Cancel") when none is given, so there is always a way out.
export def confirm options = {} # type: (options: { variant?: "confirmation" | "information" | "warning" | "error" | "destructive", heading?: string, content?: string, primaryLabel?: string, secondaryLabel?: string, cancelLabel?: string, dismissOnEscape?: boolean }) => Promise<"primary" | "secondary" | "cancel">
	new Promise do(resolve)
		const store = createAlertDialogStore({ cancelLabel: 'Cancel', ...options, open: yes })
		const el = <AlertDialog store=store>
		el.addEventListener('close', do(e)
			resolve((e.detail and e.detail.answer) or 'cancel')
			# after this frame, so the dialog's own handlers finish first
			setTimeout(&, 0) do el.remove!
		)
		document.body.appendChild(el)
