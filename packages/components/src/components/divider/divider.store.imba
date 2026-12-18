import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Spectrum draws three weights and names two of them: medium is the plain rule, and the other
# two take a class. A divider is not a control, so the sizes are thicknesses rather than the
# heights the buttons and fields mean by S, M and L.
export const DIVIDER_SIZES = ['S', 'M', 'L']

# Over white or over black regardless of the theme, for a divider on a photograph or on a
# coloured banner where the page's own colours would disappear.
export const DIVIDER_STATICS = ['none', 'white', 'black']

# Everything a Divider shows.
export const DividerStore = types.model('DividerStore', {
	size: types.optional(types.enumeration('DividerSize', DIVIDER_SIZES), 'M')
	# a divider between two columns rather than two rows; it takes its height from the row it
	# is in, so the thing around it has to give it one (a flex row does)
	vertical: types.optional(types.boolean, no)
	static: types.optional(types.enumeration('DividerStatic', DIVIDER_STATICS), 'none')
	# words in the middle of the rule — "or", "since 2019" — with the line drawn either side
	label: types.optional(types.string, '')
}).views(do(store)
	{
		# medium is Spectrum's plain `.spectrum-Divider`, so only the other two name themselves
		get sizeClass
			store.size == 'M' ? '' : "spectrum-Divider--size{store.size}"

		get staticClass
			store.static == 'none' ? '' : "spectrum-Divider--static{store.static == 'white' ? 'White' : 'Black'}"

		# A labelled divider is two rules with the words between them, so it is a row of three
		# things rather than one line — and it only makes sense across, never down a column.
		get hasLabel
			!!store.label and !store.vertical
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A DividerStore from loose values (invalid ones are dropped instead of throwing).
export const createDividerStore = storeFactory(DividerStore)
