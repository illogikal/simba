# All of the ColorWheel's styles: Spectrum's color wheel CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './color-wheel.styles'
import '../../lib/validation.styles'
import { ColorWheelStore } from './color-wheel.store'
import { connectStore } from '../../lib/store-tag'
import { colorSyncBox, syncColor } from '../../lib/color-sync'
import { HelpText } from '../help-text/help-text'
import { ColorHandle } from '../color-handle/color-handle'
import { loupeRoom, loupeWouldOverflow } from '../../lib/loupe-room'
import { ColorLoupe } from '../color-loupe/color-loupe'

export * from './color-wheel.store'

# Spectrum color wheel: the ring that picks a hue, with room in the middle for a color area
# to pick the rest. Its own data lives in a ColorWheelStore (color-wheel.store.imba).
#
#   <ColorWheel hue=210 @change=(do setHue($1.detail.hue))>
#   <ColorWheel store=wheel size='240px' thickness='32px'>
#       <ColorArea store=area>
#   <ColorWheel colorSpace='oklch'>
#
# The ring is a conic gradient starting at three o'clock, with the middle cut out, and the
# handle is turned to the hue's own angle and pushed out to the middle of the track — by
# Spectrum's own reach, so any size of wheel lands it on the ring.
#
# Dragging is Imba's own touch gesture, with the point it hands over pulled back onto the ring:
# press or drag anywhere — the hole, past the edge, the corners of the box — and the handle
# stays on the track at the matching angle, which is how a color wheel is expected to behave.
# A press that *starts* inside the hole is left alone, since that is where a color area goes,
# and children are laid there. The handle takes the same gesture, so grabbing it works too.
#
# A color area nested in the hole is given the ring's hue as it turns, so the two together are
# a whole picker with nothing to wire up.
#
# The keyboard reaches a real range input laid over the wheel and invisible, which brings the
# arrows, Home and End and its own reporting. The ring itself carries no role: a slider that
# holds a color area would hold that area's own sliders inside it, which axe fails as
# `nested-interactive`.
export tag ColorWheel
	# What `color` last looked like here, so a page setting it and the reader moving the
	# control can be told apart. See lib/color-sync.
	#colorBox = colorSyncBox!

	def rendered
		# committing from inside a render does nothing, so it waits for the render to be over
		Promise.resolve!.then(do imba.commit!) if syncColor(store, #colorBox)

	get dragging
		!!#dragging

	# A loupe above a handle near the top of the window would be drawn off the edge, showing
	# none of the color it is there for, so it is turned over instead. Measured from the
	# pointer on every step of the drag, since the page can be scrolled under it — and since
	# the handle has not moved to the new point yet when the question is asked.
	get loupeFlipped
		!!#loupeFlipped

	get trackWidth
		return 24 unless $wheel
		parseFloat(globalThis.getComputedStyle($wheel).getPropertyValue('--spectrum-colorwheel-track-width')) or 24

	# How much room the loupe wants above the handle: its own height, which is about five
	# handles' worth.
	get loupeNeeds
		loupeRoom($handle)

	# The handle rides the middle of the ring at the angle it is going to, which is where the
	# loupe will hang from. Measured from that angle rather than from the store, which renders
	# as it changes and would leave the flag a render behind.
	def measureLoupe degrees
		return unless $wheel
		const box = $wheel.getBoundingClientRect()
		const reach = box.width / 2 - trackWidth / 2
		const handleTop = box.top + box.height / 2 + Math.sin(degrees * Math.PI / 180) * reach
		#loupeFlipped = loupeWouldOverflow(handleTop, loupeNeeds)

	# Only a keyboard focus draws the ring on the handle (see the slider).
	get focused
		!!#focused

	def handleFocus e
		#focused = e.target.matches(':focus-visible')

	def handleBlur
		#focused = no

	# The angle from the centre to the point the gesture gives, which is 0 to 100 across and
	# down the wheel's own box. Three o'clock is zero, where the ring's gradient starts.
	def angleAt x, y
		const degrees = Math.atan2(y - 50, x - 50) * 180 / Math.PI
		degrees < 0 ? degrees + 360 : degrees

	def handleTouch e
		return if store.disabled
		# A press that lands on something nested in the hole belongs to that — a color area,
		# usually, whose own square pokes its corners past the hole. A press on the empty hole
		# itself is the ring's, and is pulled out onto it. (`originalTarget` is where the press
		# actually landed; `target` is the wheel, which the gesture is on.)
		const landed = e.originalTarget
		return if $inner and landed and landed != $inner and $inner.contains(landed)
		#dragging = !e.ended?
		const degrees = angleAt(e.x, e.y)
		measureLoupe(degrees)
		store.setHue(degrees)
		emit((e.ended? ? 'change' : 'input'), store.detail)
		# a color area in the hole is drawn in the hue the ring is on
		for area in nestedAreas!
			area.store.setHue(store.hue)

	# Imba gives a tag's custom element a name of its own making, so a color area in the hole
	# is found by its class rather than by `color-area`.
	def nestedAreas
		return [] unless $inner
		Array.from($inner.querySelectorAll('.spectrum-ColorArea-host')).filter(do $1.store and $1.store.setHue)

	def handleInput e
		return if store.disabled
		# the range input's own `input` bubbles; the one a page listens for is ours, with the
		# color in its detail, so the native one stops here
		e.stopPropagation!
		store.setHue(Number(e.target.value))
		emit('input', store.detail)
		for area in nestedAreas!
			area.store.setHue(store.hue)

	def handleChange e
		return if store.disabled
		e.stopPropagation!
		emit('change', store.detail)

	def mount
		# the square in the hole starts on the ring's hue, not on its own default
		for area in nestedAreas!
			area.store.setHue(store.hue)

	<self.spectrum-ColorWheel-host.spectrum-Validated
		.is-valid=store.isValid
		.is-invalid=store.isInvalid
	>
		<div$wheel.spectrum-ColorWheel
			.is-disabled=store.disabled
			.is-dragged=dragging
			.is-focused=focused
			style=store.sizeStyle
			@touch.fit($wheel, 0, 100, 0.1)=handleTouch
		>
			<div.spectrum-ColorWheel-wheel.spectrum-ColorWheel-ring style=store.wheelStyle>
			<div.spectrum-ColorWheel-border>
			<ColorHandle$handle.spectrum-ColorWheel-handle
				color=store.swatch
				disabled=store.disabled
				focused=focused
				style=store.handleStyle
				@touch.fit($wheel, 0, 100, 0.1)=handleTouch
			>
				<ColorLoupe color=store.swatch open=(dragging and !store.disabled) flipped=loupeFlipped>
			<input$input.spectrum-ColorWheel-slider
				type='range'
				ariaInvalid=store.ariaInvalid
				min='0'
				max='360'
				step='1'
				value=String(Math.round(store.hue))
				disabled=store.disabled
				ariaLabel='Hue'
				ariaValueText=store.accessibleValue
				@focus=handleFocus
				@blur=handleBlur
				@input=handleInput
				@change=handleChange
			>
			<div$inner.spectrum-ColorWheel-inner> <slot>
		if store.shownHelp
			<HelpText.spectrum-ColorWheel-help
				label=store.shownHelp
				size=store.size
				variant=(store.isInvalid ? 'negative' : 'neutral')
				# nothing inside these draws the alert, so the words carry it
				icon=store.isInvalid
				disabled=store.disabled
			>

connectStore(ColorWheel, ColorWheelStore)
