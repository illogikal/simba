import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

# The units a countdown can show, largest first. What is left over above the largest unit
# shown is rolled into it: without 'days', a week to go is 168 hours, not 0.
export const COUNTDOWN_UNITS = ['years', 'months', 'days', 'hours', 'minutes', 'seconds']

const MS = { seconds: 1000, minutes: 60000, hours: 3600000, days: 86400000 }

# Whole years, then months, then the rest in days/hours/minutes/seconds, counting real
# calendar months rather than an average month's length — "2 months" means the same day two
# months on, which is what a date on a page is read as.
export def splitSpan(from\Date, to\Date, units\Array)
	const shown = COUNTDOWN_UNITS.filter(do(unit) units.includes(unit))
	const result = {}
	return result if shown.length == 0
	let cursor = new Date(from.getTime())
	for unit in shown
		if unit == 'years' or unit == 'months'
			const step = unit == 'years' ? 12 : 1
			let count = 0
			const next = do(n)
				const date = new Date(cursor.getTime())
				date.setMonth(date.getMonth() + n * step)
				date
			while next(count + 1).getTime() <= to.getTime()
				count++
			result[unit] = count
			cursor = next(count)
		else
			const size = MS[unit]
			const left = Math.max(0, to.getTime() - cursor.getTime())
			# the smallest unit shown keeps what is below it out of the reading, so a count
			# ending in seconds doesn't sit on 1 for a second and a half
			const count = unit == shown[shown.length - 1] ? Math.floor(left / size) : Math.floor(left / size)
			result[unit] = count
			cursor = new Date(cursor.getTime() + count * size)
	result

# Everything a Countdown shows. `now` is the clock the tag ticks; everything else is what the
# page sets.
export const CountdownStore = types.model('CountdownStore', {
	# the moment counted to, as an ISO 8601 string ('2027-01-01T00:00:00Z' or '2027-01-01')
	to: types.optional(types.string, '')
	# which units appear, in this order, as a comma-separated list
	units: types.optional(types.string, 'days,hours,minutes,seconds')
	# the clock: the tag writes the current time here on every tick
	now: types.optional(types.number, 0)
	# how often the tag ticks, in milliseconds
	interval: types.optional(types.number, 1000)
	# keep counting past the moment, into how long ago it was
	countUp: types.optional(types.boolean, no)
	# the word that marks the numbers as past, once `countUp` is on and the moment has gone.
	# It is drawn after them, which is where English wants it; a language that marks the past
	# with a preposition wants whichever of its words goes last.
	agoWord: types.optional(types.string, do strings.ago)
	# pad every number to two digits (09 rather than 9)
	pad: types.optional(types.boolean, no)
	# show each number's unit under it
	labels: types.optional(types.boolean, yes)
	# the language the unit names are written in; empty means the reader's own
	locale: types.optional(types.string, '')
	running: types.optional(types.boolean, yes)
}).views(do(store)
	{
		get target
			const date = new Date(store.to)
			Number.isNaN(date.getTime()) ? null : date

		get clock
			new Date(store.now or Date.now())

		get shownUnits # type: string[]
			const asked = store.units.split(',').map(do(unit) unit.trim()).filter(Boolean)
			const known = asked.filter(do(unit) COUNTDOWN_UNITS.includes(unit))
			known.length ? COUNTDOWN_UNITS.filter(do(unit) known.includes(unit)) : ['days', 'hours', 'minutes', 'seconds']

		# has the moment been and gone?
		get isPast
			store.target ? store.clock.getTime() >= store.target.getTime() : no

		# The parts on show, in order, each with its unit and number. Past the moment it counts
		# the other way when `countUp` is set, and otherwise everything is 0.
		get parts # type: { unit: string, value: number }[]
			const target = store.target
			return store.shownUnits.map(do(unit) ({ unit, value: 0 })) unless target
			const now = store.clock
			let from = now
			let to = target
			if store.isPast
				return store.shownUnits.map(do(unit) ({ unit, value: 0 })) unless store.countUp
				from = target
				to = now
			const split = splitSpan(from, to, store.shownUnits)
			store.shownUnits.map(do(unit) ({ unit, value: split[unit] ?? 0 }))

		write: do(value)
			store.pad and value < 10 ? "0{value}" : String(value)

		# The unit's name in the reader's own language, from Intl rather than from a word list of
		# ours — and in the right form for the number beside it: '1 day' but '15 days',
		# 'Stunden' in German, '分' in Japanese. Intl writes the number and the unit together,
		# so the unit is picked back out of the parts; where that fails, the field's own name
		# ('day') stands in.
		label: do(unit, value = 2)
			const field = unit.replace(/s$/, '')
			try
				const parts = new Intl.NumberFormat(store.locale or undefined, { style: 'unit', unit: field, unitDisplay: 'long' }).formatToParts(value)
				const name = parts.filter(do(part) part.type == 'unit').map(do(part) part.value).join('').trim()
				return name if name
			catch
				no
			try
				new Intl.DisplayNames(store.locale or undefined, { type: 'dateTimeField' }).of(field) or field
			catch
				field

		# Past the moment, counting up, the numbers alone don't say which way they run — so one
		# word is added after them to say it. Only the word: the number and its unit are already
		# on screen in the reader's own language, and Intl's relative time format would write
		# all three again ("3 days ago" beside a "3" and a "days"). Which word it is comes from
		# `agoWord`, so an app that has called `setStrings` has already translated it.
		get agoText
			store.isPast and store.countUp ? store.agoWord : ''

		get isFinished
			store.isPast and !store.countUp
	}
).actions(do(store)
	{
		...storeActions(store)

		# the tag's tick
		setNow: do(time) store.now = time

		setRunning: do(on) store.running = on
	}
)

# A CountdownStore from loose values (invalid ones are dropped instead of throwing).
export const createCountdownStore = storeFactory(CountdownStore)
