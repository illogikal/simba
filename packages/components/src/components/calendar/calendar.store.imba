import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { CalendarCore } from '../../lib/calendar-model'
import { strings } from '../../lib/strings'

export const CALENDAR_SIZES = ['S', 'M', 'L', 'XL']

# Everything a Calendar shows.
#
# The month itself — which days are in it, which can be picked, what a press does to a range,
# where the arrow keys go — is CalendarCore (lib/calendar-model.imba), which the DatePicker's
# store is built from too. What is added here is what a calendar standing on its own needs and
# a picker in a popover does not: the second pair of chevrons for the year, the buttons under
# the grid, and a name for the thing as a whole.
export const CalendarStore = types.compose(
	'CalendarStore'
	CalendarCore
	types.model({
		size: types.optional(types.enumeration('CalendarSize', CALENDAR_SIZES), 'M')
		# What the calendar is for, for a reader meeting the grid on its own.
		label: types.optional(types.string, '')
		# A second pair of chevrons that steps a year at a time. A calendar used to pick a
		# birthday is a calendar you do not want to page through a month at a time.
		years: types.optional(types.boolean, no)
		# The row of buttons under the grid.
		buttons: types.optional(types.boolean, no)
		todayLabel: types.optional(types.string, do strings.today)
		clearLabel: types.optional(types.string, do strings.clear)
		selectionLabel: types.optional(types.string, do strings.goToSelection)
		disabled: types.optional(types.boolean, no)
		readOnly: types.optional(types.boolean, no)
	})
).views(do(store)
	{
		get sizeClass
			"spectrum-Calendar--size{store.size}"

		# Nothing can be picked, but it is still read: a disabled calendar is a month you are
		# being shown rather than asked about.
		get inert
			store.disabled or store.readOnly

		# What a page is handed with every change. `value` is the day, or the near end of a
		# range; `values` is everything picked, which is what a multiple calendar is about.
		get detail # type: { value: string, end: string, values: string[], mode: string }
			{ value: store.value, end: store.mode == 'range' ? store.end : '', values: store.picked, mode: store.mode }
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A CalendarStore from loose values (invalid ones are dropped instead of throwing).
export const createCalendarStore = storeFactory(CalendarStore)
