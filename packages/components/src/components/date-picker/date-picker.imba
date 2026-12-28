# All of the DatePicker's styles: Spectrum's datepicker CSS — with the calendar, the text
# field, the picker button and the popover it is built out of — copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
# the text field's and the picker button's rules first: this component's own build on them
import '../text-field/text-field.styles'
import '../picker-button/picker-button.styles'
import './date-picker.styles'
import '../../lib/press.styles'
import '../../lib/validation.styles'
import '../../lib/popover.styles'
import '../calendar/calendar.styles'
import { DatePickerStore } from './date-picker.store'
import { connectStore } from '../../lib/store-tag'
import { markFieldHelp } from '../../lib/field'
import { HelpText } from '../help-text/help-text'
import { todayDay } from '../../lib/calendar'
import { Calendar } from '../calendar/calendar'
import { Popover } from '../popover/popover'
import { PickerButton } from '../picker-button/picker-button'
import { FieldLabel } from '../field-label/field-label'

export * from './date-picker.store'

# Spectrum date picker: a field with a calendar under it, for one day or for a range. Its
# data lives in a DatePickerStore (date-picker.store.imba):
#
#   <DatePicker label='Starts' value='2027-03-01' @change=(do save($1.detail.value))>
#   <DatePicker store=booking range min='2027-01-01' max='2027-12-31'>
#   <DatePicker locale='de' size='L' quiet>
#   <DatePicker label='Departs' withTime time='09:30' required>   # a day and a time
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

	# Opening and shutting is the store's; the <Popover> in the markup does the rest — the top
	# layer, the placement, the listeners that keep the calendar under the field, and the press
	# outside that puts it away (COMPONENT_NOTES.md, batch 12).
	def openCalendar
		return if store.inert
		return if store.open
		# The calendar cannot be focused yet: the popover is shown by the render this very call
		# sets off, and a grid inside a popover that is still `display: none` takes no focus. So
		# the keyboard is put on the day the arrows are on in `handlePopover`, which the
		# popover's own toggle event drives.
		#focusCalendar = yes
		store.setOpen(yes)
		emit('open', yes)

	def closeCalendar returnFocus = yes
		return unless store.open
		store.setOpen(no)
		emit('open', no)
		$field.focus! if returnFocus

	def toggleCalendar
		store.open ? closeCalendar! : openCalendar!

	# The Calendar picks the day and tells the picker; the picker decides what that means for
	# the popover and passes the change on to the page.
	def handleCalendarChange e
		emit('change', store.detail)
		# A single day is all the calendar was open for; a range stays open for its far end, and
		# a calendar with a time under it stays open for the time.
		closeCalendar! unless store.withTime or (store.range and store.picking == 'end')

	# One of the time fields under the calendar changed. The browser's own time input does the
	# typing, the 12/24-hour question and the arrows; the store keeps the `HH:MM` it gives.
	def handleTime e, end = no
		store.setTime(e.target.value, end)
		emit('change', store.detail)

	get timeLabel
		return 'Time' unless store.range
		store.label ? "{store.label} start time" : 'Start time'

	get endTimeLabel
		store.label ? "{store.label} end time" : 'End time'

	def handleFieldKeydown e
		if e.key == 'ArrowDown' or e.key == 'Enter' or e.key == ' '
			e.preventDefault!
			openCalendar!
		elif e.key == 'Escape' and store.open
			e.preventDefault!
			closeCalendar!

	# The popover went up or came down by any route — its own Escape and press-outside
	# included — so the store follows it, and a page that mirrors `open` hears it here.
	def handlePopover e
		const open = !!e.detail
		if open and #focusCalendar
			#focusCalendar = no
			# the day the arrows are on is where the keyboard lands, which the Calendar knows
			$calendar.focusCursor() if $calendar
		return if open == store.open
		store.setOpen(open)
		emit('open', open)

	# The reader put it away: hand the field back, but only if the keyboard was in the calendar
	# — a press elsewhere on the page has already put focus where the reader wanted it.
	def handleDismiss
		$field.focus! if self.contains(document.activeElement)

	def mount
		store.setToday(todayDay()) unless store.today

	def rendered
		markFieldHelp($help, $labelRow)

	<self.spectrum-DatePicker-host
		.is-full-width=store.fullWidth
		.is-range=store.range
		.is-read-only=store.readOnly
	>
		# A required field's label carries Spectrum's asterisk, which is the FieldLabel's to draw.
		if store.label and store.required
			<FieldLabel label=store.label size=store.size required=yes forId=(self.id or '')>
				<slot name='contextualHelp' slot='contextualHelp'>
		elif store.label
			# the name and its help: no box of its own until there is help, then a row (lib/field.ts)
			<span$labelRow.isn-FieldLabel-row>
				<label$fieldLabel.spectrum-FieldLabel.spectrum-DatePicker-label for=(self.id or '')> store.label
				# a ContextualHelp the page gives the picker goes beside its name (lib/field.ts)
				<span$help.isn-FieldLabel-help>
					<slot name='contextualHelp'>
		<div$wrapper.spectrum-DatePicker.{store.sizeClass}
			.spectrum-DatePicker--quiet=store.quiet
			.spectrum-DatePicker--range=store.range
			# Spectrum's wider fields for a day and a time, which it only draws for a range; one
			# field with a time is widened by the local styles to match
			.spectrum-DatePicker--datetimeRange=(store.range and store.withTime)
			.is-with-time=store.withTime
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
					placeholder=(store.placeholder or '')
					disabled=store.disabled
					ariaLabel=(store.range ? startLabel : (store.label ? null : 'Date'))
					ariaRequired=store.ariaRequired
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
						placeholder=(store.placeholder or '')
						disabled=store.disabled
						ariaLabel=endLabel
						ariaRequired=store.ariaRequired
						ariaHasPopup='dialog'
						ariaExpanded=(store.open ? 'true' : 'false')
						ariaInvalid=store.ariaInvalid
						@click=(store.inert ? null : openFrom(yes))
						@keydown=handleFieldKeydown
					>
			<PickerButton$button.spectrum-DatePicker-pickerButton
				buttonClass='spectrum-DatePicker-button'
				size=store.size
				position='right'
				icon='calendar'
				quiet=store.quiet
				open=store.open
				invalid=store.isInvalid
				disabled=store.disabled
				focusable=no
				@click=toggleCalendar
			>
		# `card=no`: the card below is the picker's own, and a popover card around it would draw
		# a box inside a box. The calendar hangs off the whole field — both ends of a range, not
		# just the one that was pressed — so it stays put as the reader moves between them.
		<Popover$popup
				popupClass='spectrum-DatePicker-popup'
			anchor=$wrapper
			card=no
			open=store.open
			@open=handlePopover
			@dismiss=handleDismiss
		>
			<div.spectrum-Popover.is-open.spectrum-DatePicker-card
				role='dialog'
				ariaLabel=(store.accessibleValue or store.label or 'Calendar')
			>
				# The calendar is the Calendar component, handed this very store: both are built
				# from CalendarCore (lib/calendar-model.imba), so there is one grid, one set of
				# keyboard rules and one place where a range is worked out — not two that have
				# to be kept in step.
				<Calendar$calendar store=store @change=handleCalendarChange>
				# The time is the browser's own time field, drawn as a Spectrum text field: it
				# already knows the reader's 12- or 24-hour clock and how to step the hours.
				if store.withTime
					<div.spectrum-DatePicker-times>
						<div.spectrum-Textfield.spectrum-DatePicker-time.{store.textfieldSizeClass}>
							<input$time.spectrum-Textfield-input
								type='time'
								value=store.time
								disabled=store.inert
								ariaLabel=timeLabel
								@change=handleTime(e)
							>
						if store.range
							<div.spectrum-Textfield.spectrum-DatePicker-time.{store.textfieldSizeClass}>
								<input$endTime.spectrum-Textfield-input
									type='time'
									value=store.endTime
									disabled=store.inert
									ariaLabel=endTimeLabel
									@change=handleTime(e, yes)
								>
		if store.shownHelp
			<HelpText.spectrum-DatePicker-help
				label=store.shownHelp
				size=store.size
				variant=(store.isInvalid ? 'negative' : 'neutral')
				# nothing inside these draws the alert, so the words carry it
				icon=store.isInvalid
				disabled=store.disabled
			>

connectStore(DatePicker, DatePickerStore)
