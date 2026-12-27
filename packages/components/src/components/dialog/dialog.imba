# All of the Dialog's styles: Spectrum's dialog CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './dialog.styles'
import { DialogStore } from './dialog.store'
import { connectStore } from '../../lib/store-tag'
import { CloseButton } from '../close-button/close-button'
import { Divider } from '../divider/divider'

export * from './dialog.store'

# Spectrum dialog: the box that takes over the page to ask something or tell you something.
#
#   <Dialog store=confirm heading='Delete this file?' content='This cannot be undone.'>
#     <ButtonGroup slot='buttons'>…
#
#   <Dialog store=info dismissable heading='Release notes'>…       # a cross, no question
#   <Dialog store=form dismissable heading='New password'>        # a cross *and* buttons:
#     <ButtonGroup slot='buttons'>…                                 # Cancel / Save stay shown
#   <Dialog store=sheet size='fullscreenTakeover'>…                # every pixel, for a phone
#   <Dialog store=note modal=no>…                                  # the page stays live
#
# All of its data lives in a DialogStore (dialog.store.imba); `store.show()`, `store.hide()`
# and `store.toggle()` open and close it, and a page can also set `open` directly.
#
# **It is a real `<dialog>`.** That is the whole reason this component is short: the browser
# puts it in the top layer, so no parent's `overflow` or `z-index` can clip it; it draws the
# dimmed page behind through `::backdrop`; it holds focus inside while it is modal and gives
# it back on close; and it answers Esc. Spectrum's CSS supplies the look and nothing else,
# which is the right division — every one of those behaviours is hard to get right by hand and
# all of them are already in the browser.
#
# `modal` chooses between the two ways the browser can show one: `showModal()` makes the rest
# of the page inert, `show()` leaves it alive. A dialog that asks a question wants the first.
export tag Dialog
	def mount
		reconcile!

	def mount
		reconcile!

	def rendered
		reconcile!
		markButtons!

	# The store and the element can disagree — a page sets `open`, the reader presses Esc —
	# and the element is the one that knows what the browser thinks. This settles the two in
	# that direction, and is called on every render for the same reason the popovers are.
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
			# `showModal` throws on a dialog that is already open, which `showing` has ruled out
			store.modal ? $dialog.showModal() : $dialog.show()
		else
			$dialog.close()

	# `close` is the browser telling us it has gone — Esc, a form submit, `close()` — so the
	# store follows the element rather than the other way round, and `cancel` is Esc in
	# particular, which a dialog that must be answered refuses.
	def handleClose
		return unless store.open
		store.hide!
		emit('close')

	def handleCancel e
		unless store.dismissOnEscape
			e.preventDefault!
			return
		# the browser will close it and fire `close` straight after; nothing else to do here

	# A press on the backdrop lands on the dialog element itself, since the box inside it is
	# what the pointer hits for anything else. A dismissable dialog takes that as a dismissal,
	# the way a press outside closes a menu.
	def handlePointerdown e
		return unless store.dismissable and store.modal
		return unless e.target == $dialog
		close!

	def close
		store.hide!
		emit('close')

	# Whether the page put buttons in `slot='buttons'`. Only the DOM knows (a slot's content is
	# the page's), so it is read after each render, and a change renders once more so the panel's
	# `isn-Dialog--withButtons` class follows. The styles use it to show the buttons of a
	# dismissable dialog beside its × (dialog.styles.imba).
	#withButtons = no

	def markButtons
		return unless $buttons
		const has = !!$buttons.firstElementChild
		return if has == #withButtons
		#withButtons = has
		render!

	def render
		<self.spectrum-Dialog-host>
			<dialog$dialog.spectrum-Dialog-element
				.spectrum-Dialog-element--takeover=(store.size == 'fullscreenTakeover')
				ariaLabel=(store.accessibleLabel or null)
				@close=handleClose
				@cancel=handleCancel
				@pointerdown=handlePointerdown
			>
				<div.spectrum-Dialog.spectrum-Dialog-panel.{store.sizeClass}
					.isn-Dialog--withButtons=#withButtons
					.spectrum-Dialog--dismissable=store.dismissable
					.spectrum-Dialog--noDivider=(!store.showsDivider)
				>
					<div.spectrum-Dialog-grid>
						<slot name='hero'>
						if store.heading
							<h2.spectrum-Dialog-heading
								.spectrum-Dialog-heading--noHeader=(!store.header)
							> store.heading
						if store.header
							<div.spectrum-Dialog-header> store.header
						if store.showsDivider
							<Divider.spectrum-Dialog-divider size='M'>
						<div.spectrum-Dialog-content>
							<slot> store.content
						if store.footer
							<div.spectrum-Dialog-footer> store.footer
						<div$buttons.spectrum-Dialog-buttonGroup
							.spectrum-Dialog-buttonGroup--noFooter=(!store.footer)
						>
							<slot name='buttons'>
						if store.showsClose
							<CloseButton.spectrum-Dialog-closeButton
								size='M'
								label=store.closeLabel
								@click=close
							>

connectStore(Dialog, DialogStore)
