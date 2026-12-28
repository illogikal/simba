# All of the ComboBox's styles: Spectrum's combobox CSS — with the text field, the picker
# button, the menu and the popover it is built out of — copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
# the text field's and the picker button's rules first: this component's own build on them
import '../text-field/text-field.styles'
import '../picker-button/picker-button.styles'
import './combo-box.styles'
import '../../lib/press.styles'
import '../../lib/validation.styles'
import '../../lib/popover.styles'
import { ComboBoxStore } from './combo-box.store'
import { connectStore } from '../../lib/store-tag'
import { markFieldHelp } from '../../lib/field'
import { HelpText } from '../help-text/help-text'
import { Menu, MenuItem, MenuSection } from '../menu/menu'
import { Popover } from '../popover/popover'
import { PickerButton } from '../picker-button/picker-button'
import { ProgressCircle } from '../progress-circle/progress-circle'
import { Icon } from '../icon/icon'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './combo-box.store'

# Spectrum combo box: a text field with a list under it, for picking one of many when typing
# the first letters is quicker than scrolling. Its data lives in a ComboBoxStore
# (combo-box.store.imba):
#
#   <ComboBox label='Country' options=countries @change=(do pick($1.detail.value))>
#   <ComboBox store=picker filter='starts' size='L'>
#   <ComboBox options='gb=United Kingdom,fr=France,de=Germany!' loading>
#   <ComboBox label='Country' sideLabel>         # the label beside the field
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
# A combo box needs an id of its own for the same reason a text field does: its label has to point
# at the *input*, not at the host element. `for` pointing at the host names nothing — the host is
# not a labelable element — and a page that gave no `id` had `for=""`, which names nothing either.
# Either way the input went unnamed whenever a label was set, because `ariaLabel` below stands down
# as soon as there is one.
let nextComboBoxId = 0

export tag ComboBox
	#inputId = "simba-combobox-{++nextComboBoxId}"

	get inputId
		self.id ? "{self.id}-input" : #inputId

	get rows
		store.shown

	def focus
		$input.focus!

	def blur
		$input.blur!

	# Opening and shutting is the store's; the <Popover> in the markup follows `store.open` and
	# does the rest — the top layer, the placement, the listeners that keep the list under the
	# field through a resize or a scroll, and the press outside (COMPONENT_NOTES.md, batch 12).
	def openList
		return if store.inert or store.isEmpty
		return if store.open
		store.setOpen(yes)
		emit('open', yes)

	def closeList
		const wasOpen = store.open
		store.setOpen(no)
		emit('open', no) if wasOpen

	# The popover put itself away — Escape, a press elsewhere, Tab — so the store follows it.
	def handlePopover e
		const open = !!e.detail
		return if open == store.open
		store.setOpen(open)
		emit('open', open)

	# ...and hands the field back, so the keyboard is where the reader left it.
	def handleDismiss
		$input.focus! if self.contains(document.activeElement) or document.activeElement == document.body

	# Keep the row the keyboard is on in view, without scrolling the page under it. The rows
	# are asked for by class rather than taken as the list's children: the list is a <Menu>,
	# and anything else it holds — a divider, a heading — would put the count out.
	def revealActive
		return unless $list
		const row = $list.querySelectorAll('.spectrum-Menu-item')[store.activeAt]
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

	def mount
		# a field that is handed a value starts showing it; a multiple shows its summary
		store.setText(store.selectedLabel) if store.value and !store.text and !store.multiple

	def rendered
		markFieldHelp($help, $labelRow)
		# `aria-activedescendant` has no DOM property to write it through, so it goes on as an
		# attribute — and comes off again, rather than being written as the text "null".
		if activeId
			$input.setAttribute('aria-activedescendant', activeId)
		else
			$input.removeAttribute('aria-activedescendant')

	# the row the arrows are on is named rather than focused: focus stays in the field
	get activeId
		store.activeAt >= 0 ? "{self.id or 'combobox'}-row-{store.activeAt}" : null

	<self.spectrum-ComboBox-host
		.is-full-width=store.fullWidth
		.is-side-label=(store.sideLabel and !!store.label)
	>
		if store.label
			# the name and its help: no box of its own until there is help, then a row (lib/field.ts)
			<span$labelRow.isn-FieldLabel-row>
				<label$fieldLabel.spectrum-FieldLabel.spectrum-ComboBox-label
					.spectrum-FieldLabel--left=store.sideLabel
					.{"spectrum-FieldLabel--size{store.size}"}
					for=inputId
				> store.label
				# a ContextualHelp the page gives the combo box goes beside its name (lib/field.ts)
				<span$help.isn-FieldLabel-help>
					<slot name='contextualHelp'>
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
				.spectrum-ComboBox-textfield--icon=!!store.fieldIcon
				.is-valid=store.isValid
				.is-invalid=store.isInvalid
				.is-disabled=store.disabled
			>
				# the field's own icon, before the text (the input makes room for it)
				if store.fieldIcon
					<Icon.spectrum-ComboBox-icon name=store.fieldIcon size='S' decorative=yes>
				# Spectrum's own field marks: its Checkmark UI icon when a page says the value
				# is good, its workflow alert when it says it isn't.
				if store.isValid
					<svg.spectrum-Textfield-validationIcon.spectrum-ComboBox-validationIcon.spectrum-UIIcon.spectrum-UIIcon-Checkmark100
						viewBox=uiIconBox('Checkmark100')
						focusable='false'
						aria-hidden='true'
					>
						for part in uiIcon('Checkmark100')
							<path d=part.d transform=part.transform
								.spectrum-UIIcon--medium=(part.scale == 'medium')
								.spectrum-UIIcon--large=(part.scale == 'large')
							>
				elif store.isInvalid
					<Icon.spectrum-Textfield-validationIcon.spectrum-ComboBox-validationIcon
						name='AlertTriangle'
						size='S'
						decorative=yes
					>
				<input$input.spectrum-Textfield-input.spectrum-Combobox-input
					id=inputId
					type='text'
					name=(store.name or '')
					autocomplete=(store.autoComplete or 'off')
					role='combobox'
					value=(store.multiple ? (store.text or store.summary) : store.text)
					placeholder=(store.placeholder or '')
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
				# than on the ProgressCircle itself: our `.spectrum-ProgressCircle` carries the same
				# specificity and would win on order, leaving it `position: relative` and
				# shunted off the side of the field.
				if store.loading
					<span.spectrum-Combobox-progress-circle.spectrum-ComboBox-spinner>
						<ProgressCircle size='S' indeterminate=yes>
			<PickerButton$button.spectrum-ComboBox-button
				buttonClass='spectrum-Combobox-button'
				size=store.size
				position='right'
				icon='chevron'
				quiet=store.quiet
				open=store.open
				invalid=store.isInvalid
				disabled=store.disabled
				focusable=no
				@click=handleButton
			>
		# The list is a <Popover> with `card=no`: the card below is the combo box's own, and a
		# second one around it would draw a box inside a box.
		<Popover$popup
				popupClass='spectrum-ComboBox-popup'
			anchor=$field
			matchWidth=yes
			card=no
			open=store.open
			@open=handlePopover
			@dismiss=handleDismiss
		>
			<div.spectrum-Popover.is-open.spectrum-ComboBox-card>
				<Menu$list
					role='listbox'
					selection=(store.multiple ? 'multiple' : 'single')
					label=(store.label or 'Options')
					roving=no
				>
					# Grouped or not, the rows are the same rows: `groups` carries each one's place in
					# the list, so the keyboard counts and the row ids do not change when headings
					# appear.
					#
					# The two branches exist because a list with no headings is one nameless group,
					# and wrapping that in a <MenuSection> put an empty section element inside every
					# combo box in the library. Invisible, but real DOM, and it changed the layout
					# snapshot of a component for a feature its lists do not use.
					if store.hasSections
						for group in store.groups
							<MenuSection heading=group.name key=group.name>
								for row in group.rows
									<MenuItem
										label=row.item.label
										value=row.item.value
										icon=store.rowIcon(row.item.value)
										itemRole='option'
										selected=store.isPicked(row.item.value)
										focused=(row.index == store.activeAt)
										disabled=row.item.disabled
										id="{self.id or 'combobox'}-row-{row.index}"
										@pointerdown.prevent=(pick(row.item))
									>
					else
						for item, index in store.shown
							<MenuItem
								label=item.label
								value=item.value
								icon=store.rowIcon(item.value)
								itemRole='option'
								selected=store.isPicked(item.value)
								focused=(index == store.activeAt)
								disabled=item.disabled
								id="{self.id or 'combobox'}-row-{index}"
								@pointerdown.prevent=(pick(item))
							>
		if store.shownHelp
			<HelpText.spectrum-ComboBox-help
				label=store.shownHelp
				size=store.size
				variant=(store.isInvalid ? 'negative' : 'neutral')
				disabled=store.disabled
			>

connectStore(ComboBox, ComboBoxStore, ['text'])
