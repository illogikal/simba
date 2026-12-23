import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const METER_SIZES = ['S', 'L']

# What the number means, which is the only thing the color says: a meter is read at a glance,
# so 'positive' is "there is plenty", 'notice' is "it is getting tight" and 'negative' is
# "it has run out". 'informative' is the plain blue one, for a number with no verdict on it.
export const METER_VARIANTS = ['informative', 'positive', 'notice', 'negative']

# Everything a Meter shows. Add a field per attribute; `<Meter value=80>` sets it.
export const MeterStore = types.model('MeterStore', {
	# where the bar is filled to, between `min` and `max`
	value: types.optional(types.number, 0)
	min: types.optional(types.number, 0)
	max: types.optional(types.number, 100)
	# what is being measured. A meter without one is a bar nobody can read.
	label: types.optional(types.string, '')
	variant: types.optional(types.enumeration('MeterVariant', METER_VARIANTS), 'informative')
	size: types.optional(types.enumeration('MeterSize', METER_SIZES), 'L')
	# draws how far along it is at the end of the label line
	showValue: types.optional(types.boolean, yes)
	# the words for the value, when a percentage is not what the number means: '12 GB of 20 GB'
	valueLabel: types.optional(types.string, '')
	# the label beside the bar rather than above it
	sideLabel: types.optional(types.boolean, no)

	# Fill the width it is given rather than Spectrum's fixed one. With the label beside it, the
	# bar takes whatever the words leave.
	fullWidth: types.optional(types.boolean, no)
	# white whatever the theme says, for a meter on a picture or a colored panel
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

		# the span the value is measured against, never zero: a meter from 5 to 5 is full
		get range
			const span = store.max - store.min
			span > 0 ? span : 1

		# `value` outside min..max is pulled back between them rather than drawing a bar past
		# the end of its track
		get boundedValue
			Math.min(Math.max(store.value, store.min), store.max)

		get percent
			Math.round(((store.boundedValue - store.min) / store.range) * 100)

		get fillWidth
			"{store.percent}%"

		get shownValue
			store.valueLabel or "{store.percent}%"

		get sizeClass
			"spectrum-ProgressBar--size{store.size}"

		get meterSizeClass
			"spectrum-Meter--size{store.size}"

		get variantClass
			store.variant == 'informative' ? '' : "is-{store.variant}"
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A MeterStore from loose values (invalid ones are dropped instead of throwing).
export const createMeterStore = storeFactory(MeterStore)
