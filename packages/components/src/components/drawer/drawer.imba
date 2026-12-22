# The Drawer's styles. Spectrum has no drawer, so there is no generated section here: the
# whole file is the tag's own rules.
import './drawer.styles'
import { DrawerStore } from './drawer.store'
import { connectStore } from '../../lib/store-tag'
import { CloseButton } from '../close-button/close-button'

export * from './drawer.store'

# A drawer: the panel that slides in from an edge of the window and holds something alongside
# the page rather than in the middle of it — filters, a detail view, a basket.
#
#   <Drawer store=filters heading='Filters'>…
#   <Drawer store=cart side='start'>…            # in from the leading edge
#   <Drawer store=notes side='bottom' size='S'>…
#   <Drawer store=notes modal=no>…               # the page stays live beside it
#
# All of its data lives in a DrawerStore (drawer.store.imba); `store.show()`, `store.hide()`
# and `store.toggle()` open and close it.
#
# Spectrum has never shipped CSS for one, so the panel is drawn here. What it is built on is
# not: like the Dialog, it is a real `<dialog>`, which is what puts it in the top layer, dims
# the page behind it through `::backdrop`, holds focus inside it while it is modal, gives the
# focus back on close, and answers Esc. The part worth writing by hand is the panel and the
# way it arrives; all of that is the browser's.
#
# `side` is `start` or `end` rather than left or right, so a drawer that comes in from the
# right of an English page comes in from the left of an Arabic one with nothing to configure.
export tag Drawer
	def mount
		reconcile!

	def rendered
		reconcile!

	# The store and the element can disagree — a page sets `open`, the reader presses Esc — and
	# the element is the one that knows what the browser thinks.
	def reconcile
		return unless $drawer
		const wanted = store.open
		# The class is what the panel slides on, so it has to be put right even when the element
		# is already in the state that is wanted. The browser closes the dialog itself on Escape
		# and on its own close button, which leaves `open` already false by the time this runs —
		# the check below then returns, `is-open` stays on a closed drawer, and the next opening
		# has no class change to animate: the panel simply appeared.
		if !wanted and !$drawer.open
			$drawer.classList.remove('is-open')
		if wanted == $drawer.open then return
		if wanted
			store.modal ? $drawer.showModal() : $drawer.show()
			# the panel is placed off its edge until this class lands, and the class has to
			# land after the element is shown or there is nothing to slide from — the same
			# dance lib/popover.ts does, for the same reason
			clearTimeout(#leaving) if #leaving
			#leaving = null
			$drawer.getBoundingClientRect()
			$drawer.classList.add('is-open')
		else
			$drawer.classList.remove('is-open')
			# let it slide out before the browser takes it off the screen
			const ms = exitMs()
			if ms == 0
				$drawer.close()
			else
				#leaving = setTimeout(&, ms) do
					#leaving = null
					$drawer.close() if $drawer and $drawer.open and !store.open

	# How long the panel says it takes to go, from whatever the CSS and its `--mod-` hooks
	# say, so reduced motion and a retuned duration both reach this without being repeated.
	def exitMs
		const panel = $drawer.querySelector('.spectrum-Drawer-panel')
		return 0 unless panel
		const declared = window.getComputedStyle(panel).transitionDuration or ''
		let longest = 0
		for part in declared.split(',')
			const text = part.trim!
			const value = Number.parseFloat(text)
			continue if Number.isNaN(value)
			const ms = text.endsWith('ms') ? value : value * 1000
			longest = ms if ms > longest
		longest > 16 ? longest : 0

	def handleClose
		return unless store.open
		store.hide!
		emit('close')

	def handleCancel e
		e.preventDefault! unless store.dismissOnEscape

	# A press on the backdrop lands on the dialog element; the panel inside it takes every
	# other press. A dismissable drawer treats that as putting it away.
	def handlePointerdown e
		return unless store.dismissable and store.modal
		return unless e.target == $drawer
		close!

	def close
		store.hide!
		emit('close')

	def render
		<self.spectrum-Drawer>
			<dialog$drawer.spectrum-Drawer-element
				ariaLabel=(store.accessibleLabel or null)
				@close=handleClose
				@cancel=handleCancel
				@pointerdown=handlePointerdown
			>
				<div.spectrum-Drawer-panel.{store.sideClass}.{store.sizeClass}>
					if store.heading or store.dismissable
						<header.spectrum-Drawer-header>
							<h2.spectrum-Drawer-heading> store.heading
							if store.dismissable
								<CloseButton.spectrum-Drawer-close
									size='M'
									label=store.closeLabel
									@click=close
								>
					<div.spectrum-Drawer-content>
						<slot> store.content
					<slot name='footer'>

connectStore(Drawer, DrawerStore)
