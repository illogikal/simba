# All of the ColorSlider's styles: Spectrum's color slider CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './color-slider.styles'
import '../../lib/validation.styles'
import { ColorSliderStore } from './color-slider.store'
import { connectStore } from '../../lib/store-tag'
import { colorSyncBox, syncColor } from '../../lib/color-sync'
import { HelpText } from '../help-text/help-text'
import { ColorHandle } from '../color-handle/color-handle'
import { loupeRoom, loupeWouldOverflow } from '../../lib/loupe-room'
import { ColorLoupe } from '../color-loupe/color-loupe'

export * from './color-slider.store'

# Spectrum color slider: one part of a color along a track — the hue a color area is drawn
# in, how much color, how light, or how opaque. Its own data lives in a ColorSliderStore
# (color-slider.store.imba).
#
#   <ColorSlider channel='hue' @change=(do setHue($1.detail.hue))>
#   <ColorSlider channel='alpha' hue=210 vertical>
#   <ColorSlider colorSpace='oklch' channel='y' format='oklch'>
#
# The track is drawn from the color it is given, so a chroma slider shows what each of its own
# ends would look like rather than a generic ramp, and an alpha slider sits over a chequerboard,
# which is what shows through where the color is clear.
#
# Dragging is Imba's own touch gesture: `@touch.fit` hands the handler a point from 0 to 100
# along the track whether it came from a mouse, a finger or a pen, keeps following the pointer
# after it leaves, and ends when the pointer is let go anywhere. The handle takes the same
# gesture pinned to its middle, so grabbing it moves it from where it is rather than jumping it
# under the cursor.
#
# The keyboard reaches a real range input laid over the track and invisible, which brings the
# arrows, Home and End, PageUp and PageDown and its own reporting — so the tag writes no
# keydown handler at all. It says its value in words: "210 degrees, blue".
export tag ColorSlider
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

	# How much room the loupe wants above the handle: its own height, which is about five
	# handles' worth.
	get loupeNeeds
		loupeRoom($handle)

	# `down` is how far down the track the handle is going, 0 to 1 — half way for a row, since
	# a row's handle only moves across. Measured from the gesture's own point rather than from
	# the store, which renders as it changes and would leave the flag a render behind.
	def measureLoupe down
		return unless $track
		const box = $track.getBoundingClientRect()
		#loupeFlipped = loupeWouldOverflow(box.top + down * box.height, loupeNeeds)

	# Only a keyboard focus draws the ring: after a drag the hidden input still holds the
	# focus, and a handle that stayed big until you clicked elsewhere would look stuck.
	get focused
		!!#focused

	def handleFocus e
		#focused = e.target.matches(':focus-visible')

	def handleBlur
		#focused = no

	# One gesture for the track and for the handle: `@touch.fit` has already turned the pointer
	# into a point from 0 to 100 along the track by the time this runs.
	def handleTouch e
		return if store.disabled
		#dragging = !e.ended?
		measureLoupe(store.vertical ? e.y / 100 : 0.5)
		store.setFraction(store.vertical ? 1 - e.y / 100 : e.x / 100)
		emit((e.ended? ? 'change' : 'input'), store.detail)

	def handleInput e
		return if store.disabled
		# the range input's own `input` bubbles; the one a page listens for is ours, with the
		# color in its detail, so the native one stops here
		e.stopPropagation!
		store.setFraction(Number(e.target.value) / 100)
		emit('input', store.detail)

	def handleChange e
		return if store.disabled
		e.stopPropagation!
		emit('change', store.detail)

	<self.spectrum-ColorSlider-host.spectrum-Validated
		.is-valid=store.isValid
		.is-invalid=store.isInvalid
		.is-full-width=store.fullWidth
	>
		<div$track.spectrum-ColorSlider
			.spectrum-ColorSlider--vertical=store.vertical
			.is-disabled=store.disabled
			.is-focused=focused
			style=store.trackStyle
			@touch.fit($track, 0, 100, 0.1)=handleTouch
		>
			<div.spectrum-ColorSlider-checkerboard>
				<div.spectrum-ColorSlider-gradient style=store.gradientStyle>
			<ColorHandle$handle.spectrum-ColorSlider-handle
				color=store.swatch
				disabled=store.disabled
				focused=focused
				style=store.handleStyle
				@touch.pin(0.5, 0.5).fit($track, 0, 100, 0.1)=handleTouch
			>
				<ColorLoupe color=store.swatch open=(dragging and !store.disabled) flipped=loupeFlipped>
			<input$input.spectrum-ColorSlider-slider
				type='range'
				ariaInvalid=store.ariaInvalid
				min='0'
				max='100'
				step='1'
				value=String(Math.round(store.fraction * 100))
				disabled=store.disabled
				ariaLabel=store.accessibleLabel
				ariaValueText=store.accessibleValue
				ariaOrientation=(store.vertical ? 'vertical' : 'horizontal')
				@focus=handleFocus
				@blur=handleBlur
				@input=handleInput
				@change=handleChange
			>
		if store.shownHelp
			<HelpText.spectrum-ColorSlider-help
				label=store.shownHelp
				variant=(store.isInvalid ? 'negative' : 'neutral')
				# nothing inside these draws the alert, so the words carry it
				icon=store.isInvalid
				disabled=store.disabled
			>

connectStore(ColorSlider, ColorSliderStore)
