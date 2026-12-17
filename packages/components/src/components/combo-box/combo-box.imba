# All of the ComboBox's styles: Spectrum's combobox CSS — with the text field, the picker
# button, the menu and the popover it is built out of — copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './combo-box.styles'
import '../../lib/press.styles'
import '../../lib/validation.styles'
import '../../lib/popover.styles'
import { ComboBoxStore } from './combo-box.store'
import { connectStore } from '../../lib/store-tag'
import { asPopover, closePopover, isPopoverOpen, openPopover, placePopover } from '../../lib/popover'
import { ProgressCircle } from '../progress-circle/progress-circle'

export * from './combo-box.store'

# Spectrum combo box: a text field with a list under it, for picking one of many when typing
# the first letters is quicker than scrolling. Its data lives in a ComboBoxStore
# (combo-box.store.imba):
#
#   <ComboBox label='Country' options=countries @change=(do pick($1.detail.value))>
#   <ComboBox store=picker filter='starts' size='L'>
#   <ComboBox options='gb=United Kingdom,fr=France,de=Germany!' loading>
#
# Options are given as one string — a line or a comma each, `value=Label` where the value
# differs from the label, ending in `!` for a row that cannot be picked — so a page can write
# them in markup without building an array.
#
# With `multiple`, rows tick rather than close the list: `values` holds everything picked, in
# the order the options are written, the field reads "3 selected" once there is more than one
# to name, and `change` carries the whole list, so a page never has to work out what moved.
#
# The list is a real popover in the browser's top layer, placed under the field (or above it,
# with no room below), so no parent's `overflow` can cut it off. Picking is the combo box
# pattern screen readers expect: the input carries `role='combobox'`, the list `role='listbox'`
# with `aria-selected` rows, and the row the arrow keys are on is named by
# `aria-activedescendant` — focus never leaves the field, which is what lets typing carry on.
#
# `input` fires as the field is typed in, `change` when a row is picked, and `open` when the
# list opens or shuts.
export tag ComboBox
	get rows
		store.shown

	def focus
		$input.focus!

	def blur
		$input.blur!

	def openList
		return if store.inert or store.isEmpty
		store.setOpen(yes)
		openPopover($popup, do place!)
		emit('open', yes)

	# Not guarded on `store.open`: picking a row shuts the list in the store, and the popover
	# itself still has to be told. The event is sent only when something actually changed.
	def closeList
		const wasOpen = store.open or isPopoverOpen($popup)
		store.setOpen(no)
		closePopover($popup)
		emit('open', no) if wasOpen

	# The list hangs off the field and is exactly as wide as it, so the two read as one control.
	# The rest is lib/popover.ts.
	def place
		placePopover({ anchor: $field, popup: $popup, matchWidth: yes }) if $field and $popup

	# Keep the row the keyboard is on in view, without scrolling the page under it.
	def revealActive
		return unless $list
		const row = $list.children[store.activeAt]
		row and row.scrollIntoView and row.scrollIntoView({ block: 'nearest' })

	# Typing puts the keyboard on the first row that can be picked, so Enter takes what the
	# field is pointing at rather than nothing — the thing a combo box is for.
	def handleInput e
		return if store.inert
		store.setText(e.target.value)
		if store.isEmpty
			closeList!
		else
			openList!
			store.highlightFirst!
			revealActive!
		emit('input', { text: store.text })

	def pick item
		return unless item and !item.disabled
		store.select(item.value)
		if store.multiple
			# the field goes back to being a summary of what has been picked
			revealActive!
		else
			closeList!
		emit('change', store.detail)

	def handleKeydown e
		return if store.inert
		if e.key == 'ArrowDown' or e.key == 'ArrowUp'
			e.preventDefault!
			openList! unless store.open
			store.moveActive(e.key == 'ArrowDown' ? 1 : -1)
			revealActive!
		elif e.key == 'Enter'
			return unless store.open and store.activeItem
			e.preventDefault!
			pick(store.activeItem)
		elif e.key == 'Escape'
			return unless store.open
			e.preventDefault!
			closeList!
		elif e.key == 'Home' or e.key == 'End'
			return unless store.open
			e.preventDefault!
			store.setActive(e.key == 'Home' ? -1 : store.shown.length)
			store.moveActive(e.key == 'Home' ? 1 : -1)
			revealActive!
		elif e.key == 'Tab'
			# the list is not part of the tab order: tabbing on shuts it
			closeList!

	# The button opens and shuts the list and hands the field back, the way a picker does.
	def handleButton
		return if store.inert
		if store.open then closeList! else openList!
		$input.focus!

	# A press anywhere outside shuts the list. It is pointerdown rather than click: a press
	# that starts outside has already left.
	def handleOutside e
		return unless store.open
		closeList! unless self.contains(e.target)

	def mount
		asPopover($popup)
		#reposition = do place! if store.open
		window.addEventListener('resize', #reposition)
		window.addEventListener('scroll', #reposition, { capture: yes, passive: yes })
		#outside = do(e) handleOutside(e)
		document.addEventListener('pointerdown', #outside, yes)
		# a field that is handed a value starts showing it; a multiple shows its summary
		store.setText(store.selectedLabel) if store.value and !store.text and !store.multiple

	def unmount
		window.removeEventListener('resize', #reposition)
		window.removeEventListener('scroll', #reposition, { capture: yes })
		document.removeEventListener('pointerdown', #outside, yes)

	def rendered
		# `aria-activedescendant` has no DOM property to write it through, so it goes on as an
		# attribute — and comes off again, rather than being written as the text "null".
		if activeId
			$input.setAttribute('aria-activedescendant', activeId)
		else
			$input.removeAttribute('aria-activedescendant')
		return unless self.isConnected
		# a page can open the list through the store as well as through the field
		if store.open and !isPopoverOpen($popup) then openList!
		elif !store.open and isPopoverOpen($popup) then closeList!
		place! if store.open

	# the row the arrows are on is named rather than focused: focus stays in the field
	get activeId
		store.activeAt >= 0 ? "{self.id or 'combobox'}-row-{store.activeAt}" : null

	<self.isn-ComboBox
		.is-full-width=store.fullWidth
	>
		if store.label
			<label$fieldLabel.spectrum-FieldLabel.isn-ComboBox-label for=(self.id or null)> store.label
		<div$field.spectrum-Combobox.{store.sizeClass}
			.spectrum-Combobox--quiet=store.quiet
			.is-open=store.open
			.is-valid=store.isValid
			.is-invalid=store.isInvalid
			.is-disabled=store.disabled
			.is-loading=store.loading
		>
			<div.spectrum-Textfield.spectrum-Combobox-textfield.{store.textfieldSizeClass}
				.spectrum-Textfield--quiet=store.quiet
				.is-valid=store.isValid
				.is-invalid=store.isInvalid
				.is-disabled=store.disabled
			>
				# Spectrum's own field icons: a checkmark when a page says the value is good, an
				# alert when it says it isn't. Both are drawn here rather than fetched, like
				# every other mark in simba.
				if store.isValid or store.isInvalid
					<svg.spectrum-Textfield-validationIcon.isn-ComboBox-validationIcon
						viewBox='0 0 12 12'
						fill='none'
						stroke='currentColor'
						stroke-width='1.6'
						stroke-linecap='round'
						stroke-linejoin='round'
						focusable='false'
						aria-hidden='true'
					>
						if store.isValid
							<path d='M2.5 6.5L5 9l4.5-6'>
						else
							<path d='M6 2.5v4.2M6 9.3v.2'>
				<input$input.spectrum-Textfield-input.spectrum-Combobox-input
					type='text'
					role='combobox'
					autocomplete='off'
					value=(store.multiple ? (store.text or store.summary) : store.text)
					placeholder=(store.placeholder or null)
					disabled=store.disabled
					readOnly=store.readOnly
					ariaLabel=(store.label ? null : 'Combo box')
					ariaExpanded=(store.open ? 'true' : 'false')
					ariaAutoComplete=(store.filter == 'none' ? 'none' : 'list')
					ariaInvalid=store.ariaInvalid
					@input=handleInput
					@keydown=handleKeydown
				>
				# The spinner is placed by Spectrum's own rule, which lands on a wrapper rather
				# than on the ProgressCircle itself: our `.isn-ProgressCircle` carries the same
				# specificity and would win on order, leaving it `position: relative` and
				# shunted off the side of the field.
				if store.loading
					<span.spectrum-Combobox-progress-circle.isn-ComboBox-spinner>
						<ProgressCircle size='S' indeterminate=yes>
			<button$button.spectrum-PickerButton.isn-Pressable.spectrum-PickerButton--right.spectrum-PickerButton--uiicononly.spectrum-Combobox-button.{store.buttonSizeClass}
				.spectrum-PickerButton--quiet=store.quiet
				.is-open=store.open
				.is-invalid=store.isInvalid
				type='button'
				tabIndex='-1'
				disabled=store.disabled
				ariaHidden='true'
				@click=handleButton
			>
				<div.spectrum-PickerButton-fill>
					<svg.spectrum-PickerButton-icon.isn-ComboBox-chevron
						viewBox='0 0 10 10'
						fill='none'
						stroke='currentColor'
						stroke-width='1.5'
						stroke-linecap='round'
						stroke-linejoin='round'
						focusable='false'
						aria-hidden='true'
					>
						<path d='M2.5 4L5 6.5 7.5 4'>
		<div$popup.isn-Popup.isn-Popup--bare.isn-ComboBox-popup>
			<div.spectrum-Popover.is-open.isn-ComboBox-card>
				<ul$list.spectrum-Menu
					.is-selectable=store.multiple
					role='listbox'
					ariaMultiSelectable=(store.multiple ? 'true' : null)
					ariaLabel=(store.label or 'Options')
				>
					for item, index in rows
						<li.spectrum-Menu-item
							.is-selected=store.isPicked(item.value)
							.is-focused=(index == store.activeAt)
							.is-disabled=item.disabled
							id="{self.id or 'combobox'}-row-{index}"
							role='option'
							ariaSelected=(store.isPicked(item.value) ? 'true' : 'false')
							ariaDisabled=(item.disabled ? 'true' : null)
							@pointerdown.prevent=(pick(item))
						>
							<span.spectrum-Menu-itemLabel> item.label
							# the tick Spectrum puts on a chosen row in a list you can pick
							# several from; drawn here, like every other mark in simba
							if store.multiple and store.isPicked(item.value)
								<svg.spectrum-Menu-checkmark.isn-ComboBox-tick
									viewBox='0 0 12 12'
									fill='none'
									stroke='currentColor'
									stroke-width='1.6'
									stroke-linecap='round'
									stroke-linejoin='round'
									focusable='false'
									aria-hidden='true'
								>
									<path d='M2.5 6.5L5 9l4.5-6'>

connectStore(ComboBox, ComboBoxStore)
