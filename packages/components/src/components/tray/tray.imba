# All of the Tray's styles: Spectrum's tray CSS, copied into Imba by `bun run styles`, and the
# tag's own rules in the file's "Local styles" section.
import './tray.styles'
import { TrayStore } from './tray.store'
import { connectStore } from '../../lib/store-tag'

export * from './tray.store'

# Spectrum tray: a panel that slides up from the bottom of the window over a dimmed page, for
# what a popover or a dialog would hold on a large screen — a menu, a picker, a short form —
# where a phone's thumb can reach it. Its data lives in a TrayStore (tray.store.imba):
#
#   <Tray open=sorting label='Sort by' @close=(sorting = no)>
#       <Menu ...>
#
# It is as wide as the window in portrait and Spectrum's 375px in landscape, as tall as its
# content up to 64px from the top, and scrolls past that. Escape and a press on the dimmed page
# close it (`dismissable`, `dismissOnEscape`), which fires `close`.
#
# **It is a real `<dialog>`**, opened with `showModal`: focus stays in it and the page behind
# is inert. Its content names it best with a heading; without one, give it a `label`.
export tag Tray
	#shown = no

	def mount
		reconcile!

	def rendered
		reconcile!
		if $dialog
			store.label ? $dialog.setAttribute('aria-label', store.label) : $dialog.removeAttribute('aria-label')

	# settles the dialog element toward the store, as Modal does
	def reconcile
		return unless $dialog and $dialog.isConnected
		const wanted = store.open
		return if wanted == $dialog.open
		if wanted
			$dialog.showModal()
			# a frame later, so Spectrum's slide has somewhere to come from
			if globalThis.requestAnimationFrame
				globalThis.requestAnimationFrame(&) do
					#shown = yes
					# this element, not imba.commit: one that `confirm()` put in the page is
					# outside the app's render tree, which commit doesn't reach
					render!
			else
				#shown = yes
		else
			$dialog.close()
			#shown = no

	def handleClose
		return unless store.open
		store.hide!
		emit('close')

	def handleCancel e
		e.preventDefault! unless store.dismissOnEscape

	# The tray is the only thing in the window that isn't the dialog or the wrapper round it, so
	# a press that lands on either of those is a press on the dimmed page.
	def handlePointerdown e
		return unless store.dismissable
		return unless e.target == $dialog or e.target == $wrapper
		close!

	def close
		store.hide!
		emit('close')

	def render
		<self.spectrum-Tray-host>
			<dialog$dialog.spectrum-Tray-element @close=handleClose @cancel=handleCancel @pointerdown=handlePointerdown>
				<div$wrapper.spectrum-Tray-wrapper>
					<div.spectrum-Tray.is-open=#shown>
						<slot>

connectStore(Tray, TrayStore)
