# All of the Modal's styles: Spectrum's modal CSS, copied into Imba by `bun run styles`, and
# the tag's own rules in the file's "Local styles" section.
import './modal.styles'
import { ModalStore } from './modal.store'
import { connectStore } from '../../lib/store-tag'

export * from './modal.store'

# Spectrum modal: the box that comes up over a dimmed page, holding whatever you put in it.
# Its own data lives in a ModalStore (modal.store.imba); `store.show()` and `store.hide()`
# open and close it, or bind `open`.
#
#   <Modal store=modal label='Pick a plan' dismissable>
#       <div> "anything at all"
#
#   <Modal open=showing size='fullscreenTakeover' @close=(do showing = no)>
#
# A Dialog is the box with a heading, a divider and a row of buttons; this is the container
# and the dimmed page behind it, for content that is none of those things. A Dialog opens
# itself, so it does not need one — put a Modal around your own markup, not around a Dialog.
#
# **It is a real `<dialog>`**, opened with `showModal`, so the browser puts it in the top
# layer above everything on the page, holds focus inside it while it is open, makes the rest
# of the page inert and dims it through `::backdrop`. Spectrum's own classes sit on the box
# inside, which is what fades and slides in when it opens.
export tag Modal
	# Spectrum animates the box in through `.is-open` — opacity and a small slide. A class put
	# on in the same frame the dialog opens has nothing to animate from, so it is added a
	# frame later and the box fades and slides in. On the way out the dialog closes at once:
	# a <dialog> leaves the top layer when it closes, so there is nothing left to animate.
	#shown = no

	def mount
		reconcile!

	def rendered
		reconcile!

	# The store and the element can disagree — a page sets `open`, the reader presses Esc — and
	# the element is the one that knows what the browser thinks. This settles the two in that
	# direction, on every render.
	def reconcile
		return unless $dialog
		# `showModal` throws on an element that is not in the document yet, which the first
		# render of one that is already open is — and the throw takes the whole page's render
		# with it. `mount` runs this again once it is in.
		return unless $dialog.isConnected
		const wanted = store.open
		const showing = $dialog.open
		return if wanted == showing
		if wanted
			$dialog.showModal()
			# rendered on a server there are no frames; the class goes on with the markup
			if globalThis.requestAnimationFrame
				globalThis.requestAnimationFrame(&) do
					#shown = yes
					imba.commit!
			else
				#shown = yes
		else
			$dialog.close()
			#shown = no

	# `close` is the browser saying it has gone — Esc, `close()`, a form submit — so the store
	# follows the element rather than the other way round.
	def handleClose
		return unless store.open
		store.hide!
		emit('close')

	# Esc, in particular, which a modal that must be answered refuses.
	def handleCancel e
		e.preventDefault! unless store.dismissOnEscape

	# A press on the dimmed page behind lands on the dialog element itself: the box inside is
	# what the pointer hits for anything else.
	def handlePointerdown e
		return unless store.dismissable
		return unless e.target == $dialog
		close!

	def close
		store.hide!
		emit('close')

	def render
		<self.spectrum-Modal-host>
			<dialog$dialog.spectrum-Modal-element
				.spectrum-Modal-element--takeover=(store.size == 'fullscreenTakeover')
				ariaLabel=(store.label or null)
				@close=handleClose
				@cancel=handleCancel
				@pointerdown=handlePointerdown
			>
				<div.spectrum-Modal.spectrum-Modal-panel
					.{store.sizeClass}
					.{store.widthClass}
					.spectrum-Modal--responsive=store.responsive
					.is-open=#shown
				>
					<slot>

connectStore(Modal, ModalStore)
