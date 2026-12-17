# All of the DatePicker's styles: Spectrum's datepicker CSS — with the calendar, the text
# field, the picker button and the popover it is built out of — copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './date-picker.styles'
import '../../lib/press.styles'
import '../../lib/validation.styles'
import '../../lib/popover.styles'
import { DatePickerStore } from './date-picker.store'
import { connectStore } from '../../lib/store-tag'
import { addDays, parseDay, toDay, todayDay } from '../../lib/calendar'
import { asPopover, closePopover, isPopoverOpen, openPopover, placePopover } from '../../lib/popover'

export * from './date-picker.store'

# Spectrum date picker: a field with a calendar under it, for one day or for a range. Its
# data lives in a DatePickerStore (date-picker.store.imba):
#
#   <DatePicker label='Starts' value='2027-03-01' @change=(do save($1.detail.value))>
#   <DatePicker store=booking range min='2027-01-01' max='2027-12-31'>
#   <DatePicker locale='de' size='L' quiet>
#
# Days go in and come out as plain `YYYY-MM-DD` strings — the day somebody wrote on a form,
# with no time and no zone to lose on the way — while everything a reader sees is written by
# Intl in their own language: the month's name, the weekday letters, the first day of the
# week, and the short date in the field.
#
# The calendar is a real popover in the browser's top layer, so no parent's `overflow` can cut
# it off. It is a grid, as screen readers expect a calendar to be: the table carries
# `role='grid'`, each day is a `gridcell` whose button is named with the whole date ("Monday,
# 1 March 2027"), and one day at a time is in the tab order — the arrows walk the grid, Page
# Up and Page Down change month, Home and End jump to the ends of the week, and Escape shuts
# the calendar and hands the field back.
#
# `change` fires when a day is picked, with the day and, on a range, its far end; `open` fires
# when the calendar opens or shuts.
export tag DatePicker
	# the day the arrows are on; `cursor` on its own would be the tag's own CSS cursor
	get cursorDay
		store.cursorDay

	def focus
		$field.focus!

	def blur
		$field.blur!

	# Which end the next press sets follows the field that was pressed, so a reader can go back
	# and change just the start without starting the range again.
	def openFrom end
		store.setPicking(end)
		openCalendar!

	get startLabel
		store.label ? "{store.label} start" : 'Start date'

	get endLabel
		store.label ? "{store.label} end" : 'End date'

	def openCalendar
		return if store.inert
		store.setOpen(yes)
		openPopover($popup, do place!)
		emit('open', yes)
		focusCursor!

	def closeCalendar returnFocus = yes
		return unless store.open
		store.setOpen(no)
		closePopover($popup)
		emit('open', no)
		$field.focus! if returnFocus

	def toggleCalendar
		store.open ? closeCalendar! : openCalendar!

	# The calendar hangs off the whole field — both ends of a range, not just the one that was
	# pressed — so it stays put while the reader moves between them. The rest is lib/popover.ts.
	def place
		placePopover({ anchor: $wrapper, popup: $popup }) if $wrapper and $popup

	# Moving the cursor is also moving what a press would take, so the preview follows it —
	# which is what gives a keyboard the same sight of the range a pointer gets.
	def handleDayFocus iso
		store.setCursor(iso)
		store.hover(iso)

	# The one day in the tab order is the one the arrows are on: moving the cursor moves the
	# focus with it, which is what makes a grid walkable. The day is found by its own date
	# rather than by the tab order, which is a render behind at the moment the key is pressed.
	def focusCursor
		return unless $grid
		const cell = $grid.querySelector("[data-day='{store.cursorDay}']")
		cell and cell.focus!

	def moveCursor step
		const from = parseDay(cursorDay)
		return unless from
		store.setCursor(toDay(addDays(from, step)))
		imba.commit!
		focusCursor!

	def pickDay iso
		return if store.inert
		const was = store.detail
		store.pick(iso)
		return if was.value == store.value and was.end == store.end
		emit('change', store.detail)
		# a single day is all the calendar was open for; a range stays open for its far end
		closeCalendar! unless store.range and store.picking == 'end'

	def handleGridKeydown e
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
			store.stepMonth(e.key == 'PageUp' ? -1 : 1)
			imba.commit!
			focusCursor!
		elif e.key == 'Escape'
			e.preventDefault!
			closeCalendar!

	def handleFieldKeydown e
		if e.key == 'ArrowDown' or e.key == 'Enter' or e.key == ' '
			e.preventDefault!
			openCalendar!
		elif e.key == 'Escape' and store.open
			e.preventDefault!
			closeCalendar!

	def handleOutside e
		return unless store.open
		closeCalendar(no) unless self.contains(e.target)

	def mount
		asPopover($popup)
		store.setToday(todayDay()) unless store.today
		#reposition = do place! if store.open
		window.addEventListener('resize', #reposition)
		window.addEventListener('scroll', #reposition, { capture: yes, passive: yes })
		#outside = do(e) handleOutside(e)
		document.addEventListener('pointerdown', #outside, yes)

	def unmount
		window.removeEventListener('resize', #reposition)
		window.removeEventListener('scroll', #reposition, { capture: yes })
		document.removeEventListener('pointerdown', #outside, yes)

	def rendered
		return unless self.isConnected
		if store.open and !isPopoverOpen($popup) then openCalendar!
		elif !store.open and isPopoverOpen($popup) then closeCalendar(no)
		place! if store.open

	<self.isn-DatePicker
		.is-full-width=store.fullWidth
		.is-range=store.range
		.is-read-only=store.readOnly
	>
		if store.label
			<label.spectrum-FieldLabel.isn-DatePicker-label for=(self.id or null)> store.label
		<div$wrapper.spectrum-DatePicker.{store.sizeClass}
			.spectrum-DatePicker--quiet=store.quiet
			.spectrum-DatePicker--range=store.range
			.is-open=store.open
			.is-valid=store.isValid
			.is-invalid=store.isInvalid
			.is-disabled=store.disabled
		>
			# A range is two fields with a dash between them, as Spectrum has it: one date and
			# another date are two things a reader reads separately, and one field holding
			# "10/03/2027 – 17/03/2027" is a line of text that runs out of room. Pressing
			# either field says which end the next day picked belongs to.
			<div.spectrum-Textfield.spectrum-DatePicker-textfield.{store.textfieldSizeClass}
				.spectrum-Textfield--quiet=store.quiet
				.is-valid=store.isValid
				.is-invalid=store.isInvalid
				.is-disabled=store.disabled
			>
				# The field is read by the calendar, not typed in: a date typed by hand is a
				# parser's worth of guessing at what 03/04 means, and the calendar is right
				# there. It is still a real input, so it is reached by Tab and named by the
				# label, and it says what it holds in words.
				# `role='combobox'` rather than a plain text box: that is the role that may say it
				# has a dialog and whether that dialog is open, which is what this field does.
				# Spectrum puts the start and end classes on the inputs themselves: they drop the
				# border between the two fields, so a range reads as one box with a dash in it.
				<input$field.spectrum-Textfield-input.spectrum-DatePicker-input
					.spectrum-DatePicker-startField=store.range
					type='text'
					role='combobox'
					readOnly=yes
					value=(store.range ? store.startText : store.fieldText)
					placeholder=(store.placeholder or null)
					disabled=store.disabled
					ariaLabel=(store.range ? startLabel : (store.label ? null : 'Date'))
					ariaHasPopup='dialog'
					ariaExpanded=(store.open ? 'true' : 'false')
					ariaInvalid=store.ariaInvalid
					@click=(store.inert ? null : openFrom(no))
					@keydown=handleFieldKeydown
				>
			if store.range
				<span.spectrum-DatePicker-rangeDash ariaHidden='true'>
				<div.spectrum-Textfield.spectrum-DatePicker-textfield.{store.textfieldSizeClass}
					.spectrum-Textfield--quiet=store.quiet
					.is-valid=store.isValid
					.is-invalid=store.isInvalid
					.is-disabled=store.disabled
				>
					<input$endField.spectrum-Textfield-input.spectrum-DatePicker-input.spectrum-DatePicker-endField
						type='text'
						role='combobox'
						readOnly=yes
						value=store.endText
						placeholder=(store.placeholder or null)
						disabled=store.disabled
						ariaLabel=endLabel
						ariaHasPopup='dialog'
						ariaExpanded=(store.open ? 'true' : 'false')
						ariaInvalid=store.ariaInvalid
						@click=(store.inert ? null : openFrom(yes))
						@keydown=handleFieldKeydown
					>
			<button$button.spectrum-PickerButton.isn-Pressable.spectrum-PickerButton--right.spectrum-PickerButton--uiicononly.spectrum-DatePicker-button.{store.buttonSizeClass}
				.spectrum-PickerButton--quiet=store.quiet
				.is-open=store.open
				.is-invalid=store.isInvalid
				type='button'
				tabIndex='-1'
				disabled=store.disabled
				ariaHidden='true'
				@click=toggleCalendar
			>
				<div.spectrum-PickerButton-fill>
					<svg.spectrum-PickerButton-icon.isn-DatePicker-calendarMark
						viewBox='0 0 18 18'
						fill='none'
						stroke='currentColor'
						stroke-width='1.4'
						stroke-linecap='round'
						focusable='false'
						aria-hidden='true'
					>
						<rect x='2.5' y='3.5' width='13' height='12' rx='1.5'>
						<path d='M2.5 7h13M6 2.5v2M12 2.5v2'>
		<div$popup.isn-Popup.isn-Popup--bare.isn-DatePicker-popup @keydown=handleGridKeydown>
			<div.spectrum-Popover.is-open.isn-DatePicker-card
				role='dialog'
				ariaLabel=(store.accessibleValue or store.label or 'Calendar')
			>
				<div.spectrum-Calendar.spectrum-Calendar--padded>
					<div.spectrum-Calendar-header>
						<div$title.spectrum-Calendar-title role='heading' ariaLive='polite'> store.monthLabel
						<button.spectrum-Calendar-prevMonth.isn-Pressable.spectrum-ActionButton.spectrum-ActionButton--quiet.isn-DatePicker-step
							type='button'
							disabled=!store.canGoBack
							ariaLabel='Previous month'
							@click=(store.stepMonth(-1))
						>
							<svg.isn-DatePicker-stepMark viewBox='0 0 10 10' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' focusable='false' aria-hidden='true'>
								<path d='M6 2.5L3.5 5 6 7.5'>
						<button.spectrum-Calendar-nextMonth.isn-Pressable.spectrum-ActionButton.spectrum-ActionButton--quiet.isn-DatePicker-step
							type='button'
							disabled=!store.canGoForward
							ariaLabel='Next month'
							@click=(store.stepMonth(1))
						>
							<svg.isn-DatePicker-stepMark viewBox='0 0 10 10' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' focusable='false' aria-hidden='true'>
								<path d='M4 2.5L6.5 5 4 7.5'>
					# the proposed range follows the pointer across the grid and stops at its edge
					<div.spectrum-Calendar-body @pointerleave=(store.hover(''))>
						<table$grid.spectrum-Calendar-table role='grid' ariaLabel=store.monthLabel>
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
												<span.spectrum-Calendar-date.isn-DatePicker-day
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
													# the keyboard previews too: the day the arrows are on is the day a press
													# would take, so the strip follows them the way it follows the pointer
													@focus=(handleDayFocus(day.iso))
													@pointerenter=(store.hover(day.iso))
												> day.date

connectStore(DatePicker, DatePickerStore)
