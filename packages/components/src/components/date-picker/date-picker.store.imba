import { types } from 'mobx-state-tree'
import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { CalendarCore } from '../../lib/calendar-model'
import { dayName, parseDay, shortDay } from '../../lib/calendar'

export const DATE_PICKER_SIZES = ['S', 'M', 'L', 'XL']

# Everything a DatePicker shows: a field, the popover it opens, and the calendar inside it.
#
# The calendar half — the days of the month, the bounds, what a press does to a range, where
# the arrow keys go — is CalendarCore (lib/calendar-model.imba), which the Calendar component
# is built from too, so the picker's popover renders a real `<Calendar>` with this very store
# rather than a second copy of the same grid.
#
# Days are plain `YYYY-MM-DD` strings in and out: a date on a form is a day somebody wrote
# down, not an instant, so no time and no zone travel with it.
export const DatePickerStore = types.compose(
	'DatePickerStore'
	CalendarCore
	types.model({
		# the language the field is written in; empty is the reader's own
		locale: types.optional(types.string, '')
		label: types.optional(types.string, '')
		placeholder: types.optional(types.string, '')
		size: types.optional(types.enumeration('DatePickerSize', DATE_PICKER_SIZES), 'M')
		quiet: types.optional(types.boolean, no)
		# Whether the day the field holds has been checked, and how it came out (see lib/field.ts).
		validation: types.optional(types.enumeration('DatePickerValidation', VALIDATION_STATES), 'neutral')
		# The words underneath: what is expected, and what went wrong. The error is shown in
		# place of the help text while the field is invalid.
		helpText: types.optional(types.string, '')
		errorText: types.optional(types.string, '')
		# Fill the column the field is in, rather than Spectrum's own fixed width.
		fullWidth: types.optional(types.boolean, no)
		disabled: types.optional(types.boolean, no)
		readOnly: types.optional(types.boolean, no)
		open: types.optional(types.boolean, no)
	})
).views(do(store)
	{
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

		# the words underneath: the error while it is invalid, the help text otherwise
		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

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

		# what a page is handed with every change
		get detail # type: { value: string, end: string, range: boolean }
			{ value: store.value, end: store.range ? store.end : '', range: store.range }
	}
).actions(do(store)
	{
		...storeActions(store)

		setOpen: do(open)
			store.open = open
			# a calendar that has been put away is not under the pointer any more
			store.hovered = '' unless open
	}
)

# A DatePickerStore from loose values (invalid ones are dropped instead of throwing).
export const createDatePickerStore = storeFactory(DatePickerStore)
