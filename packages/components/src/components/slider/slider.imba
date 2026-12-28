# All of the Slider's styles: Spectrum's slider CSS, copied into Imba by `bun run styles`, and
# the tag's own rules in the file's "Local styles" section.
import './slider.styles'
import { SliderStore } from './slider.store'
import { connectStore } from '../../lib/store-tag'

export * from './slider.store'

# Spectrum slider: a number picked by sliding a handle along a track. Its own data lives in a
# SliderStore (slider.store.imba).
#
#   <Slider label='Volume' value=30 @change=(do mixer.volume = $1.detail.value)>
#   <Slider label='Price' range value=20 secondValue=80 min=0 max=200 step=10>
#   <Slider label='Softness' ramp min=0 max=1 step=0.05 showValue=no>
#   <Slider label='Balance' filled fillFrom=0 min=-50 max=50>
#   <Slider label='Heat' filled fillColor='var(--spectrum-red-800)'>
#
# One tag covers all three forms. A range grows a second handle and fills the span between
# them; a ramp draws the track as a wedge, for something with no natural units. The handles of
# a range are not kept in order: either can be dragged past the other, and the fill follows the
# lower and the higher of the two, which is how a page that reads `value` and `secondValue`
# keeps them pointing at the same ends they started at.
#
# Dragging is Imba's own touch gesture: `@touch.fit` hands the handler a point from 0 to 100
# along the track whatever the pointer is, keeps following it after it leaves the track, and
# ends when it is let go anywhere. A press on the track moves whichever handle is nearer, so a
# long track does not have to be walked. Each handle takes the same gesture pinned to its
# middle, so grabbing one moves it from where it is rather than jumping it under the cursor.
#
# The keyboard reaches real range inputs laid over the handles and invisible, which brings the
# arrows, Home and End, PageUp and PageDown — so the tag writes no keydown handler at all.
export tag Slider
	# which handle has the keyboard, so only that one draws the focus ring
	get focusedHandle
		#focusedHandle ?? -1

	def handleFocus handle, e
		#focusedHandle = e.target.matches(':focus-visible') ? handle : -1

	def handleBlur
		#focusedHandle = -1

	def focus
		$first and $first.focus!

	# Which handle a press at this point should move: the nearer one, and the first of the two
	# when the press lands exactly between them.
	def nearestHandle percent
		return 0 unless store.range
		const toFirst = Math.abs(percent - store.valuePercent)
		const toSecond = Math.abs(percent - store.secondPercent)
		toSecond < toFirst ? 1 : 0

	def move handle, percent, ended
		const value = store.valueAt(percent / 100)
		handle == 1 ? store.setSecondValue(value) : store.setValue(value)
		emit((ended ? 'change' : 'input'), detail)

	get detail
		store.range ? { value: store.steppedValue, secondValue: store.steppedSecondValue, low: store.lowValue, high: store.highValue } : { value: store.steppedValue }

	# A press anywhere on the track. `@touch.fit` has already turned the pointer into a point
	# from 0 to 100 along it, so this only has to decide which handle goes there.
	def handleTrack e
		return if store.disabled or #onHandle
		#grabbed = nearestHandle(e.x) unless #grabbed?
		move(#grabbed, e.x, !!e.ended?)
		#grabbed = null if e.ended?

	# A drag that started on a handle: that handle is the one that moves, however far the
	# pointer travels.
	def handleDrag handle, e
		return if store.disabled
		# the press started on a handle, so the track's own gesture leaves it alone
		#onHandle = !e.ended?
		move(handle, e.x, !!e.ended?)

	# A range input's own `input` bubbles and carries the raw number; the one a page listens for
	# is ours, with the stepped value in its detail, so the native one stops here.
	def handleInput handle, e
		return if store.disabled
		e.stopPropagation!
		handle == 1 ? store.setSecondValue(Number(e.target.value)) : store.setValue(Number(e.target.value))
		emit('input', detail)

	def handleChange handle, e
		return if store.disabled
		e.stopPropagation!
		emit('change', detail)

	def rendered
		# the inputs follow the store, which the drag moves without going through them
		$first.value = String(store.steppedValue) if $first
		$second.value = String(store.steppedSecondValue) if $second
		# set or taken off here: a dashed attribute written as null reaches the page as the word
		if $first
			if store.valueText and !store.range
				$first.setAttribute('aria-valuetext', store.valueText)
			else
				$first.removeAttribute('aria-valuetext')

	def render
		<self.spectrum-Slider.{store.sizeClass}
			.spectrum-Slider--range=store.range
			.spectrum-Slider--ramp=store.ramp
			.spectrum-Slider--filled=store.fillsFromStart
			.spectrum-Slider--tick=(store.ticks > 0)
			.spectrum-Slider--sideLabel=store.sideLabel
			.is-disabled=store.disabled
		>
			if store.showsLabelRow
				# The number is drawn for the eye only: the handle's own input already says it,
				# and a `textbox` with no name of its own is a fault to a checker (axe:
				# aria-input-field-name). The dimmed color of a disabled slider is Spectrum's
				# and is below the contrast floor on purpose, so the row says it belongs to
				# something switched off and a checker skips it rather than reporting the design.
				<div.spectrum-Slider-labelContainer
					ariaHidden='true'
					ariaDisabled=(store.disabled ? 'true' : null)
				>
					<span.spectrum-Slider-label> (store.hideLabel ? '' : store.label)
					if store.showValue
						<div.spectrum-Slider-value> store.valueLabel
			# The fill color is Spectrum's own hook, set on the controls so every piece of track
			# drawn filled reads it; the slider's own `style` is the page's to set.
			<div$controls.spectrum-Slider-controls style=store.fillColorStyle @touch.fit($controls, 0, 100, 0.01)=handleTrack>
				if store.ramp
					<div.spectrum-Slider-ramp>
						<svg viewBox='0 0 240 16' preserveAspectRatio='none' focusable='false' aria-hidden='true'>
							<path d='M240,4v8c0,2.3-1.9,4.1-4.2,4L1,9C0.4,9,0,8.5,0,8c0-0.5,0.4-1,1-1l234.8-7C238.1-0.1,240,1.7,240,4z'>
				else
					# The track is drawn in pieces so each can be colored on its own: before the
					# handle, between two handles, and after. Spectrum's CSS picks them out by
					# their order, which is why they are written as separate elements rather
					# than one track with a fill over it.
					<div.spectrum-Slider-track style="inline-size: {store.lowPercent}%">
					if store.range
						<div.spectrum-Slider-track style="inset-inline-start: {store.lowPercent}%; inline-size: {store.highPercent - store.lowPercent}%">
					elif store.fillsFromMiddle
						# a slider that fills from somewhere other than its start, like a
						# balance control filling either side of the middle
						<div.spectrum-Slider-fill
							.spectrum-Slider-fill--right=store.fillsBackwards
							style=store.fillStyle
						>
					# The last piece needs to be told where it starts. Spectrum pins it to the far
					# end with `inset-inline-end`, but the range rules set `inset-inline: auto` on
					# every track after the first, which leaves this one with nothing to go on and
					# it lands back at the start of the row on top of the first piece.
					#
					# `--end` is on it because the rounding rule for the outer end is written as
					# `:last-of-type`, which picks the last element of that *tag* among the
					# siblings — and the handles are `div`s too, so it never reaches this.
					<div.spectrum-Slider-track.spectrum-Slider-track--end
						style=(store.range ? "inset-inline-start: {store.highPercent}%; inset-inline-end: var(--mod-slider-track-margin-offset, var(--spectrum-slider-track-margin-offset))" : "inline-size: {100 - store.highPercent}%")
					>
				if store.ticks > 0
					<div.spectrum-Slider-ticks>
						for tick, index in store.tickItems
							<div.spectrum-Slider-tick style="inset-inline-start: {tick.percent}%">
								if store.hasTickLabels
									<div.spectrum-Slider-tickLabel> tick.label
				<div.spectrum-Slider-handle
					.is-focused=(focusedHandle == 0)
					style="inset-inline-start: {store.valuePercent}%"
					@touch.fit($controls, 0, 100, 0.01)=handleDrag(0, e)
				>
					<input$first.spectrum-Slider-input
						type='range'
						name=(store.name or '')
						min=store.min
						max=store.max
						step=(store.step > 0 ? store.step : 'any')
						disabled=store.disabled
						ariaLabel=store.label
						@focus=handleFocus(0, e)
						@blur=handleBlur
						@input=handleInput(0, e)
						@change=handleChange(0, e)
					>
				if store.range
					<div.spectrum-Slider-handle
						.is-focused=(focusedHandle == 1)
						style="inset-inline-start: {store.secondPercent}%"
						@touch.fit($controls, 0, 100, 0.01)=handleDrag(1, e)
					>
						<input$second.spectrum-Slider-input
							type='range'
							name=(store.name or '')
							min=store.min
							max=store.max
							step=(store.step > 0 ? store.step : 'any')
							disabled=store.disabled
							ariaLabel=store.label
							@focus=handleFocus(1, e)
							@blur=handleBlur
							@input=handleInput(1, e)
							@change=handleChange(1, e)
						>

connectStore(Slider, SliderStore)
