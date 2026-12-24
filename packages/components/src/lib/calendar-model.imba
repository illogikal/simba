import { types } from 'mobx-state-tree'
import {
	addMonths
	dayName
	firstDayOfWeek
	isBefore
	monthName
	monthWeeks
	parseDay
	sameDay
	startOfMonth
	toDay
	todayDay
	weekdayNames
} from './calendar'

# Everything a month grid is and does, as a store others are built from.
#
# Two components draw the same calendar — the Calendar and the DatePicker's popover — and a
# calendar is almost all behaviour: which days are in the month, which of them can be picked,
# what a press does to a range, where the arrow keys go, which month the chevrons reach. Two
# copies of that would be two sets of bugs, so it lives here once and both stores are composed
# from it (`types.compose`), which means the Calendar tag can be handed either of them.
#
# Days are plain `YYYY-MM-DD` strings in and out: a date on a form is a day somebody wrote
# down, not an instant, so no time and no zone travel with it. The arithmetic is in
# lib/calendar.ts.
export const CalendarCore = types.model('CalendarCore', {
	# The day picked, or the near end of a range. With `multiple`, the first of `values`.
	value: types.optional(types.string, '')
	# the far end, when a range is being picked
	end: types.optional(types.string, '')
	# every day picked, when multiple can be
	values: types.optional(types.array(types.string), [])
	range: types.optional(types.boolean, no)
	# Multiple separate days rather than one or a stretch. Takes precedence over `range`: a
	# calendar cannot be both, and this way a page that sets both gets the one it set last.
	multiple: types.optional(types.boolean, no)
	# the month on show, as `YYYY-MM-DD`; empty follows the value, or today
	month: types.optional(types.string, '')
	# the day the keyboard is on inside the grid
	cursor: types.optional(types.string, '')
	# today, which the tag sets on mount: a store with a fixed one is a store a test can read
	today: types.optional(types.string, '')
	min: types.optional(types.string, '')
	max: types.optional(types.string, '')
	# Days inside min and max that still cannot be picked — the ones already booked, the days
	# a shop is shut. Written as `YYYY-MM-DD`, in any order.
	disabledDays: types.optional(types.array(types.string), [])
	# the language the month and the weekdays are written in; empty is the reader's own
	locale: types.optional(types.string, '')
	# The day the pointer (or the keyboard) is over, while a range is waiting for its far end.
	# Nothing is picked by it; it is what lets the calendar show the stretch a press would take.
	hovered: types.optional(types.string, '')
	# Which end of a range the next press sets. It is a field rather than something worked out
	# from the two days, because "a start is waiting for its end" is a thing the calendar is in
	# the middle of, not a thing the days themselves can say: a page that hands it a start and
	# an end is not mid-pick, and two presses should always make a new range.
	pickingEnd: types.optional(types.boolean, no)
}).views(do(store)
	{
		# Which of the three kinds of selection this is. `multiple` wins, so a page that sets
		# both gets separate days rather than a range it cannot finish.
		get mode
			return 'multiple' if store.multiple
			store.range ? 'range' : 'date'

		get startDate
			parseDay(store.value)

		get endDate
			parseDay(store.end)

		get todayDate
			parseDay(store.today or todayDay())

		get minDate
			parseDay(store.min)

		get maxDate
			parseDay(store.max)

		# The month the grid is showing: what was asked for, else the month the value is in,
		# else the month today is in.
		get monthDate
			startOfMonth(parseDay(store.month) or store.startDate or store.todayDate or new Date)

		get weekStart
			firstDayOfWeek(store.locale or undefined)

		get weekdays # type: { short: string, long: string }[]
			weekdayNames(store.locale or undefined, store.weekStart)

		get monthLabel
			monthName(store.monthDate, store.locale or undefined)

		get yearLabel
			String(store.monthDate.getUTCFullYear())

		# Whether a day can be picked at all: inside the range the page allows, and not one of
		# the days it has shut off.
		outOfBounds: do(iso)
			const date = parseDay(iso)
			return yes unless date
			return yes if store.minDate and isBefore(date, store.minDate)
			return yes if store.maxDate and isBefore(store.maxDate, date)
			store.disabledDays.indexOf(iso) >= 0

		# Is this day between the two ends of the range (not counting the ends themselves)?
		inRange: do(iso)
			return no unless store.range and store.startDate and store.endDate
			const date = parseDay(iso)
			return no unless date
			isBefore(store.startDate, date) and isBefore(date, store.endDate)

		# The two ends the calendar is drawing: the range that has been picked, or — while the
		# far end is still open and the reader is over a day — the one a press would pick. Both
		# are drawn the same way, because the second is a promise of the first; the reader
		# sweeps the calendar and watches the stretch they would get follow the pointer.
		#
		# Either end can be the earlier day: hovering back past the start previews a range that
		# runs the other way, which is what `pick` would then make of it.
		get shownRange # type: { start: string, end: string } | null
			return null unless store.range and !store.multiple and store.value
			return { start: store.value, end: store.end } if store.end
			return null unless store.picking == 'end' and store.hovered
			return null if store.outOfBounds(store.hovered)
			const from = parseDay(store.value)
			const over = parseDay(store.hovered)
			return null unless from and over
			isBefore(over, from) ? { start: store.hovered, end: store.value } : { start: store.value, end: store.hovered }

		# Is this day part of the range on show, ends included? The two ends wear Spectrum's
		# selected circle; everything from one to the other carries the strip, which is what
		# makes a range read as one stretch of days rather than two marks.
		inRangeInclusive: do(iso)
			const shown = store.shownRange
			return no unless shown and shown.end
			const date = parseDay(iso)
			const from = parseDay(shown.start)
			const to = parseDay(shown.end)
			return no unless date and from and to
			!isBefore(date, from) and !isBefore(to, date)

		# Is this one of the days picked? One day, either end of a range, or any of a set.
		isPicked: do(iso)
			return store.values.indexOf(iso) >= 0 if store.multiple
			const shown = store.shownRange
			return yes if iso and iso == store.value
			!!shown and !!shown.end and (iso == shown.start or iso == shown.end)

		# The month as the weeks a calendar draws, each day carrying everything the cell shows.
		get weeks # type: { iso: string, date: number, outside: boolean, disabled: boolean, today: boolean, selected: boolean, start: boolean, end: boolean, between: boolean, name: string }[][]
			monthWeeks(store.monthDate, store.weekStart).map(do(week)
				week.map(do(day)
					const date = parseDay(day.iso)
					const shown = store.shownRange
					{
						...day
						disabled: store.outOfBounds(day.iso)
						today: store.today ? day.iso == store.today : sameDay(date, store.todayDate)
						selected: store.isPicked(day.iso)
						start: !!shown and !!shown.end and day.iso == shown.start
						end: !!shown and !!shown.end and day.iso == shown.end
						between: store.inRangeInclusive(day.iso)
						name: date ? dayName(date, store.locale or undefined) : day.iso
					}
				)
			)

		# the day the arrow keys are on; the value, or the first of the month on show
		get cursorDay
			const cursor = parseDay(store.cursor)
			return store.cursor if cursor and startOfMonth(cursor).getTime() == store.monthDate.getTime()
			store.value and parseDay(store.value) and startOfMonth(parseDay(store.value)).getTime() == store.monthDate.getTime() ? store.value : toDay(store.monthDate)

		get canGoBack
			return yes unless store.minDate
			!isBefore(addMonths(store.monthDate, -1), startOfMonth(store.minDate))

		get canGoForward
			return yes unless store.maxDate
			!isBefore(startOfMonth(store.maxDate), addMonths(store.monthDate, 1))

		get canGoBackYear
			return yes unless store.minDate
			!isBefore(addMonths(store.monthDate, -12), startOfMonth(store.minDate))

		get canGoForwardYear
			return yes unless store.maxDate
			!isBefore(startOfMonth(store.maxDate), addMonths(store.monthDate, 12))

		# Which end of a range the next press sets.
		get picking
			store.range and !store.multiple and store.pickingEnd ? 'end' : 'start'

		# Every day picked, in order, whichever kind of selection this is.
		get picked # type: string[]
			return store.values.slice().sort() if store.multiple
			return [] unless store.value
			store.range and store.end ? [store.value, store.end] : [store.value]

		get hasSelection
			store.picked.length > 0

		# the first day picked, which is where "go to the selection" goes
		get firstPicked
			store.picked[0] or ''
	}
).actions(do(store)
	{
		setToday: do(iso) store.today = iso

		setMonth: do(iso)
			const date = parseDay(iso)
			store.month = date ? toDay(startOfMonth(date)) : ''

		stepMonth: do(step)
			store.month = toDay(addMonths(store.monthDate, step))

		# Whole years, for the second pair of chevrons. Months are what `addMonths` steps, so a
		# year is twelve of them and February the 29th behaves the way it does for a month step.
		stepYear: do(step)
			store.month = toDay(addMonths(store.monthDate, step * 12))

		# Puts the month on show back where the selection is, for a reader who has paged away
		# and wants to see what they picked.
		goToSelection: do
			return unless store.firstPicked
			store.setMonth(store.firstPicked)
			store.cursor = store.firstPicked

		setCursor: do(iso)
			store.cursor = iso
			const date = parseDay(iso)
			# the keyboard walking off the edge of the month turns the page
			store.month = toDay(startOfMonth(date)) if date and startOfMonth(date).getTime() != store.monthDate.getTime()

		# The day the reader is over, while the far end of a range is still open. Anything else
		# is ignored rather than stored, so the preview cannot outlive the thing it previews.
		hover: do(iso)
			store.hovered = store.range && !store.multiple && store.picking == 'end' ? (iso or '') : ''

		# Which end of a range the next press sets, for a page or a field that wants to say.
		setPicking: do(end)
			store.pickingEnd = store.range and !!end

		# Pick a day. On a range, the first press starts a new range — whatever was there — and
		# the second closes it; a day before the start becomes the new start, which is what
		# dragging backwards through a calendar is expected to do. With `multiple`, a press
		# adds a day and a press on a day already picked takes it back out.
		pick: do(iso)
			return if store.outOfBounds(iso)
			if store.multiple
				const at = store.values.indexOf(iso)
				if at >= 0
					store.values.splice(at, 1)
				else
					store.values.push(iso)
				store.values.replace(store.values.slice().sort())
				store.value = store.values.length ? store.values[0] : ''
				store.cursor = iso
				return
			if !store.range
				store.value = iso
				store.cursor = iso
				return
			if store.picking == 'start'
				store.value = iso
				store.end = ''
				store.pickingEnd = yes
			else
				const start = parseDay(store.value)
				const picked = parseDay(iso)
				if start and picked and isBefore(picked, start)
					store.end = store.value
					store.value = iso
				else
					store.end = iso
				store.pickingEnd = no
			store.cursor = iso
			store.hovered = ''

		clear: do
			store.value = ''
			store.end = ''
			store.values.clear()
			store.cursor = ''
			store.pickingEnd = no
			store.hovered = ''
	}
)
