import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const CAROUSEL_MOTION = ['step', 'continuous']

# How long one slide's worth of movement takes when a page has not said, in milliseconds. Only
# continuous motion needs a number of its own: stepping leaves it to the browser.
const GLIDE_MS = 2400

# Everything a Carousel shows. The slides themselves are its children — see carousel.imba.
export const CarouselStore = types.model('CarouselStore', {
	# which slide is in view, counted from 0
	index: types.optional(types.number, 0)
	# How many slides there are. The tag counts its own children and writes it here, so views
	# that need to know (the dots, whether the chevrons can go further) have it.
	count: types.optional(types.number, 0)
	# How many slides are in view at once. More than one turns the carousel into a strip that
	# scrolls a slide at a time rather than a single picture at a time.
	perView: types.optional(types.number, 1)
	# Move on by itself. The timer stops while the pointer is over the carousel, while the
	# keyboard is in it, and while the tab is in the background — and never starts at all for
	# a reader who has asked for less motion.
	autoplay: types.optional(types.boolean, no)
	# how long each slide is left up, in milliseconds
	interval: types.optional(types.number, 6000)
	# How the carousel moves when it moves itself. Stepping holds each slide still and then
	# moves to the next, which is what a carousel of pictures or offers wants. Continuous never
	# stops: the strip drifts past at a steady pace, the way a row of logos or a ticker of
	# headlines does, and the slides are repeated so the wrap cannot be seen.
	#
	# It describes how `autoplay` moves, not whether: a carousel nobody has asked to move is
	# still, whichever this says.
	motion: types.optional(types.enumeration('CarouselMotion', CAROUSEL_MOTION), 'step')
	# How long one slide's worth of movement takes, in milliseconds. 0 leaves a step to the
	# browser's own smooth scrolling, which is what it does best; any other number is how long
	# the move takes, and in continuous motion it is how long a slide takes to drift past — so
	# a bigger number is slower, in both.
	speed: types.optional(types.number, 0)
	# Going past the end comes back to the beginning. Off, the chevrons stop at the ends and
	# say so by going dim.
	loop: types.optional(types.boolean, no)
	arrows: types.optional(types.boolean, yes)
	dots: types.optional(types.boolean, yes)
	# What the carousel is for, for a reader meeting it on its own.
	label: types.optional(types.string, '')
	previousLabel: types.optional(types.string, 'Previous')
	nextLabel: types.optional(types.string, 'Next')
}).views(do(store)
	{
		# The last index a slide can sit at. With multiple in view the strip stops when the last
		# slide reaches the right-hand edge, rather than scrolling it to the left-hand one and
		# leaving a gap.
		get lastIndex
			Math.max(0, store.count - Math.max(1, Math.round(store.perView)))

		get atStart
			store.index <= 0

		get atEnd
			store.index >= store.lastIndex

		get canGoBack
			store.loop ? store.count > 1 : !store.atStart

		get canGoForward
			store.loop ? store.count > 1 : !store.atEnd

		# one dot per place the strip can stop, which with multiple in view is fewer than slides
		get dotCount
			store.count ? store.lastIndex + 1 : 0

		get showsDots
			store.dots and store.dotCount > 1

		get showsArrows
			store.arrows and store.count > 1

		get isContinuous
			store.motion == 'continuous'

		# Whether the carousel animates a step itself rather than handing it to the browser.
		get timesItsOwnSteps
			store.speed > 0

		# How long one slide's worth of movement takes. Stepping says 0 for "the browser's own";
		# drifting always needs a real number, since nothing else is deciding the pace.
		get slideMs
			return store.speed if store.speed > 0
			store.isContinuous ? GLIDE_MS : 0

		# what a page is handed when the slide changes
		get detail # type: { index: number, count: number }
			{ index: store.index, count: store.count }
	}
).actions(do(store)
	{
		...storeActions(store)

		setCount: do(count)
			store.count = count > 0 ? count : 0
			# a carousel that lost slides should not be left pointing past the end of itself
			store.index = store.lastIndex if store.index > store.lastIndex

		# Go to a slide. Out-of-range lands at the nearest end, or wraps when the carousel
		# loops — which is what makes "next" at the end mean "back to the beginning".
		go: do(index)
			const last = store.lastIndex
			if store.loop and last > 0
				store.index = ((index % (last + 1)) + last + 1) % (last + 1)
			else
				store.index = Math.min(Math.max(index, 0), last)

		next: do store.go(store.index + 1)

		previous: do store.go(store.index - 1)
	}
)

# A CarouselStore from loose values (invalid ones are dropped instead of throwing).
export const createCarouselStore = storeFactory(CarouselStore)
