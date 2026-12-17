import { types } from 'mobx-state-tree'
import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { storeActions, storeFactory } from '../../lib/store-tag'
import {
	addMonths
	dayName
	firstDayOfWeek
	isBefore
	monthName
	monthWeeks
	parseDay
	sameDay
	shortDay
	startOfMonth
	toDay
	todayDay
	weekdayNames
} from '../../lib/calendar'

export const DATE_PICKER_SIZES = ['S', 'M', 'L', 'XL']

# Everything a DatePicker shows. Days are plain `YYYY-MM-DD` strings in and out: a date on a
# form is a day somebody wrote down, not an instant, so no time and no zone travel with it.
export const DatePickerStore = types.model('DatePickerStore', {
	value: types.optional(types.string, '')
	# the far end, when a range is being picked
	end: types.optional(types.string, '')
	range: types.optional(types.boolean, no)
	# the month on show, as `YYYY-MM-DD`; empty follows the value, or today
	month: types.optional(types.string, '')
	# the day the keyboard is on inside the grid
	cursor: types.optional(types.string, '')
	# today, which the tag sets on mount: a store with a fixed one is a store a test can read
	today: types.optional(types.string, '')
	min: types.optional(types.string, '')
	max: types.optional(types.string, '')
	# the language the month, the weekdays and the field are written in; empty is the reader's
	locale: types.optional(types.string, '')
	label: types.optional(types.string, '')
	placeholder: types.optional(types.string, '')
	size: types.optional(types.enumeration('DatePickerSize', DATE_PICKER_SIZES), 'M')
	quiet: types.optional(types.boolean, no)
	# Whether the day the field holds has been checked, and how it came out (see lib/field.ts).
	validation: types.optional(types.enumeration('DatePickerValidation', VALIDATION_STATES), 'none')
	# Fill the column the field is in, rather than Spectrum's own fixed width.
	fullWidth: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	open: types.optional(types.boolean, no)
	# Which end of a range the next press sets. It is a field rather than something worked out
	# from the two days, because "a start is waiting for its end" is a thing the picker is in
	# the middle of, not a thing the days themselves can say: a page that hands it a start and
	# an end is not mid-pick, and two presses should always make a new range.
	pickingEnd: types.optional(types.boolean, no)
	# The day the pointer (or the keyboard) is over, while a range is waiting for its far end.
	# Nothing is picked by it; it is what lets the calendar show the stretch a press would take.
	hovered: types.optional(types.string, '')
}).views(do(store)
	{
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

		# Whether a day can be picked at all: inside the range the page allows.
		outOfBounds: do(iso)
			const date = parseDay(iso)
			return yes unless date
			return yes if store.minDate and isBefore(date, store.minDate)
			return yes if store.maxDate and isBefore(store.maxDate, date)
			no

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
			return null unless store.range and store.value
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
						selected: day.iso == store.value or (!!shown and !!shown.end and (day.iso == shown.start or day.iso == shown.end))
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

		# What the field shows: the day, or the two days of a range, written the short way the
		# reader's own language writes them. No dash between the two — a range is drawn as two
		# fields with `.spectrum-DatePicker-rangeDash` between them, which draws the separator
		# itself, so one here was a second dash on screen.
		get fieldText
			const start = store.startDate ? shortDay(store.startDate, store.locale or undefined) : ''
			return start unless store.range
			const end = store.endDate ? shortDay(store.endDate, store.locale or undefined) : ''
			start and end ? "{start} {end}" : start

		get accessibleValue
			return '' unless store.startDate
			const start = dayName(store.startDate, store.locale or undefined)
			return start unless store.range and store.endDate
			"{start} – {dayName(store.endDate, store.locale or undefined)}"

		get isValid
			store.validation == 'valid'

		get isInvalid
			store.validation == 'invalid'

		get ariaInvalid
			ariaInvalidFor(store.validation)

		# What each of the two fields of a range reads, and what one field reads on its own.
		get startText
			store.startDate ? shortDay(store.startDate, store.locale or undefined) : ''

		get endText
			store.endDate ? shortDay(store.endDate, store.locale or undefined) : ''

		get sizeClass
			"spectrum-DatePicker--size{store.size}"

		get textfieldSizeClass
			"spectrum-Textfield--size{store.size}"

		get buttonSizeClass
			"spectrum-PickerButton--size{store.size}"

		get inert
			store.disabled or store.readOnly

		# Which end of a range the next press sets.
		get picking
			store.range and store.pickingEnd ? 'end' : 'start'

		# what a page is handed with every change
		get detail # type: { value: string, end: string, range: boolean }
			{ value: store.value, end: store.range ? store.end : '', range: store.range }
	}
).actions(do(store)
	{
		...storeActions(store)

		setToday: do(iso) store.today = iso

		setMonth: do(iso)
			const date = parseDay(iso)
			store.month = date ? toDay(startOfMonth(date)) : ''

		stepMonth: do(step)
			store.month = toDay(addMonths(store.monthDate, step))

		setCursor: do(iso)
			store.cursor = iso
			const date = parseDay(iso)
			# the keyboard walking off the edge of the month turns the page
			store.month = toDay(startOfMonth(date)) if date and startOfMonth(date).getTime() != store.monthDate.getTime()

		setOpen: do(open)
			store.open = open
			# a calendar that has been put away is not under the pointer any more
			store.hovered = '' unless open

		# The day the reader is over, while the far end of a range is still open. Anything else
		# is ignored rather than stored, so the preview cannot outlive the thing it previews.
		hover: do(iso)
			store.hovered = store.range && store.picking == 'end' ? (iso or '') : ''

		# Which end of a range the next press sets, for a page or a field that wants to say.
		setPicking: do(end)
			store.pickingEnd = store.range and !!end

		# Pick a day. On a range, the first press starts a new range — whatever was there — and
		# the second closes it; a day before the start becomes the new start, which is what
		# dragging backwards through a calendar is expected to do.
		pick: do(iso)
			return if store.outOfBounds(iso)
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
			store.cursor = ''
			store.pickingEnd = no
			store.hovered = ''
	}
)

# A DatePickerStore from loose values (invalid ones are dropped instead of throwing).
export const createDatePickerStore = storeFactory(DatePickerStore)
