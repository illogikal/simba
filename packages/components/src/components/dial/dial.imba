# All of the Dial's styles: Spectrum's dial CSS, copied into Imba by `bun run styles`, and
# the tag's own rules in the file's "Local styles" section.
import './dial.styles'
import '../../lib/validation.styles'
import { DIAL_START, DIAL_SWEEP, DialStore } from './dial.store'
import { connectStore } from '../../lib/store-tag'
import { HelpText } from '../help-text/help-text'

export * from './dial.store'

# Spectrum dial: a knob that turns through three quarters of a circle, for a value a page
# wants in little room — a volume, a mix, a speed. Its data lives in a DialStore
# (dial.store.imba):
#
#   <Dial label='Volume' value=40 @input=(do setVolume($1.detail.value))>
#   <Dial store=mix min=-50 max=50 step=5 showValue>
#   <Dial size='S' label='Gain' disabled>
#
# The drag is Imba's own touch gesture, taken from the dial's own box: the angle from the
# middle to the pointer is what sets the value, so a press anywhere on the knob turns it to
# that angle and the pointer can then wander outside without losing it. The quarter at the
# bottom is the gap between the two ends; a pointer there sticks to whichever end is nearer,
# instead of jumping the dial from one end to the other.
#
# The keyboard reaches a real range input inside the handle, as Spectrum's own markup has it:
# that brings the arrows, Home, End and the reporting with it. The input takes no pointer
# events, so Spectrum's `:focus-within` ring on the handle is the keyboard's alone. `input` fires as the dial
# turns and `change` when it is let go, each with the value, its fraction and the two ends.
export tag Dial
	# With a unit, the input says it too ("80%"); set or taken off here, because a dashed
	# attribute written as null reaches the page as the word.
	def rendered
		return unless $input
		if store.unit
			$input.setAttribute('aria-valuetext', store.valueText)
		else
			$input.removeAttribute('aria-valuetext')

	get dragging
		!!#dragging

	# The pointer's angle from the middle of the knob, measured the way the handle's own
	# marker is turned: 0 is the dial's lowest value, 270 its highest.
	def sweepAt x, y
		return null unless $controls
		const box = $controls.getBoundingClientRect!
		const middle = { x: box.left + box.width / 2, y: box.top + box.height / 2 }
		const screen = Math.atan2(y - middle.y, x - middle.x) * 180 / Math.PI
		# the marker points along the handle's turn, which starts a quarter turn before the
		# rotation does: a handle at -45° has its marker pointing down and to the left
		const turned = (screen - 180 - DIAL_START + 720) % 360
		return turned if turned <= DIAL_SWEEP
		# in the gap at the bottom: hold the end it is nearer to
		turned < (DIAL_SWEEP + 360) / 2 ? DIAL_SWEEP : 0

	def handleTouch e
		return if store.disabled
		#dragging = !e.ended?
		const sweep = sweepAt(e.x, e.y)
		store.setFraction(sweep / DIAL_SWEEP) unless sweep == null
		emit((e.ended? ? 'change' : 'input'), store.detail)

	def handleInput e
		return if store.disabled
		# the range input's own `input` bubbles; the one a page listens for is ours, with the
		# value in its detail, so the native one stops here
		e.stopPropagation!
		store.setValue(Number(e.target.value))
		emit('input', store.detail)

	def handleChange e
		return if store.disabled
		e.stopPropagation!
		emit('change', store.detail)

	<self.spectrum-Dial-host>
		<div.spectrum-Dial.spectrum-Validated
			.spectrum-Dial--small=(store.size == 'S')
			.is-disabled=store.disabled
			.is-dragged=dragging
			.is-valid=store.isValid
			.is-invalid=store.isInvalid
		>
			if store.label and !store.hideLabel
				<div.spectrum-Dial-labelContainer>
					<label$label.spectrum-Dial-label> store.label
			<div$controls.spectrum-Dial-controls
				@touch.if(!store.disabled)=handleTouch
			>
				<div$handle.spectrum-Dial-handle
					.is-dragged=dragging
					style=store.handleStyle
				>
					<input$input.spectrum-Dial-input
						type='range'
						ariaInvalid=store.ariaInvalid
						min=String(store.low)
						max=String(store.high)
						step=store.stepAttribute
						value=String(store.picked)
						disabled=store.disabled
						ariaLabel=store.accessibleLabel
						@input=handleInput
						@change=handleChange
					>
			# The number sits under the dial rather than beside the label: it belongs to the
			# knob, and a knob is a round thing with its reading below it. It is `aria-hidden`
			# because the range input already says the value.
			if store.showValue
				<div.spectrum-Dial-value ariaHidden='true'> store.valueText
		if store.shownHelp
			<HelpText.spectrum-Dial-help
				label=store.shownHelp
				size=store.size
				variant=(store.isInvalid ? 'negative' : 'neutral')
				# nothing inside these draws the alert, so the words carry it
				icon=store.isInvalid
				disabled=store.disabled
			>

connectStore(Dial, DialStore)
