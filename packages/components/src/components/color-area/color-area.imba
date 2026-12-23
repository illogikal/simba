# All of the ColorArea's styles: Spectrum's color area CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './color-area.styles'
import '../../lib/validation.styles'
import { ColorAreaStore } from './color-area.store'
import { connectStore } from '../../lib/store-tag'
import { colorSyncBox, syncColor } from '../../lib/color-sync'
import { HelpText } from '../help-text/help-text'
import { paintArea } from '../../lib/paint-area'
import { ColorHandle } from '../color-handle/color-handle'
import { loupeRoom, loupeWouldOverflow } from '../../lib/loupe-room'
import { ColorLoupe } from '../color-loupe/color-loupe'

export * from './color-area.store'

# Spectrum color area: the square that picks two parts of a color at once. Its own data
# lives in a ColorAreaStore (color-area.store.imba).
#
#   <ColorArea hue=210 @change=(do pick($1.detail.color))>
#   <ColorArea mode='hue-lightness'>           # a rainbow: every hue across, light to dark
#   <ColorArea colorSpace='oklch' format='oklch'>
#   <ColorArea disabled>
#
# In the plain square it picks how much color and how light, with the hue coming from a
# slider or a wheel beside it. In the rainbow modes it picks the hue across as well, which is
# a whole picker in one control when the third axis can be left where it is.
#
# The store holds a hue and two fractions rather than a color, because that is what the
# square is drawn from. A plain HSV square is two gradients over a flat hue, as Spectrum draws
# it; OKLCH and the rainbows are painted pixel by pixel (lib/paint-area.ts), so the color
# under the handle is always the color the square shows.
#
# Dragging is Imba's own touch gesture: `@touch.fit` hands the handler a point from 0 to 100
# across the square whether it came from a mouse, a finger or a pen, keeps following the
# pointer after it leaves, and ends when the pointer is let go anywhere. The handle takes the
# same gesture pinned to its middle, so grabbing it moves it from where it is rather than
# jumping it under the cursor.
#
# Keyboard and screen readers come from two real range inputs, one per axis, laid over the
# square and invisible: ARIA has no role for a square — `2d-slider` is not one, and axe fails
# it — while a native range brings the arrows, Home and End, PageUp and PageDown and its own
# reporting. Each says the color it has landed on rather than a bare percentage.
export tag ColorArea
	# What `color` last looked like here, so a page setting it and the reader moving the
	# control can be told apart. See lib/color-sync.
	#colorBox = colorSyncBox!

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

	# `down` is how far down the square the handle is going, 0 to 1. Measured from the point
	# the gesture carries rather than from the store, because the store's own change renders
	# at once — a flag set after it would be read a render late, which looks like a loupe that
	# flips one move behind the pointer.
	def measureLoupe down
		return unless $square
		const box = $square.getBoundingClientRect()
		#loupeFlipped = loupeWouldOverflow(box.top + down * box.height, loupeNeeds)

	# the ring is drawn on the handle rather than on the square, which is what Spectrum does:
	# the handle is the part that moves, so it is the part worth looking at. Only a keyboard
	# focus draws it — after a drag the hidden input still holds the focus, and a handle that
	# stayed big until you clicked elsewhere would look stuck.
	get focused
		!!#focused

	def handleFocus e
		#focused = e.target.matches(':focus-visible')

	def handleBlur
		#focused = no

	# One gesture for the square and for the handle: `@touch.fit` has already turned the
	# pointer into a point from 0 to 100 inside the square by the time this runs.
	def handleTouch e
		return if store.disabled
		#dragging = !e.ended?
		measureLoupe(e.y / 100)
		store.setPosition(e.x / 100, 1 - e.y / 100)
		emit((e.ended? ? 'change' : 'input'), store.detail)

	# One of the two range inputs moved. They count in whole percents, which is also what one
	# press of an arrow key is worth.
	def handleInput e
		return if store.disabled
		# the range input's own `input` bubbles; the one a page listens for is ours, with the
		# color in its detail, so the native one stops here
		e.stopPropagation!
		const fraction = Number(e.target.value) / 100
		if e.target == $across
			store.setPosition(fraction, store.up)
		else
			store.setPosition(store.across, fraction)
		emit('input', store.detail)

	def handleChange e
		return if store.disabled
		e.stopPropagation!
		emit('change', store.detail)

	# OKLCH and the rainbows are painted rather than drawn, and repainted whenever what they
	# hold steady changes. `rendered` runs after every render, so the canvas follows the store.
	def rendered
		# before the painting, so a color the page just set is on the canvas this time round
		Promise.resolve!.then(do imba.commit!) if syncColor(store, #colorBox)
		return unless $canvas
		paintArea($canvas, store.mode, store.colorSpace, store.picked)

	<self.spectrum-ColorArea-host.spectrum-Validated
		.is-valid=store.isValid
		.is-invalid=store.isInvalid
	>
		<div$square.spectrum-ColorArea
			.is-disabled=store.disabled
			.spectrum-ColorArea--painted=store.isPainted
			style=store.sizeStyle
			role='group'
			ariaLabel='Color'
			@touch.fit($square, 0, 100, 0.1)=handleTouch
		>
			<div.spectrum-ColorArea-gradient style=store.gradientStyle>
				if store.isPainted
					<canvas$canvas.spectrum-ColorArea-canvas width=96 height=96 aria-hidden='true'>
			<ColorHandle$handle.spectrum-ColorArea-handle
				color=store.swatch
				disabled=store.disabled
				focused=focused
				style=store.handleStyle
				@touch.pin(0.5, 0.5).fit($square, 0, 100, 0.1)=handleTouch
			>
				<ColorLoupe color=store.swatch open=(dragging and !store.disabled) flipped=loupeFlipped>
			<input$across.spectrum-ColorArea-slider
				type='range'
				ariaInvalid=store.ariaInvalid
				min='0'
				max='100'
				step='1'
				value=String(Math.round(store.across * 100))
				disabled=store.disabled
				ariaLabel=store.axisLabels.x
				ariaValueText=store.accessibleValue
				@focus=handleFocus
				@blur=handleBlur
				@input=handleInput
				@change=handleChange
			>
			<input$up.spectrum-ColorArea-slider
				type='range'
				ariaInvalid=store.ariaInvalid
				min='0'
				max='100'
				step='1'
				value=String(Math.round(store.up * 100))
				disabled=store.disabled
				ariaLabel=store.axisLabels.y
				ariaValueText=store.accessibleValue
				@focus=handleFocus
				@blur=handleBlur
				@input=handleInput
				@change=handleChange
			>
		if store.shownHelp
			<HelpText.spectrum-ColorArea-help
				label=store.shownHelp
				size=store.size
				variant=(store.isInvalid ? 'negative' : 'neutral')
				# nothing inside these draws the alert, so the words carry it
				icon=store.isInvalid
				disabled=store.disabled
			>

connectStore(ColorArea, ColorAreaStore)
