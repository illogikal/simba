import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const SLIDER_SIZES = ['S', 'M', 'L', 'XL']

# Rounds to the nearest step from `min` and takes the float noise off, so a slider counting in
# tenths reads 0.3 rather than 0.30000000000000004.
const toStep = do(value, min, max, step)
	return Math.min(Math.max(value, min), max) unless step > 0
	const steps = Math.round((value - min) / step)
	const places = String(step).includes('.') ? String(step).split('.')[1].length : 0
	const landed = Number((min + steps * step).toFixed(Math.min(places + 2, 12)))
	Math.min(Math.max(landed, min), max)

# How far along the track a value sits, as a percentage.
const percentOf = do(value, min, max)
	return 0 if max == min
	Math.min(Math.max((value - min) / (max - min) * 100, 0), 100)

# Everything a Slider shows. One store covers all three forms — a single value, a range with two
# handles, and the wedge-shaped ramp — because they are the same control with the same numbers.
export const SliderStore = types.model('SliderStore', {
	value: types.optional(types.number, 50)
	# the far end of a range. Ignored unless `range` is on.
	secondValue: types.optional(types.number, 75)
	min: types.optional(types.number, 0)
	max: types.optional(types.number, 100)
	step: types.optional(types.number, 1)
	# two handles and a filled span between them
	range: types.optional(types.boolean, no)
	# the track swells from nothing to its full thickness: for something with no natural
	# units, like a brush's softness
	ramp: types.optional(types.boolean, no)
	# the track is filled from one end to the handle
	filled: types.optional(types.boolean, no)
	# where the fill starts from, for a slider that runs either side of a middle, like a
	# balance control. Only read while `filled` is on and `range` is off.
	fillFrom: types.optional(types.number, 0)
	# The color of the filled part of the track — the fill, or the span between a range's two
	# handles — as any CSS color. Empty is Spectrum's own. A ramp has no fill to color.
	fillColor: types.optional(types.string, '')
	label: types.optional(types.string, '')
	# The label is the handle's name for a screen reader but isn't drawn: a scrubber in a player,
	# where the controls round it already say what it is.
	hideLabel: types.optional(types.boolean, no)
	# What the value says, in words, in place of the number: shown at the end of the label row
	# and read out by a screen reader (`aria-valuetext`) — "1:12 of 3:40" rather than "33".
	# Empty is the number itself. Not for a range, whose two handles say a number each.
	valueText: types.optional(types.string, '')
	# the number itself, at the end of the label row
	showValue: types.optional(types.boolean, yes)
	# the label beside the track rather than above it
	sideLabel: types.optional(types.boolean, no)
	# how many marks along the track, evenly spaced. 0 is none.
	ticks: types.optional(types.number, 0)
	# words under the marks: one per line or separated by commas. Given fewer than there are
	# marks, the rest go unlabelled.
	tickLabels: types.optional(types.string, '')
	size: types.optional(types.enumeration('SliderSize', SLIDER_SIZES), 'M')
	disabled: types.optional(types.boolean, no)
	# what a form would send the number, or the two numbers, under
	name: types.optional(types.string, '')
}).views(do(store)
	{
		get sizeClass
			"spectrum-Slider--size{store.size}"

		# the value pulled onto a step and inside its bounds
		get steppedValue
			toStep(store.value, store.min, store.max, store.step)

		get steppedSecondValue
			toStep(store.secondValue, store.min, store.max, store.step)

		# A range's handles keep their own numbers — the page reads `value` and `secondValue` —
		# but the fill is drawn between the lower and the higher of the two, whichever handle
		# was dragged past the other.
		get lowValue
			store.range ? Math.min(store.steppedValue, store.steppedSecondValue) : store.steppedValue

		get highValue
			store.range ? Math.max(store.steppedValue, store.steppedSecondValue) : store.steppedValue

		get valuePercent
			percentOf(store.steppedValue, store.min, store.max)

		get secondPercent
			percentOf(store.steppedSecondValue, store.min, store.max)

		get lowPercent
			percentOf(store.lowValue, store.min, store.max)

		get highPercent
			percentOf(store.highValue, store.min, store.max)

		# what the label row shows at its end
		get valueLabel
			return "{store.lowValue} – {store.highValue}" if store.range
			store.valueText or String(store.steppedValue)

		# whether the label row is drawn at all
		get showsLabelRow
			(store.label and !store.hideLabel) or store.showValue

		# The marks, each with where it sits and the words under it. A mark with no words still
		# gets its place, so the spacing holds.
		get tickItems # type: { percent: number, label: string }[]
			return [] unless store.ticks > 0
			# Empty entries are kept: "Low, , , , High" labels the two ends and leaves the
			# marks between them bare.
			const words = store.tickLabels.length > 0 ? store.tickLabels.split(/[\n,]/).map(do $1.trim!) : []
			const last = store.ticks - 1
			Array.from({ length: store.ticks }, do(_, index)
				{
					percent: last > 0 ? index / last * 100 : 0
					label: words[index] or ''
				}
			)

		get hasTickLabels
			store.tickItems.some(do $1.label.length > 0)

		# the span of track drawn as filled, as inline styles
		# the fill's own color, as Spectrum's hook, for the controls the track pieces are in
		get fillColorStyle
			store.fillColor ? "--mod-slider-track-fill-color: {store.fillColor}" : ''

		get fillStyle
			if store.range
				"inset-inline-start: {store.lowPercent}%; inline-size: {store.highPercent - store.lowPercent}%"
			else
				const from = percentOf(toStep(store.fillFrom, store.min, store.max, store.step), store.min, store.max)
				const start = Math.min(from, store.valuePercent)
				const end = Math.max(from, store.valuePercent)
				"inset-inline-start: {start}%; inline-size: {end - start}%"

		# where the fill starts from, as a percentage — only meaningful off `range`
		get fillFromPercent
			percentOf(toStep(store.fillFrom, store.min, store.max, store.step), store.min, store.max)

		# the handle is below the point the fill starts from, so the fill runs backwards from it
		get fillsBackwards
			!store.range and store.valuePercent < store.fillFromPercent

		# Spectrum's `--filled` colors the track from its start, which is right for a slider
		# that fills from its low end and wrong for one that fills from a middle: that one
		# draws its own span instead.
		get fillsFromStart
			store.filled and !store.range and store.fillFrom <= store.min

		get fillsFromMiddle
			store.filled and !store.range and store.fillFrom > store.min

		get showsFill
			store.filled or store.range

		# how far one arrow key moves a handle
		get keyStep
			store.step > 0 ? store.step : 1
	}
).actions(do(store)
	{
		...storeActions(store)
		# Sets the first handle, pulled onto a step and inside its bounds.
		setValue: do(value)
			const next = Number(value)
			return if Number.isNaN(next)
			store.set('value', toStep(next, store.min, store.max, store.step))
		# type: (value: number) => unknown
		# Sets the second handle. Does nothing unless this is a range.
		setSecondValue: do(value)
			return unless store.range
			const next = Number(value)
			return if Number.isNaN(next)
			store.set('secondValue', toStep(next, store.min, store.max, store.step))
		# type: (value: number) => unknown
		# Moves a handle by `by` steps: handle 0 is the first, 1 the second.
		nudge: do(handle, by)
			const move = by * store.keyStep
			handle == 1 ? store.setSecondValue(store.steppedSecondValue + move) : store.setValue(store.steppedValue + move)
		# type: (handle: number, by: number) => unknown
		# The value at a fraction of the way along the track, on a step: what a press or a drag
		# at that point means.
		valueAt: do(fraction)
			toStep(store.min + (store.max - store.min) * Math.min(Math.max(fraction, 0), 1), store.min, store.max, store.step)
		# type: (fraction: number) => number
	}
)

# A SliderStore from loose values (invalid ones are dropped instead of throwing).
export const createSliderStore = storeFactory(SliderStore)
