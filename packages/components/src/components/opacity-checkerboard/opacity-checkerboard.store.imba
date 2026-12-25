import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything an OpacityCheckerboard shows: Spectrum's transparency pattern, and whatever its
# children lay over it. `<OpacityCheckerboard> <img src='cutout.png'>`
export const OpacityCheckerboardStore = types.model('OpacityCheckerboardStore', {
	# Where the squares start, as a CSS background position (`left top`, `4px 4px`, `center`).
	# Two checkerboards side by side line up when they share it. Empty is Spectrum's `left top`.
	position: types.optional(types.string, '')
	# The side of one square, as a CSS length. Empty is Spectrum's own.
	size: types.optional(types.string, '')
}).views(do(store)
	{
		# Spectrum's own hooks, so a page's `--mod-` overrides above it still reach the pattern
		# when these are left empty.
		get patternStyle
			const parts = []
			parts.push("--mod-opacity-checkerboard-position: {store.position}") if store.position
			parts.push("--mod-opacity-checkerboard-size: {store.size}") if store.size
			parts.join('; ')
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# An OpacityCheckerboardStore from loose values (invalid ones are dropped instead of throwing).
export const createOpacityCheckerboardStore = storeFactory(OpacityCheckerboardStore)
