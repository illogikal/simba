import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything a Rating shows: how many stars there are, how many are filled, and whether the
# reader may change that.
export const RatingStore = types.model('RatingStore', {
	# how many stars are filled, 0 to `max`
	value: types.optional(types.number, 0)
	# how many stars there are
	max: types.optional(types.number, 5)
	# What is being rated. A rating with no label is a row of stars nobody can place, so give
	# one here or an `aria-label` on the tag.
	label: types.optional(types.string, '')
	# The accented star Spectrum uses where the rating carries weight.
	emphasized: types.optional(types.boolean, no)
	# Shown, read out, and not to be changed. Unlike `disabled` it stays in the tab order,
	# because a rating worth reading is worth reaching.
	readOnly: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# the name a form would send the value under
	name: types.optional(types.string, '')
}).views(do(store)
	{
		# `value` outside 0..max is pulled back inside it rather than filling stars that are
		# not there
		get boundedValue
			Math.min(Math.max(Math.round(store.value), 0), store.max)

		# the stars, in order, each knowing whether it is filled and whether it is the last
		# filled one — which is the one Spectrum underlines
		get stars
			const filled = store.boundedValue
			const list = []
			let at = 1
			while at <= store.max
				list.push({ at: at, selected: at <= filled, current: at == filled })
				at += 1
			list

		get inert
			store.disabled or store.readOnly

		# what a reader is told the rating is, without having to count stars
		get valueText
			"{store.boundedValue} of {store.max}"
	}
).actions(do(store)
	{
		...storeActions(store)
		# Rates it. Out-of-range numbers are pulled inside the range rather than kept.
		rate: do(value)
			store.set('value', Math.min(Math.max(Math.round(value), 0), store.max))
		# type: (value: number) => boolean
		clear: do store.set('value', 0) # type: () => boolean
	}
)

# A RatingStore from loose values (invalid ones are dropped instead of throwing).
export const createRatingStore = storeFactory(RatingStore)
