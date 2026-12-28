# All of the Tooltip's styles: Spectrum's tooltip CSS, copied into Imba by `bun run styles`, and
# the tag's own rules in the file's "Local styles" section. Where it sits and how it comes and
# goes are the shared popup's (lib/popover.styles.imba).
import './tooltip.styles'
import '../../lib/popover.styles'
import { TooltipStore } from './tooltip.store'
import { connectStore } from '../../lib/store-tag'
import { asPopover, closePopover, isPopoverOpen, openPopover, placePopover } from '../../lib/popover'
import { Icon } from '../icon/icon'

export * from './tooltip.store'

let tooltips = 0

# Spectrum tooltip: a short label that names or explains what it is attached to. The trigger is
# its child; its data lives in a TooltipStore (tooltip.store.imba):
#
#   <Tooltip label='Copy'>
#       <ActionButton icon='Copy' label='Copy' hideLabel=yes>
#   <Tooltip label='Saved' variant='positive' placement='end'> …
#   <Tooltip label='Shortcut: ⌘K' anchor=$field> …     # attached to something else
#
# **When it shows.** After the pointer has rested on the trigger for `delay` ms, and at once when
# the trigger gets keyboard focus. It stays while the pointer is over the tooltip itself, so a
# reader can move onto it to read it, and Escape puts it away without moving focus — the three
# things WCAG asks of content that appears on hover or focus (1.4.13). It never takes focus and
# holds nothing to press: anything that can be pressed belongs in a popover, not a tooltip.
#
# The trigger is told about it with `aria-describedby`, on the element that actually takes
# focus inside it (an ActionButton's own <button>), so a screen reader reads the label after
# the trigger's name. A tooltip is a description, not a name: an icon-only button still needs a
# label of its own.
#
# The tag takes no room (`display: contents`); the tooltip is in the browser's top layer, placed
# against the trigger and flipped to the other side when there is no room.
export tag Tooltip
	prop anchor = null
	#id = "spectrum-Tooltip-{++tooltips}"
	#timer = null
	#hideTimer = null

	# What it hangs off: the `anchor` it was given, or its first child.
	get trigger
		const given = anchor
		if given
			return given.nodeType ? given : (given.el or null)
		for child in Array.from(self.children)
			return child unless child == $popup
		null

	# The element inside the trigger that takes focus, which is the one a screen reader is on.
	get focusTarget
		const target = trigger
		return null unless target
		return target if target.matches('button, a[href], input, select, textarea, [tabindex]')
		target.querySelector('button, a[href], input, select, textarea, [tabindex]') or target

	def show
		clearTimeout(#timer)
		clearTimeout(#hideTimer)
		return if store.disabled or !store.label
		store.setOpen(yes)

	def hide
		clearTimeout(#timer)
		clearTimeout(#hideTimer)
		store.setOpen(no)

	def handleEnter
		clearTimeout(#hideTimer)
		return if store.open
		clearTimeout(#timer)
		#timer = setTimeout(&, store.showDelay) do show!

	# A moment's grace on the way out, so the pointer can cross from the trigger onto the tooltip.
	def handleLeave
		clearTimeout(#timer)
		#hideTimer = setTimeout(&, 120) do hide!

	# Focus by keyboard shows it at once; a press with the pointer is not asking a question.
	def handleFocus e
		const target = e.target
		show! if target and target.matches and target.matches(':focus-visible')

	def handleBlur
		hide!

	# Escape puts an open tooltip away and goes no further: a tooltip inside a popover or a
	# dialog (the eyedropper's, in a ColorField's picker) would otherwise shut that as well, and
	# the first Escape should only take away the thing that appeared last. The listener is on the
	# document in the capture phase (`mount`), so it hears the key before the popover does,
	# wherever the focus is.
	def handleKeydown e
		if e.key == 'Escape' and store.open
			e.stopPropagation!
			hide!

	def place
		const target = trigger
		return unless target and $popup
		placePopover(Object.assign({ anchor: target, popup: $popup }, store.placeOptions))
		# lib/popover writes a sideways side by the screen; Spectrum's classes are by the text
		let landed = $popup.dataset.side or ''
		landed = '' unless ['top', 'bottom', 'start', 'end'].includes(landed)
		if (landed == 'start' or landed == 'end') and window.getComputedStyle($popup).direction == 'rtl'
			landed = landed == 'end' ? 'start' : 'end'
		store.setLanded(landed) if landed != store.landed

	def reconcile
		return unless self.isConnected and $popup
		if store.open and !isPopoverOpen($popup)
			openPopover($popup, do place!)
		elif !store.open and isPopoverOpen($popup)
			closePopover($popup)

	def describe
		const target = focusTarget
		return unless target
		const ids = (target.getAttribute('aria-describedby') or '').split(/\s+/).filter(do $1 and $1 != #id)
		# A tooltip that only says the trigger's own name (an icon-only button's label, shown for
		# the eye) adds nothing to hear: a screen reader would say the name twice.
		const name = (target.getAttribute('aria-label') or '').trim!.toLowerCase!
		const repeats = name != '' and name == store.label.trim!.toLowerCase! and !store.shortcut
		ids.push(#id) if store.label and !store.disabled and !repeats
		if ids.length
			target.setAttribute('aria-describedby', ids.join(' '))
		else
			target.removeAttribute('aria-describedby')

	def listen target
		return if #listening == target
		forget!
		return unless target
		#listening = target
		#enter = do handleEnter!
		#leave = do handleLeave!
		#focus = do(e) handleFocus(e)
		#blur = do handleBlur!
		target.addEventListener('pointerenter', #enter)
		target.addEventListener('pointerleave', #leave)
		target.addEventListener('focusin', #focus)
		target.addEventListener('focusout', #blur)

	def forget
		const target = #listening
		return unless target
		target.removeEventListener('pointerenter', #enter)
		target.removeEventListener('pointerleave', #leave)
		target.removeEventListener('focusin', #focus)
		target.removeEventListener('focusout', #blur)
		#listening = null

	def mount
		asPopover($popup)
		#keys = do(e) handleKeydown(e)
		document.addEventListener('keydown', #keys, { capture: yes })
		#reposition = do place! if store.open
		window.addEventListener('resize', #reposition)
		window.addEventListener('scroll', #reposition, { capture: yes, passive: yes })
		reconcile!

	def unmount
		clearTimeout(#timer)
		clearTimeout(#hideTimer)
		forget!
		document.removeEventListener('keydown', #keys, { capture: yes })
		window.removeEventListener('resize', #reposition)
		window.removeEventListener('scroll', #reposition, { capture: yes })

	def rendered
		listen(trigger)
		describe!
		reconcile!

	def render
		<self.spectrum-Tooltip-host>
			<slot>
			# The tooltip itself stays over its own pointer, so the reader can move onto it.
			<div$popup.spectrum-Tooltip-popup.spectrum-Popup.spectrum-Popup--bare
				@pointerenter=(clearTimeout(#hideTimer))
				@pointerleave=handleLeave
			>
				<span.spectrum-Tooltip.is-open.{store.placementClass}.{store.variantClass}.{store.colorClass}
					.spectrum-Tooltip--noTip=!store.tip
					style=store.colorStyle
					id=#id
					role='tooltip'
				>
					if store.icon
						<Icon.spectrum-Tooltip-typeIcon name=store.icon size='S'>
					<span.spectrum-Tooltip-label> store.label
					if store.shortcut
						# the keys, for the eye: a screen reader has them from the trigger's own
						# `aria-keyshortcuts`, and "command S" read after the description says nothing more
						<kbd.spectrum-Tooltip-shortcut aria-hidden='true'> store.shortcut
					if store.tip
						<span.spectrum-Tooltip-tip>

connectStore(Tooltip, TooltipStore)
