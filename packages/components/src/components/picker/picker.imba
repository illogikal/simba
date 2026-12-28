# All of the Picker's styles: Spectrum's picker CSS, copied into Imba by `bun run styles`, and
# the tag's own rules in the file's "Local styles" section. The list inside it is a <Menu> and
# the card around that a <Popover>; the button form is a <PickerButton>. Each brings its own.
import './picker.styles'
import '../../lib/press.styles'
import '../../lib/validation.styles'
import { PickerStore } from './picker.store'
import { connectStore } from '../../lib/store-tag'
import { markFieldHelp } from '../../lib/field'
import { HelpText } from '../help-text/help-text'
import { Icon } from '../icon/icon'
import { Loading } from '../loading/loading'
import { Menu, MenuItem } from '../menu/menu'
import { PickerButton } from '../picker-button/picker-button'
import { Popover } from '../popover/popover'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './picker.store'

# Spectrum picker: a button that says what is picked and opens a list of what else there is.
# Its data lives in a PickerStore (picker.store.imba):
#
#   <Picker label='Country' options='gb=United Kingdom,fr=France' @change=(do save($1.detail.value))>
#   <Picker store=food multiple selectedWord='foods' allSelector allSelectorText='Everything'>
#   <Picker options=sizes asButton iconOnly icon='Settings' direction='left' buttonRounded>
#   <Picker store=plan loading>                       # the rows are on their way
#
# Options are given as one string — a line or a comma each, `value=Label` where the value
# differs from the label, ending in `!` for a row that cannot be picked — the same as a
# ComboBox's, because the two are the same list with and without a field to type in.
#
# Two shapes: a field of its own, which is what `<Picker>` draws, and `asButton`, which draws
# Spectrum's picker button with this list under it — the shape for a toolbar or the end of
# somebody else's field, where `direction`, `buttonRounded`, `icon` and `iconOnly` apply.
#
# `multiple` keeps its answer in `values` rather than `value`, so a page can move between the
# two forms without losing either. The button then names one row, counts multiple ("3 selected",
# or `selectedWord` of your own), and shows `allSelectorText` when `allSelector` is on and
# nothing is picked — which is how a filter says it is not filtering.
#
# A picker is a `listbox` the button owns: the button carries `aria-haspopup` and
# `aria-expanded`, the rows are options with `aria-selected`, and the list is a real popover in
# the top layer, so no parent's `overflow` can cut it off.
#
# Keyboard: Enter, Space, Down or Up on the button opens the list and lands on the row that is
# picked (or the first that can be); the arrow keys walk the rows and wrap, skipping the rows
# that cannot be picked and scrolling a long list as they go; Home and End jump to the ends;
# Enter or Space picks; Escape or Tab shuts it and hands the button back. Typing a letter jumps
# to the next row that starts with it, the way a native select does.
# Each picker's label and button need ids of their own, for the button to say which label is its
# name. Without them the label was text beside the field that named nothing, and the button was
# read out by its value alone: "Light", where "Theme, Light" was meant.
let nextPickerId = 0

export tag Picker
	#pickerId = "simba-picker-{++nextPickerId}"

	# The page's id when it gave one, this instance's otherwise.
	get fieldId
		self.id ? "{self.id}-button" : "{#pickerId}-button"

	get labelId
		self.id ? "{self.id}-label" : "{#pickerId}-label"

	# how far the list sits from the button, matching Spectrum's own popover offset
	static GAP = 6

	# The two shapes have refs of their own rather than sharing one. Two branches of an `if`
	# that carry the same ref are reconciled onto one element: Imba kept the first shape's
	# element and poured the other's classes into it, so a field form came out as a
	# <picker-button> wearing `.spectrum-Picker` with none of its attributes
	# (COMPONENT_NOTES.md, batch 10 — the Link had this exact bug).
	get trigger
		store.asButton ? ($pickerButton and $pickerButton.button or $pickerButton) : $field

	def focus
		const button = trigger
		button and button.focus!

	def openList focusPicked = no
		return if store.inert or store.isEmpty
		return if store.open
		#focusRow = focusPicked
		store.setOpen(yes)
		emit('open', yes)

	def closeList returnFocus = yes
		return unless store.open
		store.setOpen(no)
		emit('open', no)
		focus! if returnFocus

	def toggleList
		store.open ? closeList! : openList!

	def handleClick
		return if store.inert
		toggleList!

	# The rows are drawn and in the top layer only once the popover has opened, which is what
	# this event says; focusing one before that does nothing (COMPONENT_NOTES.md, batch 12).
	def handlePopover e
		const open = !!e.detail
		if open and #focusRow
			#focusRow = no
			focusRowFor(store.multiple ? (store.picked[0] or '') : store.value)
		return if open == store.open
		store.setOpen(open)
		emit('open', open)

	def handleDismiss
		focus! if self.contains(document.activeElement)

	# the row elements, in the order they are drawn
	get rowElements
		return [] unless $list and $list.querySelectorAll
		Array.from($list.querySelectorAll('.spectrum-Menu-item'))

	def focusRowFor value
		const list = rowElements
		return unless list.length
		const at = store.rows.findIndex(do(item) item.value == value and !item.disabled)
		const row = at >= 0 ? list[at] : list.find(do(el) el.getAttribute('aria-disabled') != 'true')
		row and row.focus!

	def pick item
		return unless item and !item.disabled
		store.select(item.value)
		emit('change', store.detail)
		# A multiple stays open: picking one of them and having the list shut each time is
		# how a page makes a reader open it five times. A single is an answer, and shuts.
		store.multiple ? imba.commit! : closeList!

	def handleKeydown e
		return if store.inert
		if e.key == 'ArrowDown' or e.key == 'ArrowUp' or e.key == 'Enter' or e.key == ' '
			return if store.open and e.key != 'ArrowDown' and e.key != 'ArrowUp'
			e.preventDefault!
			openList(yes)
		elif e.key == 'Escape' and store.open
			e.preventDefault!
			closeList!
		elif e.key.length == 1 and /\S/.test(e.key)
			# a letter jumps to the next row starting with it, the way a native select does
			const letter = e.key.toLocaleLowerCase!
			const match = store.rows.find(do(item) !item.disabled and item.label.toLocaleLowerCase!.startsWith(letter))
			return unless match
			e.preventDefault!
			if store.open
				focusRowFor(match.value)
			else
				pick(match)

	# A row was picked in the list. Only the Menu's own event counts: a row's `select` passes
	# this element on its way up to the Menu's handler (COMPONENT_NOTES.md, batch 11).
	def handleSelect e
		return unless e.target == $list
		const value = e.detail and e.detail.value
		pick(store.rows.find(do(item) item.value == value))

	def rendered
		markFieldHelp($help, $labelRow)
		# Named by the label and then what it shows, Spectrum's way: "Theme, Light". Set and taken
		# off here: a dashed attribute given null is written out as the word "null".
		# Only its own is taken off: a page that names an unlabelled picker by a label of its own
		# (the docs' Options form does) sets the attribute itself, and keeps it.
		if $field
			if store.label and !store.asButton
				$field.setAttribute('aria-labelledby', "{labelId} {fieldId}")
				#namedByLabel = yes
			elif #namedByLabel
				$field.removeAttribute('aria-labelledby')
				#namedByLabel = no
		# `aria-haspopup` and `aria-expanded` go on as attributes rather than properties: a
		# property on the tag is not something an attribute selector or a reader can see.
		const button = trigger
		return unless button and button.setAttribute
		button.setAttribute('aria-haspopup', 'listbox')
		button.setAttribute('aria-expanded', store.open ? 'true' : 'false')
		# The icon-only button has no words of its own, and "Show options" — what a picker
		# button on the end of somebody else's field is called — says nothing about which list
		# this is. The picker's own label is the name to read out.
		if store.asButton and store.iconOnly and store.label
			button.setAttribute('aria-label', store.label)

	def render
		<self.spectrum-Picker-host
			.spectrum-Picker-host--button=store.asButton
			.spectrum-Picker-host--fullWidth=store.fullWidth
			.is-side-label=store.sideLabel
			.is-open=store.open
		>
			# The button form is named by its own label or by the page around it; the field form
			# draws the label itself, above the button or beside it.
			if store.label and !store.asButton
				# Pressing the label goes to the button, as pressing a field's label does.
				# the name and its help: no box of its own until there is help, then a row (lib/field.ts)
				<span$labelRow.isn-FieldLabel-row>
					<label$fieldLabel.spectrum-FieldLabel.spectrum-Picker-fieldLabel
						id=labelId
						.spectrum-FieldLabel--left=store.sideLabel
						@click=($field and $field.focus!)
						.{"spectrum-FieldLabel--size{store.size}"}
					> store.label
					# a ContextualHelp the page gives the picker goes beside its name, outside the
					# <label>, so the button's name isn't read as part of the picker's (lib/field.ts)
					<span$help.isn-FieldLabel-help>
						<slot name='contextualHelp'>
			if store.asButton
				<PickerButton$pickerButton.spectrum-Picker-pickerButton
					size=store.size
					position=(store.buttonRounded ? 'standalone' : store.direction)
					rounded=store.buttonRounded
					icon=(store.icon or 'chevron')
					label=(store.iconOnly ? '' : store.shownLabel)
					quiet=store.quiet
					open=store.open
					invalid=store.isInvalid
					disabled=store.disabled
					@click=handleClick
					@keydown=handleKeydown
				>
			else
				<button$field.spectrum-Picker.spectrum-Pressable.{store.sizeClass}
					.spectrum-Picker--quiet=store.quiet
					.spectrum-Picker--sideLabel=store.sideLabel
					.is-open=store.open
					.is-invalid=store.isInvalid
					.is-placeholder=store.isPlaceholder
					.is-loading=store.loading
					.is-disabled=store.disabled
					id=fieldId
					type='button'
					disabled=store.disabled
					# with a label, named by it and then what it shows (`rendered`)
					ariaLabel=(store.label ? null : store.shownLabel)
					ariaInvalid=store.ariaInvalid
					@click=handleClick
					@keydown=handleKeydown
				>
					<span.spectrum-Picker-label.spectrum-Picker-value .is-placeholder=store.isPlaceholder> store.shownLabel
					# The marks the field draws on itself: Spectrum's own alert icon while what
					# is picked is wrong, its spinner while the rows are on their way, and its
					# chevron the rest of the time. None of them is drawn by hand.
					if store.isInvalid
						<Icon.spectrum-Picker-validationIcon
							name='AlertTriangle'
							size='S'
							decorative=yes
						>
					elif store.loading
						# Spectrum's field spacing is drawn around its small circle; a medium one
						# is taller than the field it sits in.
						<Loading.spectrum-Picker-loading placement='inline' size='S'>
					if !store.loading
						<svg.spectrum-Picker-menuIcon.spectrum-Picker-chevron.spectrum-UIIcon.spectrum-UIIcon-ChevronDown100
							viewBox=uiIconBox('ChevronDown100')
							focusable='false'
							aria-hidden='true'
						>
							for part in uiIcon('ChevronDown100')
								<path d=part.d transform=part.transform
									.spectrum-UIIcon--medium=(part.scale == 'medium')
									.spectrum-UIIcon--large=(part.scale == 'large')
								>
			# The popover draws the card, which is how Spectrum composes this one: the picker's
			# menu is transparent and the popover around it is what has the background, the
			# border and the shadow. The list is never narrower than the button it came from,
			# and a long one scrolls rather than running off the page.
			<Popover$popup
				popupClass='spectrum-Picker-popup'
				anchor=trigger
				gap=Picker.GAP
				minWidth=yes
				open=store.open
				@open=handlePopover
				@dismiss=handleDismiss
			>
				<Menu$list.spectrum-Picker-menu
					role='listbox'
					selection=(store.multiple ? 'multiple' : 'single')
					size=store.size
					label=(store.label or store.placeholder)
					@select=handleSelect
				>
					for item in store.rows
						<MenuItem
							label=item.label
							value=item.value
							itemRole='option'
							selected=store.isPicked(item.value)
							disabled=item.disabled
						>
			if store.shownHelp and !store.asButton
				<HelpText.spectrum-Picker-help
					label=store.shownHelp
					size=store.size
					variant=(store.isInvalid ? 'negative' : 'neutral')
					disabled=store.disabled
				>

connectStore(Picker, PickerStore)
