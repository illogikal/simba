import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { VALIDATION_STATES } from '../../lib/field'
import { minutesOf, readTime, shortTime, timeOfMinutes } from '../../lib/calendar'

export const TIME_FIELD_SIZES = ['S', 'M', 'L', 'XL']

# A time of day, built the way the SpacingField and the ColorField are: a TextField with a list
# behind it. `<TimeField label='Starts' value='09:30'>`
#
# **Two things are kept, because they are two things.** `value` is the time a form sends:
# `HH:MM` on a 24-hour clock, or empty. `text` is what is in the field, which is whatever the
# reader typed until it is settled, and the time written their own language's way after that —
# `2:30 PM` for one reader, `14:30` for the next. A field that held only `value` would rewrite
# a reader's half-typed `2:3` under them; one that held only `text` would send `2:30 PM` to a
# server expecting `14:30`.
export const TimeFieldStore = types.model('TimeFieldStore', {
	# `HH:MM`, 24-hour, the form the browser's own time input and a server both use. Empty means
	# no time.
	value: types.optional(types.string, '')
	# What is in the field. Kept in step with `value` by the actions below; set it to show a
	# reader's own writing that has not been read yet.
	text: types.optional(types.string, '')
	label: types.optional(types.string, '')
	placeholder: types.optional(types.string, '')
	# The language the time is written in; empty is the reader's own.
	locale: types.optional(types.string, '')
	# The earliest and latest times there are, `HH:MM`. Empty is the whole day. The list stops
	# at them and a time outside them is invalid.
	min: types.optional(types.string, '')
	max: types.optional(types.string, '')
	# Minutes between the rows of the list, and how far the arrow keys move the time.
	step: types.optional(types.number, 30)
	size: types.optional(types.enumeration('TimeFieldSize', TIME_FIELD_SIZES), 'M')
	quiet: types.optional(types.boolean, no)
	sideLabel: types.optional(types.boolean, no)
	fullWidth: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	required: types.optional(types.boolean, no)
	# A cross at the end of the field that empties it. Named as the other fields name it, so a
	# page sets it the same way on all of them.
	clearable: types.optional(types.boolean, yes)
	validation: types.optional(types.enumeration('TimeFieldValidation', VALIDATION_STATES), 'neutral')
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	name: types.optional(types.string, '')
	open: types.optional(types.boolean, no)
}).views(do(store)
	{
		get sizeClass
			"spectrum-TimeField--size{store.size}"

		# The value written the reader's way, for the field and the picked row.
		get shownValue
			store.value ? shortTime(store.value, store.locale or undefined) : ''

		# What the field shows: the reader's own writing while there is some, else the value.
		get shownText
			store.text or store.shownValue

		# What the writing in the field reads as, `HH:MM` or empty.
		get readValue
			readTime(store.text)

		get isEmpty
			store.text.trim! == '' and store.value == ''

		get minMinutes
			minutesOf(store.min) ?? 0

		get maxMinutes
			minutesOf(store.max) ?? 24 * 60 - 1

		# Whether a time falls between `min` and `max`. A range that runs past midnight
		# (`22:00` to `06:00`) is the two ends of the day, as a night shift is.
		inRange: do(time) # type: (time: string) => boolean
			const at = minutesOf(time)
			return no if at == null
			const from = store.minMinutes
			const to = store.maxMinutes
			from <= to ? (at >= from and at <= to) : (at >= from or at <= to)

		# Writing that is there but is not a time, or a time outside the range.
		get isInvalid
			return yes if store.validation == 'invalid'
			return no if store.text.trim! == '' and store.value == ''
			const time = store.text.trim! ? store.readValue : store.value
			!time or !store.inRange(time)

		get isValid
			store.validation == 'valid' and !store.isInvalid

		# What the TextField is told: a page's own verdict when it gave one, ours otherwise.
		get validationNow
			store.isInvalid ? 'invalid' : store.validation

		# The rows of the list: every `step` minutes from `min` to `max`, each with how it is
		# written here. A step that is no use (zero, or more than a day) is treated as the
		# default half hour rather than making a list of one or of thousands.
		get rows # type: { value: string, label: string }[]
			const step = store.step > 0 and store.step <= 24 * 60 ? store.step : 30
			const from = store.minMinutes
			let span = store.maxMinutes - from
			span += 24 * 60 if span < 0
			const out = []
			let at = 0
			while at <= span and out.length < 24 * 60
				const value = timeOfMinutes(from + at)
				out.push({ value, label: shortTime(value, store.locale or undefined) })
				at += step
			out

		# The row the value is on, or the one just before it, for the list to open at.
		get nearestRow
			const rows = store.rows
			return -1 unless rows.length
			const at = minutesOf(store.value)
			return 0 if at == null
			let best = 0
			for row, i in rows
				best = i if minutesOf(row.value) <= at
			best

		# Only a field that can be written in offers the list and the cross.
		get pickable
			!store.disabled and !store.readOnly

		get showsClear
			store.clearable and store.pickable and !store.isEmpty

		# The smaller controls a small field carries, matching the text field's own sizes.
		get endSize
			store.size == 'S' ? 'S' : store.size == 'XL' ? 'L' : 'M'

		# what a page is handed with every change
		get detail # type: { value: string, text: string }
			{ value: store.value, text: store.shownText }
	}
).actions(do(store)
	{
		...storeActions(store)

		# Writing is kept as typed. When it reads as a time the value follows it at once, so a
		# page listening to `input` sees the time as it is typed; when it doesn't, the value is
		# left where it was until the reader settles on something.
		type: do(text) # type: (text: string) => void
			store.text = text
			const time = readTime(text)
			store.value = time if time
			store.value = '' unless text.trim!

		# The reader is done with the field (Enter, or leaving it). Writing that reads as a time
		# is put the reader's own way; writing that doesn't is left for them to see and fix.
		settle: do # type: () => void
			const time = readTime(store.text)
			if time
				store.value = time
				store.text = ''
			elif !store.text.trim!
				store.text = ''

		# A time from the list, or from a page.
		pick: do(time) # type: (time: string) => void
			const read = readTime(time)
			store.value = read
			store.text = ''
			store.open = no

		# The arrow keys: the time moves by a step, staying inside the range and on the step.
		stepBy: do(steps) # type: (steps: number) => void
			const step = store.step > 0 and store.step <= 24 * 60 ? store.step : 30
			const now = minutesOf(store.readValue or store.value)
			# off the step, the first press lands on it: 09:10 goes up to 09:30 and down to 09:00
			let next = store.minMinutes
			if now != null
				next = steps > 0 ? (Math.floor(now / step) + 1) * step : (Math.ceil(now / step) - 1) * step
			const time = timeOfMinutes(next)
			return unless store.inRange(time)
			store.value = time
			store.text = ''

		clear: do # type: () => void
			store.value = ''
			store.text = ''
	}
)

# A TimeFieldStore from loose values (invalid ones are dropped instead of throwing).
export const createTimeFieldStore = storeFactory(TimeFieldStore)
