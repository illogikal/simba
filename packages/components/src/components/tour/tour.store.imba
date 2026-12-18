import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

# One stop on a tour: what it points at, and what it says there.
export const TourStep = types.model('TourStep', {
	# A CSS selector for the thing on the page this step is about. A step with no target is
	# shown in the middle of the window, which is what an opening or closing step usually is.
	target: types.optional(types.string, '')
	title: types.optional(types.string, '')
	# what the step says; the page can put anything it likes in the mark's slot instead
	content: types.optional(types.string, '')
	image: types.optional(types.string, '')
	imageAlt: types.optional(types.string, '')
})

# Everything a Tour is in the middle of.
export const TourStore = types.model('TourStore', {
	steps: types.optional(types.array(TourStep), [])
	# which step is showing, counted from 0
	index: types.optional(types.number, 0)
	open: types.optional(types.boolean, no)
	# Dim the rest of the page and cut a hole around the thing being pointed at. Off, the tour
	# is a card beside the page rather than over it.
	overlay: types.optional(types.boolean, yes)
	# How far outside the target the hole in the overlay reaches, in pixels.
	spotlightPadding: types.optional(types.number, 8)
	# Escape ends the tour. On by default: a reader who wants out should always have a way out.
	dismissOnEscape: types.optional(types.boolean, yes)
	backLabel: types.optional(types.string, 'Back')
	nextLabel: types.optional(types.string, 'Next')
	doneLabel: types.optional(types.string, 'Done')
	skipLabel: types.optional(types.string, do strings.skip)
	# whether to draw the "Skip" button at all
	skippable: types.optional(types.boolean, yes)
}).views(do(store)
	{
		get count
			store.steps.length

		get step
			store.steps[store.index] or null

		get atStart
			store.index <= 0

		get atEnd
			store.count ? store.index >= store.count - 1 : yes

		get hasSteps
			store.count > 0

		# Spectrum's coach mark counts from 1 and says "2 of 5"; the store counts from 0.
		get stepNumber
			store.index + 1

		# What the button that moves the tour on says: the last step finishes it rather than
		# going nowhere.
		get forwardLabel
			store.atEnd ? store.doneLabel : store.nextLabel

		# The card always carries all three buttons, so a reader sees from the first step what
		# the tour can do: Back is there on step one, dimmed, rather than appearing later and
		# moving the other two along when it does.
		get showsBack
			yes

		get canGoBack
			!store.atStart

		get showsSkip
			store.skippable and !store.atEnd

		# what a page is handed as the tour moves
		get detail # type: { index: number, count: number, target: string }
			{ index: store.index, count: store.count, target: store.step ? store.step.target : '' }
	}
).actions(do(store)
	{
		...storeActions(store)

		setSteps: do(steps)
			store.steps.replace(steps or [])
			store.index = 0 if store.index >= store.steps.length

		# Go to a step. Out of range is clamped rather than wrapped: a tour is a line, not a
		# circle, and walking off the end of one means it is over.
		go: do(index)
			return unless store.count
			store.index = Math.min(Math.max(index, 0), store.count - 1)

		start: do(index = 0)
			return unless store.count
			store.index = Math.min(Math.max(index, 0), store.count - 1)
			store.open = yes

		stop: do
			store.open = no

		next: do
			if store.atEnd
				store.stop!
			else
				store.go(store.index + 1)

		back: do store.go(store.index - 1)
	}
)

# A TourStore from loose values (invalid ones are dropped instead of throwing).
export const createTourStore = storeFactory(TourStore)
