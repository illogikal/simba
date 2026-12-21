# All of the Tour's styles. Spectrum has no tour, so every rule is simba's own, in the file's
# "Local styles" section. The card it shows is the CoachMark, which brings Spectrum's.
import './tour.styles'
import '../../lib/popover.styles'
import { TourStore } from './tour.store'
import { connectStore } from '../../lib/store-tag'
import { CoachMark, CoachMarkStore } from '../coach-mark/coach-mark'
import { Button } from '../button/button'
import { asPopover, closePopover, isPopoverOpen, openPopover, placePopover } from '../../lib/popover'

export * from './tour.store'

# A guided walk around a page: a card that stops at one thing after another and says what each
# one is for.
#
#   <Tour store=tour>                              # and somewhere: tour.start!
#
#   const tour = createTourStore({ steps: [
#       { target: '#filters', title: 'Filters', content: 'Narrow a long list down.' }
#       { target: '#save', title: 'Saving', content: 'Keep a search you will want again.' }
#   ] })
#
# All of its data lives in a TourStore (tour.store.imba). Each step names what it points at
# with a CSS selector; a step with no target is shown in the middle of the window, which is
# what an opening or a closing step usually wants.
#
# **It is the library's own parts, not a library of its own.** The card is the CoachMark, the
# placement is lib/popover.ts — the same code that puts a menu under its button — and the step
# count is Spectrum's. (The old implementation pulled in intro.js, which brought its own CSS,
# its own idea of a button and no way to use anything from the design system.)
#
# **The overlay dims the page and cuts a hole around the step's target**, so the thing being
# talked about is the one thing still lit. The hole is a box-shadow on a transparent box
# rather than four strips or an SVG mask: one element, no seams, and it follows the target on
# scroll and resize.
#
# **Keyboard.** Escape ends the tour, the arrow keys move between steps, and the card's own
# buttons are reached by Tab. Focus goes to the card as each step comes up and is handed back
# where it came from when the tour ends.
export tag Tour
	#markStore = CoachMarkStore.create({ open: yes })
	#returnFocus = null
	#frame = null

	get step
		store.step

	# The thing this step is about, or nothing for a step that stands on its own.
	get target
		const selector = step and step.target
		return null unless selector
		try
			globalThis.document.querySelector(selector)
		catch
			# a selector a page got wrong should not take the tour down with it
			null

	def mount
		asPopover($popup)
		#onMove = do place!
		window.addEventListener('resize', #onMove)
		window.addEventListener('scroll', #onMove, { capture: yes, passive: yes })

	def unmount
		window.removeEventListener('resize', #onMove)
		window.removeEventListener('scroll', #onMove, { capture: yes })
		globalThis.cancelAnimationFrame(#frame) if #frame

	def rendered
		return unless self.isConnected
		fillMark!
		if store.open and store.hasSteps and !isPopoverOpen($popup)
			show!
		elif (!store.open or !store.hasSteps) and isPopoverOpen($popup)
			hide!
		place! if store.open

	# The card is a CoachMark, so each step is written into its store rather than into markup.
	def fillMark
		return unless step
		#markStore.update({
			title: step.title
			image: step.image
			imageAlt: step.imageAlt
			step: store.stepNumber
			steps: store.count
			open: yes
		})

	def show
		#returnFocus = globalThis.document.activeElement
		openPopover($popup, do place!)
		emit('start', store.detail)
		focusCard!

	def hide
		closePopover($popup)
		emit('end', store.detail)
		const back = #returnFocus
		#returnFocus = null
		back.focus() if back and back.focus

	# The card goes beside the thing it is about, or in the middle of the window when the step
	# points at nothing — and the hole in the overlay goes around the same thing.
	def place
		return unless store.open and $popup
		const element = target
		if element
			scrollIntoView(element)
			placePopover({ anchor: element, popup: $popup })
		else
			centre!
		placeSpotlight(element)

	def centre
		$popup.style.top = '50%'
		$popup.style.left = '50%'
		$popup.style.transform = 'translate(-50%, -50%)'
		$popup.dataset.side = 'centre'

	# The hole: a transparent box over the target with a shadow big enough to cover everything
	# outside it. One element, so there are no seams where four strips would meet.
	def placeSpotlight element
		return unless $spotlight
		unless store.overlay and element
			$spotlight.style.opacity = store.overlay ? '1' : '0'
			$spotlight.style.inset = store.overlay ? '0' : ''
			$spotlight.style.width = ''
			$spotlight.style.height = ''
			$spotlight.style.borderRadius = ''
			return
		const box = element.getBoundingClientRect()
		const pad = Math.max(0, store.spotlightPadding)
		$spotlight.style.opacity = '1'
		$spotlight.style.inset = ''
		$spotlight.style.top = "{Math.round(box.top - pad)}px"
		$spotlight.style.left = "{Math.round(box.left - pad)}px"
		$spotlight.style.width = "{Math.round(box.width + pad * 2)}px"
		$spotlight.style.height = "{Math.round(box.height + pad * 2)}px"
		$spotlight.style.borderRadius = "{Math.round(pad)}px"

	# A step whose target is off screen is no use, so the page is scrolled to it first. The
	# browser's own smooth scrolling is used, which also means a reader who has asked for less
	# motion gets the jump — that preference is honoured by the browser, not by this.
	def scrollIntoView element
		const box = element.getBoundingClientRect()
		const inside = box.top >= 0 and box.bottom <= window.innerHeight
		return if inside
		element.scrollIntoView({ block: 'center', behavior: 'smooth' })

	def focusCard
		# after the frame, so the card is where it is going to be before focus lands on it
		#frame = globalThis.requestAnimationFrame do
			const card = $popup and $popup.querySelector('[role="dialog"]')
			return unless card
			# A dialog is not focusable by itself, and focus that falls through to the body
			# takes the arrow keys with it — they are handled on the popup, which the body is
			# not inside. `-1` makes it focusable without putting it in the tab order.
			card.tabIndex = -1 unless card.hasAttribute('tabindex')
			card.focus()

	def goNext
		const wasEnd = store.atEnd
		store.next!
		emit(wasEnd ? 'end' : 'step', store.detail)
		imba.commit!
		focusCard! unless wasEnd

	def goBack
		return if store.atStart
		store.back!
		emit('step', store.detail)
		imba.commit!
		focusCard!

	def skip
		store.stop!
		imba.commit!

	def handleKeydown e
		if e.key == 'Escape' and store.dismissOnEscape
			e.preventDefault!
			skip!
		elif e.key == 'ArrowRight'
			e.preventDefault!
			goNext!
		elif e.key == 'ArrowLeft'
			e.preventDefault!
			goBack!

	def render
		<self.spectrum-Tour>
			# The overlay is one element that dims everything and a second that cuts the hole.
			# Both are out of the page for a screen reader: what they do is visual, and the card
			# already says what the step is about.
			if store.overlay and store.open
				<div.spectrum-Tour-overlay aria-hidden='true'>
				<div$spotlight.spectrum-Tour-spotlight aria-hidden='true'>
			<div$popup.spectrum-Popup.spectrum-Popup--bare.spectrum-Tour-popup @keydown=handleKeydown>
				<CoachMark store=#markStore>
					if step and step.content
						step.content
					else
						<slot>
					<div.spectrum-Tour-buttons slot='footer'>
						if store.showsSkip
							<Button variant='secondary' treatment='outline' size='S' @click=skip>
								store.skipLabel
						if store.showsBack
							<Button
								variant='secondary'
								treatment='outline'
								size='S'
								disabled=!store.canGoBack
								@click=goBack
							>
								store.backLabel
						<Button variant='accent' size='S' @click=goNext>
							store.forwardLabel

connectStore(Tour, TourStore)
