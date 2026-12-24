import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

export const PROGRESS_CIRCLE_SIZES = ['S', 'M', 'L']
# default: Spectrum's blue on grey; current: the surrounding text color (on images, colored
# backgrounds, inside buttons), like an icon
export const PROGRESS_CIRCLE_COLORS = ['default', 'current']
const SIZE_CLASSES = { S: 'small', M: 'medium', L: 'large' }

# Everything a ProgressCircle shows. Indeterminate unless `value` (0–100) is set.
export const ProgressCircleStore = types.model('ProgressCircleStore', {
	size: types.optional(types.enumeration('ProgressCircleSize', PROGRESS_CIRCLE_SIZES), 'M')
	value: types.maybeNull(types.number)
	indeterminate: types.optional(types.boolean, no)
	color: types.optional(types.enumeration('ProgressCircleColor', PROGRESS_CIRCLE_COLORS), 'default')
	label: types.optional(types.string, do strings.loading)
	# White whatever the theme says, for a circle on a picture or a colored panel
	# (Spectrum's static white, as on the ProgressBar and the Meter).
	staticWhite: types.optional(types.boolean, no)
	# A color of the page's own, in place of the variant's. It is written inline as the very
	# mod hook the variant already reads, so it outranks the stylesheet without a class of its own.
	ownColor: types.optional(types.string, '')
}).views(do(store)
	{
		get ownColorStyle
			return '' unless store.ownColor
			const over = store.staticWhite ? '-over-background' : ''
			"--mod-progress-circle-fill-border-color{over}: {store.ownColor}"

		get isIndeterminate
			store.indeterminate or store.value == null

		get clamped
			Math.min(100, Math.max(0, store.value or 0))

		get sizeClass
			SIZE_CLASSES[store.size]

		# The two half-circle masks rotate to show `value` percent (same math as Spectrum's template).
		get mask1Style
			return '' if store.isIndeterminate
			"transform: rotate({store.clamped > 50 ? 180 : store.clamped * 3.6}deg)"

		get mask2Style
			return '' if store.isIndeterminate
			"transform: rotate({store.clamped > 50 ? (store.clamped - 50) * 3.6 : 0}deg)"
	}
).actions(do(store)
	{
		...storeActions(store)
		setValue: do(value) store.set('value', value) # type: (value: number) => boolean
	}
)

# A ProgressCircleStore from loose values (invalid ones are dropped instead of throwing).
export const createProgressCircleStore = storeFactory(ProgressCircleStore)
