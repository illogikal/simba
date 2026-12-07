import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const PROGRESS_CIRCLE_SIZES = ['S', 'M', 'L']
const SIZE_CLASSES = { S: 'small', M: 'medium', L: 'large' }

# Everything a ProgressCircle shows. Indeterminate unless `value` (0–100) is set.
export const ProgressCircleStore = types.model('ProgressCircleStore', {
	size: types.optional(types.enumeration('ProgressCircleSize', PROGRESS_CIRCLE_SIZES), 'M')
	value: types.maybeNull(types.number)
	indeterminate: types.optional(types.boolean, no)
	static_white: types.optional(types.boolean, no)
	label: types.optional(types.string, 'Loading…')
}).views(do(store)
	{
		get is_indeterminate
			store.indeterminate or store.value == null

		get clamped
			Math.min(100, Math.max(0, store.value or 0))

		get size_class
			SIZE_CLASSES[store.size]

		# The two half-circle masks rotate to show `value` percent (same math as Spectrum's template).
		get mask1_style
			return '' if store.is_indeterminate
			"transform: rotate({store.clamped > 50 ? 180 : store.clamped * 3.6}deg)"

		get mask2_style
			return '' if store.is_indeterminate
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
