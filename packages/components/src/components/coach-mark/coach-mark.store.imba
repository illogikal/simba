import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const COACH_MARK_PLACEMENTS = ['bottom', 'top', 'start', 'end']

# Everything a CoachMark shows. Add a field per attribute; `<CoachMark title='Filters'>`.
export const CoachMarkStore = types.model('CoachMarkStore', {
	# Whether the card is up. A tour stop is something that appears when the tour reaches it
	# and goes away again, so the mark holds that itself rather than leaving the page to show
	# and hide it.
	open: types.optional(types.boolean, no)
	# The heading. A coach mark without one is just a popover.
	title: types.optional(types.string, '')
	# Where this stop comes in the tour. Both together say "2 of 5"; the number alone says
	# nothing useful, so one without the other is not drawn.
	step: types.optional(types.number, 0)
	steps: types.optional(types.number, 0)
	# A picture or a short video above the words, as a URL. Spectrum sizes it for us.
	image: types.optional(types.string, '')
	imageAlt: types.optional(types.string, '')
	# Narrow layout: the buttons stretch and the menu moves, which is what Spectrum does on a
	# phone. Set it from a media query in the page, since the mark does not know how wide its
	# own column is.
	mobile: types.optional(types.boolean, no)
	# With an `anchor` (a prop, since it is an element), which side of it the card goes. It
	# flips to the other side when there is no room on this one, as every popover here does.
	placement: types.optional(types.enumeration('CoachMarkPlacement', COACH_MARK_PLACEMENTS), 'bottom')
}).views(do(store)
	{
		# "2 of 5", and nothing at all unless both halves are there.
		get stepLabel
			return '' unless store.step > 0 and store.steps > 0
			"{store.step} of {store.steps}"

		get hasHeader
			!!store.title

		get hasFooter
			!!store.stepLabel

		# Shut, it is out of the page as far as a screen reader and the Tab key are concerned:
		# a tour's buttons should not be reachable before the tour has got there.
		get accessibleHidden
			store.open ? 'false' : 'true'
	}
).actions(do(store)
	{
		...storeActions(store)

		show: do store.open = yes

		hide: do store.open = no

		toggle: do store.open = !store.open

		# Forward through a tour: the page decides what each stop says, so this only counts.
		next: do
			store.step = Math.min(store.step + 1, store.steps) if store.steps > 0

		previous: do
			store.step = Math.max(store.step - 1, 1) if store.steps > 0
	}
)

# A CoachMarkStore from loose values (invalid ones are dropped instead of throwing).
export const createCoachMarkStore = storeFactory(CoachMarkStore)
