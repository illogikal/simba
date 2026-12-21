import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# How the rings are coloured. The same set the Button has, so "danger" is the same red on both
# and a page can point at a thing in the colour of the thing. `standard` follows the theme;
# `light` and `dark` are fixed, for a surface that does not follow it (a photograph, a coloured
# panel).
export const COACH_INDICATOR_VARIANTS = [
	'standard'
	'accent'
	'primary'
	'secondary'
	'success'
	'danger'
	'warning'
	'info'
	'light'
	'dark'
]

# Everything a CoachIndicator shows. Add a field per attribute; `<CoachIndicator quiet>` sets it.
export const CoachIndicatorStore = types.model('CoachIndicatorStore', {
	variant: types.optional(types.enumeration('CoachIndicatorVariant', COACH_INDICATOR_VARIANTS), 'standard')
	# A single still ring rather than three that pulse.
	quiet: types.optional(types.boolean, no)
	# What the rings are pointing at, for anyone who cannot see them. Left empty the indicator
	# is treated as decoration, which is right when the thing it marks is described elsewhere.
	label: types.optional(types.string, '')
}).views(do(store)
	{
		# Spectrum draws `light` and `dark` itself; the colours beyond those are ours, under a
		# class of our own.
		get variantClass
			return '' if store.variant == 'standard'
			return "spectrum-CoachIndicator--{store.variant}" if store.variant == 'light' or store.variant == 'dark'
			"spectrum-CoachIndicator--{store.variant}"

		# Three rings when it pulses, one when it is quiet.
		get rings
			store.quiet ? [0] : [0, 1, 2]
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A CoachIndicatorStore from loose values (invalid ones are dropped instead of throwing).
export const createCoachIndicatorStore = storeFactory(CoachIndicatorStore)
