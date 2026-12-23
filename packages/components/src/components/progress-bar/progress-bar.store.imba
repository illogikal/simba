import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

export const PROGRESS_BAR_SIZES = ['S', 'M', 'L', 'XL']

# Everything a ProgressBar shows. Indeterminate unless `value` is set: a job whose length is
# not known yet gets the sliding bar, one that knows gets the filled one.
export const ProgressBarStore = types.model('ProgressBarStore', {
	# how far along the job is, between `min` and `max`. Null is "no idea yet".
	value: types.maybeNull(types.number)
	min: types.optional(types.number, 0)
	max: types.optional(types.number, 100)
	# what the job is. A bar without one is a bar nobody can read.
	label: types.optional(types.string, do strings.loading)
	size: types.optional(types.enumeration('ProgressBarSize', PROGRESS_BAR_SIZES), 'M')
	# the sliding bar, for a job whose length is not known even though a value was given
	indeterminate: types.optional(types.boolean, no)
	# draws how far along it is at the end of the label line
	showValue: types.optional(types.boolean, yes)
	# the words for the value, when a percentage is not what the number means: '3 of 8 files'
	valueLabel: types.optional(types.string, '')
	# the label beside the bar rather than above it
	sideLabel: types.optional(types.boolean, no)
	# white whatever the theme says, for a bar on a picture or a colored panel
	staticWhite: types.optional(types.boolean, no)
	# A color of the page's own, in place of the variant's. It is written inline as the very
	# mod hook the variant already reads, so it outranks the stylesheet without a class of its own.
	ownColor: types.optional(types.string, '')
}).views(do(store)
	{
		get ownColorStyle
			return '' unless store.ownColor
			const hook = store.staticWhite ? 'fill-color-white' : 'fill-color'
			"--mod-progressbar-{hook}: {store.ownColor}"

		get isIndeterminate
			store.indeterminate or store.value == null

		# the span the value is measured against, never zero: a bar from 5 to 5 is done
		get range
			const span = store.max - store.min
			span > 0 ? span : 1

		# `value` outside min..max is pulled back between them rather than drawing a bar past
		# the end of its track
		get boundedValue
			Math.min(Math.max(store.value or 0, store.min), store.max)

		get percent
			Math.round(((store.boundedValue - store.min) / store.range) * 100)

		get fillWidth
			"{store.percent}%"

		get shownValue
			store.valueLabel or "{store.percent}%"

		get sizeClass
			"spectrum-ProgressBar--size{store.size}"

		# An indeterminate bar has no value to read out, and a reader is told that by the
		# attribute being absent rather than by a number standing in for one.
		get ariaValueNow
			store.isIndeterminate ? null : String(store.boundedValue) # type: string | null

		get ariaValueText
			return null unless store.showValue and !store.isIndeterminate
			store.shownValue
		# type: string | null
	}
).actions(do(store)
	{
		...storeActions(store)
		setValue: do(value) store.set('value', value) # type: (value: number | null) => boolean
	}
)

# A ProgressBarStore from loose values (invalid ones are dropped instead of throwing).
export const createProgressBarStore = storeFactory(ProgressBarStore)
