import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

export const LOADING_SIZES = ['S', 'M', 'L']

# Where the spinner goes:
#   inline   where it stands in the text, no room taken beyond its own
#   center   in the middle of whatever contains it, which keeps its own height
#   fill     filling what contains it, with everything underneath dimmed by a scrim
#   screen   in the middle of the window, over the page, wherever the page is scrolled
export const LOADING_PLACEMENTS = ['inline', 'center', 'fill', 'screen']

# Everything a Loading shows. Add a field per attribute; `<Loading placement='fill'>` sets it.
export const LoadingStore = types.model('LoadingStore', {
	# whether anything is being waited for. Bind it and the spinner comes and goes with it.
	active: types.optional(types.boolean, yes)
	placement: types.optional(types.enumeration('LoadingPlacement', LOADING_PLACEMENTS), 'inline')
	size: types.optional(types.enumeration('LoadingSize', LOADING_SIZES), 'M')
	# what is being waited for. Read out even when the words are not drawn.
	label: types.optional(types.string, do strings.loading)
	# draws the label under the spinner as well as reading it out
	showLabel: types.optional(types.boolean, no)
	# how long to wait before drawing anything, in ms. A wait that ends sooner than this shows
	# nothing at all, which is better than a spinner that flashes up and goes.
	delay: types.optional(types.number, 0)
	# 0–100 turns it into a bar of progress rather than a wait of unknown length
	value: types.maybeNull(types.number)
	# a workflow icon's name to turn in place of the progress circle
	icon: types.optional(types.string, '')
	# one of the animated spinners (`ring-resize`, `3-dots-bounce`, … SPINNER_NAMES in
	# simba/spinners) in place of the progress circle: it moves by itself, so it isn't turned.
	# Wins over `icon`.
	spinner: types.optional(types.string, '')
	# the spinner takes the color of the text around it, for a photo or a colored panel
	current: types.optional(types.boolean, no)
}).views(do(store)
	{
		get usesSpinner
			!!store.spinner

		# the spinner's size, the progress circle's at the same setting
		get sizeClass
			"spectrum-Loading--size{store.size}"

		get usesIcon
			!!store.icon and !store.spinner

		get isOverlay
			store.placement == 'fill' or store.placement == 'screen'

		# the middle of something, one way or another
		get isCentered
			store.placement != 'inline'

		get placementClass
			"spectrum-Loading--{store.placement}"

		get circleColor
			store.current ? 'current' : 'default'

		get isIndeterminate
			store.value == null

		# an overlay covers what is behind it, so it says so: a reader is told the region is
		# busy and skips what it holds until the wait is over. Empty, not null: a dashed
		# attribute given null never reaches the element (packages/components/test/aria-names.test.ts)
		get ariaBusy
			store.isOverlay ? 'true' : ''
	}
).actions(do(store)
	{
		...storeActions(store)

		def start
			store.active = yes

		def stop
			store.active = no
	}
)

# A LoadingStore from loose values (invalid ones are dropped instead of throwing).
export const createLoadingStore = storeFactory(LoadingStore)
