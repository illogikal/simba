# All of the Popover's styles: Spectrum's popover CSS, copied into Imba by `bun run styles`,
# the shared positioning in lib/popover.styles, and the tag's own rules in the file's "Local
# styles" section.
import './popover.styles'
import '../../lib/popover.styles'
import { PopoverStore } from './popover.store'
import { connectStore } from '../../lib/store-tag'
import { asPopover, closePopover, isPopoverOpen, openPopover, placePopover } from '../../lib/popover'

export * from './popover.store'

# Spectrum popover: a card that hangs off something and sits above everything else on the page.
# Its own data lives in a PopoverStore (popover.store.imba); the content is its children.
#
#   <Popover anchor=$button open=showing>
#       <p> "Anything at all"
#
#   <Popover anchor=$field matchWidth card=no>       # position only, content paints its card
#   <Popover anchor=$help placement='end' tip>       # beside it, with the little triangle
#
# This is the one copy of what every overlay in the library used to carry its own version of:
# the native `popover` attribute that puts it in the top layer, the placement maths, the
# listeners that keep it under its anchor through a resize or a scroll, and the press outside
# that puts it away. A menu, a combo box's list and a date picker's calendar are all this tag
# with something different inside (COMPONENT_NOTES.md, batch 12).
#
# The browser's own popover is what lifts it above the page, so no parent's `overflow`,
# `z-index` or `clip` can cut it in half. It is a `manual` popover rather than an `auto` one:
# an auto popover shuts on the very press that opens it, because the browser's light dismiss
# sees that press and does not recognise the trigger as the invoker — and it would also close
# any popover below it in the stack, which is wrong for a menu opened from inside a dialog. So
# Escape and a press elsewhere are answered here, and both arrive back as `open` on the store.
#
# Events: `open` with `yes`/`no` whenever it goes up or comes down, by any route, and `dismiss`
# when that was the reader's doing (Escape, a press outside, Tab) rather than the page's — a
# trigger listens for that one to take focus back.
export tag Popover
	# Classes for the popover element itself. A class written on the tag lands on the host,
	# which is `display: contents` and holds nothing — a control that styles its own popup, or
	# looks for it in the page, wants the class on the popover inside.
	prop popupClass = ''

	# What it hangs off: an element, or a tag of ours. Without one it is placed at the top left
	# of the viewport, which is almost never what a page wants — pass the trigger.
	prop anchor = null

	get anchorElement
		const target = anchor
		return null unless target
		# a tag of ours is an element; anything else may be a ref object wrapping one
		target.nodeType ? target : (target.el or null)

	def show
		return if store.open
		store.setOpen(yes)
		openPopover($popup, do place!)
		emit('open', yes)

	def hide dismissed = no
		return unless store.open or isPopoverOpen($popup)
		store.setOpen(no)
		closePopover($popup)
		emit('open', no)
		emit('dismiss') if dismissed

	def toggle
		store.open ? hide! : show!

	# Where it goes. Everything but the store's own options is lib/popover.ts.
	def place
		const target = anchorElement
		return unless target
		placePopover(Object.assign({ anchor: target, popup: $popup }, store.placeOptions))
		# The card's side class follows where it went, which can be the other side. lib/popover
		# writes a sideways side by the screen (`end` is the right-hand one, in either direction),
		# and Spectrum's classes are by the text, so a right-to-left page swaps the two back.
		let landed = $popup.dataset.side or ''
		landed = '' unless ['top', 'bottom', 'start', 'end'].includes(landed)
		if (landed == 'start' or landed == 'end') and window.getComputedStyle($popup).direction == 'rtl'
			landed = landed == 'end' ? 'start' : 'end'
		store.setLanded(landed) if landed != store.landed

	# The browser can close a popover without telling the store — Escape reaches it first, and
	# a page may call `hidePopover` itself — so the store follows the popup rather than the
	# other way round. A toggle event does not bubble, so this is bound on the popup itself.
	def handleToggle e
		const open = e.newState == 'open'
		return if open == store.open
		store.setOpen(open)
		place! if open
		emit('open', open)

	def handleKeydown e
		return unless store.dismissable and store.open
		if e.key == 'Escape'
			e.preventDefault!
			hide(yes)
		elif e.key == 'Tab' and !e.defaultPrevented
			# an overlay is a trap door, not part of the tab order: tabbing away puts it away —
			# unless what's inside moves the focus itself and says so by preventing the default
			# (a ColorField's picker steps through its square and sliders with Tab)
			hide(yes)

	# A press anywhere outside puts it away, the way every other overlay on a page behaves. It
	# is pointerdown rather than click: a press that starts outside has already left. The
	# anchor is outside the popover and must not count, or the trigger's own press would shut
	# what it just opened.
	def handleOutside e
		return unless store.dismissable and store.open
		return if self.contains(e.target)
		const target = anchorElement
		return if target and target.contains(e.target)
		hide(yes)

	def mount
		asPopover($popup)
		#reposition = do place! if store.open
		window.addEventListener('resize', #reposition)
		# a scroll anywhere can move the anchor out from under its popover
		window.addEventListener('scroll', #reposition, { capture: yes, passive: yes })
		#outside = do(e) handleOutside(e)
		document.addEventListener('pointerdown', #outside, yes)
		#keys = do(e) handleKeydown(e)
		document.addEventListener('keydown', #keys)
		reconcile!

	def unmount
		window.removeEventListener('resize', #reposition)
		window.removeEventListener('scroll', #reposition, { capture: yes })
		document.removeEventListener('pointerdown', #outside, yes)
		document.removeEventListener('keydown', #keys)

	# A page can work the popover through its store as well as through `show` and `hide`. Not
	# before it is in the page, though: a popover that is not in the document cannot be shown,
	# and the first render of one whose store already says `open` happens while it is still
	# being built — hence `mount` calling this again.
	def reconcile
		return unless self.isConnected
		# The event is sent from here as well as from `show` and `hide`: a control that works
		# the popover through its store — `<Popover open=store.open>` — gets here with the
		# store already saying what it wants, so the popover's own toggle handler finds nothing
		# to report and stays quiet. Without this, `open` never reached the page by that route,
		# and an action menu opened with the keyboard never heard the one moment its rows were
		# both drawn and in the top layer (COMPONENT_NOTES.md, batch 12).
		if store.open and !isPopoverOpen($popup)
			openPopover($popup, do place!)
			emit('open', yes)
		elif !store.open and isPopoverOpen($popup)
			closePopover($popup)
			emit('open', no)

	def rendered
		# A dashed attribute set in the markup is written out as text, so `null` would reach the
		# page as the word "null" — a name a screen reader reads out and axe fails. An absent
		# name has to be an absent attribute (COMPONENT_NOTES.md, batch 7).
		if store.label
			$popup.setAttribute('aria-label', store.label)
		else
			$popup.removeAttribute('aria-label')
		reconcile!

	def render
		# `.spectrum-Popup` is the position and nothing else, so content that paints its own card can
		# wear it without a specificity argument; `--bare` takes off the border, background and
		# padding the browser gives every popover, which would otherwise draw a second box
		# around that card.
		# The popover itself is a plain element inside the tag, not the tag element. What hides a
		# closed popover is the browser's own `[popover]:not(:popover-open) { display: none }`,
		# and Imba gives every custom tag a `display: block` of its own — an author rule, which
		# beats the browser's. A tag element that *was* the popover therefore stayed drawn in
		# the page with `:popover-open` false: the date picker's calendar sat under its shut
		# field with 31 days on screen (COMPONENT_NOTES.md, batch 12). The host is
		# `display: contents`, so it adds nothing of its own to the layout.
		<self.spectrum-Popover-host>
			# `--bare` whichever way `card` goes: the browser gives every popover a border, a
			# background and padding of its own, and the card — ours or the page's — is always a
			# child of it, so those three would draw a second box around whatever is inside.
			<div$popup.spectrum-Popover-popup.spectrum-Popup.spectrum-Popup--bare.{popupClass} @toggle=handleToggle>
				if store.card
					<div.spectrum-Popover.is-open.spectrum-Popover-card.{store.placementClass} .{store.tipClass}=store.tip>
						<slot>
						# The tip is an SVG, not a box: Spectrum sizes `.spectrum-Popover-tip` and
						# then paints the shape with `fill` and `stroke` on the triangle inside
						# it, which only an SVG path answers to.
						# Beside the anchor the triangle is Spectrum's sideways one, drawn pointing
						# to the end and turned round by Spectrum's own `--end` rule; above or
						# below it, the one pointing down, turned for `--top`.
						if store.tip and store.isBeside
							<svg.spectrum-Popover-tip
								viewBox='0 -0.5 9 16'
								focusable='false'
								aria-hidden='true'
							>
								<path.spectrum-Popover-tip-triangle d='M-1,-1 8,8 -1,17'>
						elif store.tip
							<svg.spectrum-Popover-tip
								viewBox='0 0 12 12'
								focusable='false'
								aria-hidden='true'
							>
								<path.spectrum-Popover-tip-triangle d='M0 0 L6 6 L12 0'>
				else
					<slot>

connectStore(Popover, PopoverStore)
