# All of the TimeField's styles: its own rules, plus the text field's, which it is built on.
import './time-field.styles'
# the rows of the list are real buttons, so they press like every other button of ours
import '../../lib/press.styles'
import '../text-field/text-field.styles'
import { TimeFieldStore } from './time-field.store'
import { connectStore } from '../../lib/store-tag'
import { TextField } from '../text-field/text-field'
import { ClearButton } from '../clear-button/clear-button'
import { Popover, createPopoverStore } from '../popover/popover'

export * from './time-field.store'

let fields = 0

# A time of day, built the way the SpacingField and the ColorField are: a TextField with a list
# behind it. All of its data lives in a TimeFieldStore (time-field.store.imba).
#
#   <TimeField label='Starts' value='09:30'>
#   <TimeField label='Opening hours' min='09:00' max='17:30' step=15>
#   <TimeField label='Abfahrt' locale='de' @change=(do save($1.detail.value))>
#
# **It is typed into first.** A time is quicker to type than to find, and the field takes it
# the ways people write one — `14:30`, `1430`, `2pm`, `2:30 p.m.`, `9h30` — and shows it back
# the reader's own way once they leave the field. The list behind it is for picking from the
# times there are, every `step` minutes between `min` and `max`, and opens at the one nearest
# the field's time. The arrow keys move the time a step at a time without opening anything.
#
# `value` is `HH:MM` on a 24-hour clock whatever the reader sees, which is what a form sends
# and what the browser's own time input uses. (The DatePicker's time, under its calendar, is
# that browser input: a time beside a calendar is one more field in a card, where this one is a
# field of its own.)
#
# `change` fires when a time is settled — picked, stepped to, or typed and left — with
# `{ value, text }`; `input` as it is typed; `open` when the list goes up or comes down.
export tag TimeField
	#listId = "spectrum-TimeField-list-{++fields}"
	# whether the list has been scrolled to its time since it last opened
	#scrolled = no

	get input
		$field ? $field.querySelector('input') : null

	def emitChange
		emit('change', store.detail)

	def handleInput e
		e.stopPropagation!
		store.type(e.target.value)
		emit('input', store.detail)

	def handleChange e
		e.stopPropagation!
		store.settle!
		emitChange!

	def handleClear e
		e.stopPropagation!
		store.clear!
		emitChange!
		input.focus! if input

	def setOpen open
		return if store.open == open
		store.set('open', open)
		#scrolled = no
		emit('open', { open: open })

	def togglePicker e
		e.stopPropagation!
		setOpen(!store.open) if store.pickable

	def handlePopover e
		setOpen(!!e.detail) if store.open != !!e.detail

	def handleDismiss
		setOpen(no)

	def handleKeydown e
		if e.key == 'Escape' and store.open
			e.stopPropagation!
			setOpen(no)
			input.focus! if input
			return
		return unless store.pickable
		# Alt+Down opens the list, as it does on a select; Up and Down on their own move the time
		if e.key == 'ArrowDown' and e.altKey
			e.preventDefault!
			setOpen(yes)
		elif (e.key == 'ArrowUp' or e.key == 'ArrowDown') and !store.open
			e.preventDefault!
			store.stepBy(e.key == 'ArrowUp' ? 1 : -1)
			emitChange!
		elif e.key == 'Enter' and !store.open
			store.settle!
			emitChange!

	def pick time
		store.pick(time)
		emitChange!
		emit('open', { open: no })
		input.focus! if input

	# Made once and kept: a getter calling `createPopoverStore` would hand back a new store on
	# every read and lose what the popover works out for itself (SpacingField has the same).
	#popover = createPopoverStore({ alignment: 'start', matchWidth: yes, card: no })

	get popoverStore
		#popover.update({ open: store.open })
		#popover

	def rendered
		# The field is a combobox: it says it has a list, whether the list is up, and which one.
		# TextField has no props for these, so they go on its input once it is drawn. Written as
		# attributes and taken off again, because `null` written as a property reads "null".
		const field = input
		if field
			field.setAttribute('role', 'combobox')
			field.setAttribute('aria-haspopup', 'listbox')
			field.setAttribute('aria-expanded', store.open ? 'true' : 'false')
			field.setAttribute('autocomplete', 'off')
			if store.pickable
				field.setAttribute('aria-controls', #listId)
			else
				field.removeAttribute('aria-controls')
		# The list opens at the field's time, not at midnight, with it in the middle so the times
		# either side of it show too. The card is what scrolls; `scrollIntoView` would scroll the
		# page under it as well.
		if store.open and !#scrolled and $list
			const row = $list.querySelector('.is-picked') or $list.children[store.nearestRow]
			const card = $list.parentElement
			if row and card and card.clientHeight
				card.scrollTop = row.offsetTop - card.offsetTop - (card.clientHeight - row.offsetHeight) / 2
				#scrolled = yes

	def render
		<self.spectrum-TimeField-host
			.is-full-width=store.fullWidth
			.is-open=store.open
			@keydown=handleKeydown
		>
			<div$wrapper.spectrum-TimeField.{store.sizeClass} .has-clear=store.showsClear>
				<TextField$field.spectrum-TimeField-field
					value=store.shownText
					label=store.label
					placeholder=store.placeholder
					size=store.size
					quiet=store.quiet
					sideLabel=store.sideLabel
					fullWidth=store.fullWidth
					disabled=store.disabled
					readOnly=store.readOnly
					required=store.required
					validation=store.validationNow
					helpText=store.helpText
					errorText=store.errorText
					autoComplete='off'
					@input=handleInput
					@change=handleChange
					@click.if(store.pickable)=togglePicker
				>
					# One row at the end of the field, as on the spacing field. The slot takes
					# elements, not conditions, so the row is always there and the cross is in it.
					<div.spectrum-TimeField-end slot='end'>
						if store.showsClear
							<ClearButton$clear.spectrum-TimeField-clear
								label='Clear the time'
								size=store.endSize
								@click.stop=handleClear
							>
				# The form gets `HH:MM` whatever the reader sees: the text box holds their writing,
				# so the value goes in a hidden input of its own under the field's name.
				if store.name
					<input type='hidden' name=store.name value=store.value>
			if store.pickable
				<Popover$popup
					anchor=$field
					store=popoverStore
					@open=handlePopover
					@dismiss=handleDismiss
				>
					# The card is put in the top layer, outside this tag, so Escape is listened for
					# on it as well, or the list could only be shut with the mouse.
					<div.spectrum-Popover.is-open.spectrum-TimeField-card @keydown=handleKeydown>
						<div$list.spectrum-TimeField-list
							id=#listId
							role='listbox'
							ariaLabel=(store.label or 'Times')
						>
							for row in store.rows
								<button.spectrum-TimeField-row.spectrum-Pressable
									type='button'
									role='option'
									ariaSelected=(row.value == store.value ? 'true' : 'false')
									.is-picked=(row.value == store.value)
									@click.stop=pick(row.value)
								> row.label

connectStore(TimeField, TimeFieldStore)
