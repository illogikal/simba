import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

# What the shapes stand in for:
#   text    lines of uneven length, a paragraph or a list
#   table   rows of a table: a short cell, a long one and a narrow one each
#   cards   cards side by side, as many as fit across, each a title and two lines
export const SKELETON_VARIANTS = ['text', 'table', 'cards']

# Everything a Skeleton shows. `<Skeleton variant='table' count=8>` sets it.
export const SkeletonStore = types.model('SkeletonStore', {
	variant: types.optional(types.enumeration('SkeletonVariant', SKELETON_VARIANTS), 'text')
	# how many lines, rows or cards
	count: types.optional(types.number, 3)
	# what is loading, read out once ("Loading…" when the page gives none)
	label: types.optional(types.string, do strings.loading)
	# the shapes pulse; still for people who ask for less motion, whatever this says
	animated: types.optional(types.boolean, yes)
}).views(do(store)
	{
		# a whole number from 1 to 50, however it was given
		get shownCount
			Math.min(Math.max(Math.round(store.count) or 1, 1), 50)

		get indexes
			Array.from({ length: store.shownCount }, do(_, at) at)

		get variantClass
			"spectrum-Skeleton--{store.variant}"

		# The same uneven lengths on every draw, so a list doesn't shimmer between renders:
		# a line's share of the width, by its place in the list.
		get widthOf
			do(at) ['92%', '78%', '85%', '64%', '88%', '71%'][at % 6]
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A SkeletonStore from loose values (invalid ones are dropped instead of throwing).
export const createSkeletonStore = storeFactory(SkeletonStore)
