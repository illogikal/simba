# All of the Calendar's styles: Spectrum's calendar CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './calendar.styles'
import { CalendarStore } from './calendar.store'
import { connectStore } from '../../lib/store-tag'
import { parseDay, addDays, toDay, todayDay } from '../../lib/calendar'
import '../../lib/press.styles'
import { strings } from '../../lib/strings'
import { Icon, createIconStore } from '../icon/icon'


export * from './calendar.store'

# Spectrum calendar: a month, with the days you can pick.
#
#   <Calendar @change=(save($1.detail.value))>
#   <Calendar range>                                    # a stretch of days
#   <Calendar multiple>                                 # several separate days
#   <Calendar min='2027-01-01' max='2027-12-31' years>  # bounded, and paged by year too
#   <Calendar disabledDays=['2027-03-17'] buttons>      # days that are shut, and the buttons
#
# Days go in and out as `YYYY-MM-DD` strings: a date on a form is a day somebody wrote down,
# not an instant, so no time and no zone travel with it.
#
# **The same grid as the DatePicker.** Both stores are composed from `CalendarCore`
# (lib/calendar-model.imba), so the month arithmetic, the bounds, the range logic and the
# cursor are one implementation — and this tag draws either of them. The picker hands it its
# own store.
#
# **Keyboard.** The grid is one tab stop, as a grid should be: tabbing in lands on the day the
# cursor is on. Arrow keys move a day or a week, Home and End go to the ends of the week,
# PageUp and PageDown turn the month (with Shift, the year), Enter and Space pick. Walking off
# the edge of the month turns the page and keeps going.
export tag Calendar
	def mount
		# A store with today already in it is a store a test can read; the tag fills it in on
		# mount rather than the store reading the clock, so a fixed one stays fixed.
		store.setToday(todayDay()) unless store.today
		storeChevronDoubleLeft = createIconStore({ name: 'ChevronDoubleLeft' })
		storeChevronLeft = createIconStore({ name: 'ChevronLeft' })
		storeChevronRight = createIconStore({ name: 'ChevronRight' })
		storeChevronDoubleRight = createIconStore({ name: 'ChevronDoubleRight' })

	get cursorDay
		store.cursorDay

	def pickDay iso
		return if store.inert or store.outOfBounds(iso)
		store.pick(iso)
		emit('change', store.detail)
		imba.commit!

	def moveCursor days
		const from = parseDay(cursorDay)
		return unless from
		const next = toDay(addDays(from, days))
		store.setCursor(next)
		imba.commit!
		focusCursor!

	# Focus follows the cursor, which is what makes the arrow keys feel like a grid rather than
	# a list of buttons.
	#
	# Twice, because a commit does not always paint before this runs. Turning the month redraws
	# every cell, and a focus call that happens first lands on the node that *was* there — which
	# then has a different day written into it a moment later. PageDown from 20 March left the
	# keyboard on 17 April: the same cell of the grid, a month on. The second pass, after the
	# frame, is the one that counts; the first keeps the ordinary case synchronous for anything
	# reading focus straight after a key.
	def focusCursor
		const put = do
			const want = store.cursorDay
			const day = $grid and $grid.querySelector("[data-day='{want}']")
			day.focus() if day and globalThis.document.activeElement != day
		put()
		globalThis.requestAnimationFrame(put) if globalThis.requestAnimationFrame

	def handleDayFocus iso
		store.setCursor(iso)
		# the keyboard previews a range too: the day the arrows are on is the day a press would
		# take, so the strip follows them the way it follows the pointer
		store.hover(iso)

	def handleKeydown e
		const shift = e.shiftKey
		if e.key == 'ArrowLeft' then (e.preventDefault!; moveCursor(-1))
		elif e.key == 'ArrowRight' then (e.preventDefault!; moveCursor(1))
		elif e.key == 'ArrowUp' then (e.preventDefault!; moveCursor(-7))
		elif e.key == 'ArrowDown' then (e.preventDefault!; moveCursor(7))
		elif e.key == 'Home' or e.key == 'End'
			e.preventDefault!
			const from = parseDay(cursorDay)
			return unless from
			const column = (from.getUTCDay() - store.weekStart + 7) % 7
			moveCursor(e.key == 'Home' ? -column : 6 - column)
		elif e.key == 'PageUp' or e.key == 'PageDown'
			e.preventDefault!
			const step = e.key == 'PageUp' ? -1 : 1
			shift ? store.stepYear(step) : store.stepMonth(step)
			imba.commit!
			focusCursor!

	def step months
		return if store.inert
		store.stepMonth(months)
		emit('month', { month: store.month })
		imba.commit!

	def stepYear years
		return if store.inert
		store.stepYear(years)
		emit('month', { month: store.month })
		imba.commit!

	def goToToday
		return if store.inert
		store.setMonth(store.today or todayDay())
		store.setCursor(store.today or todayDay())
		imba.commit!

	def clearSelection
		return if store.inert
		store.clear!
		emit('change', store.detail)
		imba.commit!

	def goToSelection
		return if store.inert
		store.goToSelection!
		imba.commit!

	def render
		<self.spectrum-Calendar-host>
			<div.spectrum-Calendar.{store.sizeClass}
				.spectrum-Calendar-host--disabled=store.disabled
				role='group'
				ariaLabel=(store.label or null)
				ariaDisabled=(store.disabled ? 'true' : null)
			>
				<div.spectrum-Calendar-header>
					if store.years
						<button.spectrum-ActionButton.spectrum-ActionButton--quiet.spectrum-Pressable.spectrum-Calendar-step
							type='button'
							disabled=(store.inert or !store.canGoBackYear)
							ariaLabel=strings.previousYear
							@click=(stepYear(-1))
						>
							<Icon store=storeChevronDoubleLeft>
					<button.spectrum-ActionButton.spectrum-ActionButton--quiet.spectrum-Pressable.spectrum-Calendar-prevMonth.spectrum-Calendar-step
						type='button'
						disabled=(store.inert or !store.canGoBack)
						ariaLabel=strings.previousMonth
						@click=(step(-1))
					>
						<Icon store=storeChevronLeft>
					# The title is one live region: a month that changed under a reader is the one
					# thing here worth saying out loud, and the year is part of the same sentence.
					# `monthLabel` is the month *and* the year, the way the reader's language writes
					# them together ("March 2027", "März 2027", "2027年3月"). Adding the year
					# again here read "März 2027 2027".
					<div.spectrum-Calendar-title ariaLive='polite'> store.monthLabel
					<button.spectrum-ActionButton.spectrum-ActionButton--quiet.spectrum-Pressable.spectrum-Calendar-nextMonth.spectrum-Calendar-step
						type='button'
						disabled=(store.inert or !store.canGoForward)
						ariaLabel=strings.nextMonth
						@click=(step(1))
					>
						<Icon store=storeChevronRight>
					if store.years
						<button.spectrum-ActionButton.spectrum-ActionButton--quiet.spectrum-Pressable.spectrum-Calendar-step
							type='button'
							disabled=(store.inert or !store.canGoForwardYear)
							ariaLabel=strings.nextYear
							@click=(stepYear(1))
						>
							<Icon store=storeChevronDoubleRight>
				<div.spectrum-Calendar-body
					@keydown=handleKeydown
					@pointerleave=(store.hover(''))
				>
					<table$grid.spectrum-Calendar-table role='grid' ariaLabel=(store.label or store.monthLabel)>
						<thead>
							<tr>
								for weekday in store.weekdays
									<th.spectrum-Calendar-dayOfWeek scope='col' abbr=weekday.long>
										<abbr title=weekday.long> weekday.short
						<tbody>
							for week in store.weeks
								<tr>
									for day in week
										<td.spectrum-Calendar-tableCell
											role='gridcell'
											ariaSelected=(day.selected ? 'true' : null)
											ariaDisabled=(day.disabled ? 'true' : null)
										>
											<span.spectrum-Calendar-date.spectrum-Calendar-day
												.is-today=day.today
												.is-selected=day.selected
												.is-disabled=day.disabled
												.is-outsideMonth=day.outside
												.is-range-selection=(day.between or day.start or day.end)
												.is-selection-start=day.start
												.is-selection-end=day.end
												role='button'
												data-day=day.iso
												tabIndex=(day.iso == cursorDay ? '0' : '-1')
												ariaLabel=day.name
												ariaDisabled=(day.disabled ? 'true' : null)
												@click=(day.disabled ? null : pickDay(day.iso))
												@keydown.enter.prevent=(day.disabled ? null : pickDay(day.iso))
												@keydown.space.prevent=(day.disabled ? null : pickDay(day.iso))
												@focus=(handleDayFocus(day.iso))
												@pointerenter=(store.hover(day.iso))
											> day.date
				if store.buttons
					<div.spectrum-Calendar-buttons>
						<button.spectrum-ActionButton.spectrum-ActionButton--quiet.spectrum-Pressable
							type='button'
							disabled=store.inert
							@click=goToToday
						>
							<span.spectrum-ActionButton-label> store.todayLabel
						<button.spectrum-ActionButton.spectrum-ActionButton--quiet.spectrum-Pressable
							type='button'
							disabled=(store.inert or !store.hasSelection)
							@click=clearSelection
						>
							<span.spectrum-ActionButton-label> store.clearLabel
						<button.spectrum-ActionButton.spectrum-ActionButton--quiet.spectrum-Pressable
							type='button'
							disabled=(store.inert or !store.hasSelection)
							@click=goToSelection
						>
							<span.spectrum-ActionButton-label> store.selectionLabel

connectStore(Calendar, CalendarStore)
