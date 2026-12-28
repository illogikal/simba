# All of the Menu's styles: Spectrum's menu CSS, copied into Imba by `bun run styles`, and the
# tag's own rules in the file's "Local styles" section.
import './menu.styles'
# the line between two runs of rows is a Divider: Spectrum's menu CSS gives it its margins and
# thickness and leaves the rule itself to @spectrum-css/divider, which lives over there
import '../divider/divider.styles'
import { MenuStore } from './menu.store'
import { connectStore } from '../../lib/store-tag'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'
import { Icon } from '../icon/icon'

export * from './menu.store'

# One row of a Menu. The rows are written out rather than handed to the store as an array, so
# a page says what it has:
#
#   <MenuItem label='Rename'>
#   <MenuItem label='Duplicate' value='copy' detail='⌘D'>
#   <MenuItem label='Delete' disabled>
#   <MenuItem label='Copy' icon='Copy'>              # an icon before the label
#   <MenuItem label='Show rulers' selected>        # a tick, for a setting that is on
#   <MenuItem label='Export' description='PNG, JPG or PDF'>
#
# Picking one fires `select` with `{ value, label }`, which the Menu passes on under its own
# name. `value` falls back to the label.
export tag MenuItem
	prop label = ''
	prop value = null
	# the greyed words under the label
	prop description = ''
	# the greyed words at the end of the row: a shortcut, a size, a count
	# an icon's name, drawn before the label
	prop icon = ''
	prop detail = ''
	prop disabled = no
	prop selected = no
	# A row that carries a setting rather than an action: it keeps room for a tick and says
	# whether it is ticked. A row marked `selected` is checkable whether or not this says so,
	# which is how a setting that is currently off still reads as one.
	prop checkable = no
	# drawn as the row the keyboard is on, without moving focus. For a list whose focus stays
	# in a field somewhere else.
	prop focused = no
	# The role comes from the menu around it where its selection decides one for every row;
	# otherwise the row names its own: a row carrying a setting is a checkbox, whatever the
	# menu around it is for. aria-checked is an error on a plain `menuitem`, which is what a
	# checkable row written into a menu of actions would otherwise be (axe: aria-allowed-attr).
	#
	# Not `role`: every element already has a `role` property of its own, which reflects the
	# attribute, and a prop of that name is read straight through to it — so a Menu asking a
	# row what role it was given gets the one it is already drawn with, and never sets another
	# (COMPONENT_NOTES.md, batch 11).
	prop itemRole = ''

	get shownRole
		return itemRole if itemRole
		isCheckable ? 'menuitemcheckbox' : 'menuitem'

	get pickedValue
		value ?? label

	get isCheckable
		!!checkable or !!selected

	# Whether the row draws a box at all. Every row of a menu that picks keeps one — the menu
	# tells each row what it is by giving it a role — and Spectrum's CSS hides it again where
	# the menu takes one at a time.
	get showsBox
		isCheckable or itemRole == 'option' or itemRole == 'menuitemcheckbox' or itemRole == 'menuitemradio'

	# aria-checked belongs to a checkbox or radio row, aria-selected to an option, and neither
	# to a plain row that does something when pressed. The role decides, not `checkable`: a
	# menu whose selection is 'multiple' gives every row a checkbox role, and a checkbox row
	# with no aria-checked on it is an error in its own right (axe: aria-required-attr).
	get isOption
		shownRole == 'option'

	get isCheckRow
		shownRole == 'menuitemcheckbox' or shownRole == 'menuitemradio'

	# A row that says whether it is on: either because the menu gave it a checkbox or radio
	# role, or because it was marked checkable itself.
	get saysChecked
		isCheckRow or (!isOption and isCheckable)

	get checkedState
		saysChecked ? (selected ? 'true' : 'false') : null

	def pick
		return if disabled
		emit('select', { value: pickedValue, label: label })

	def handleClick e
		e.stopPropagation!
		pick!

	def handleKeydown e
		# a row is a list item, not a button: Enter and Space are ours to act on
		return unless e.key == 'Enter' or e.key == ' '
		e.preventDefault!
		pick!

	# `aria-disabled` rather than `disabled`: a row that cannot be picked is still read out and
	# still reached by the arrow keys, which is how a menu says an option exists but is not
	# available now.
	<self.spectrum-Menu-item
		.is-disabled=disabled
		.is-selected=selected
		.is-focused=focused
		role=shownRole
		tabIndex=-1
		ariaDisabled=(disabled ? 'true' : 'false')
		ariaChecked=checkedState
		ariaSelected=(isOption ? (selected ? 'true' : 'false') : null)
		@click=handleClick
		@keydown=handleKeydown
	>
		# A row of a menu that takes multiple shows a box rather than a tick, as Spectrum
		# does: a tick says "this one", and a reader picking three of seven needs to see the four
		# they have not picked as well. The box is drawn on every row of such a menu, ticked or
		# not, so the labels keep their place instead of shuffling along as rows are picked.
		#
		# It is a picture of a checkbox, not one: the row is the control, it carries the
		# `aria-checked` that says how it stands, and a real input inside it would be a second
		# control inside a row that is already one. Which of the two marks is drawn is left to
		# Spectrum's own CSS, which keys off the menu's `is-selectableMultiple`, so a row needs
		# to know nothing about the menu it is in.
		if showsBox
			<div.spectrum-Menu-itemCheckbox.spectrum-Checkbox.spectrum-Menu-itemBox
				.is-checked=selected
				aria-hidden='true'
			>
				<span.spectrum-Checkbox-box>
					<svg.spectrum-Checkbox-checkmark.spectrum-UIIcon.spectrum-UIIcon-Checkmark100
						viewBox=uiIconBox('Checkmark100')
						focusable='false'
						aria-hidden='true'
					>
						for part in uiIcon('Checkmark100')
							<path d=part.d transform=part.transform
								.spectrum-UIIcon--medium=(part.scale == 'medium')
								.spectrum-UIIcon--large=(part.scale == 'large')
							>
		if selected
			<svg.spectrum-Menu-checkmark.spectrum-Menu-itemCheckmark.spectrum-UIIcon.spectrum-UIIcon-Checkmark100
				viewBox=uiIconBox('Checkmark100')
				focusable='false'
				aria-hidden='true'
			>
				for part in uiIcon('Checkmark100')
					<path d=part.d transform=part.transform
						.spectrum-UIIcon--medium=(part.scale == 'medium')
						.spectrum-UIIcon--large=(part.scale == 'large')
					>
		# an icon before the label, Spectrum's own place for one (any icon name an <Icon> takes)
		if icon
			<Icon.spectrum-Menu-itemIcon.spectrum-Menu-itemIcon--workflowIcon name=icon size='S'>
		<span.spectrum-Menu-itemLabel>
			<slot> label
		if detail
			<span.spectrum-Menu-itemValue> detail
		if description
			<span.spectrum-Menu-itemDescription> description

# A heading over a run of rows, with the rows under it: "Recent", "Export as", "Danger zone".
#
#   <MenuSection heading='Recent'>
#       <MenuItem label='report.pdf'>
#       <MenuItem label='notes.md'>
export tag MenuSection
	prop heading = ''

	<self.spectrum-Menu-section role='group' ariaLabel=(heading or null)>
		if heading
			<span.spectrum-Menu-sectionHeading ariaHidden='true'> heading
		<slot>

# A line between two runs of rows, where a heading would be too much.
export tag MenuDivider
	# A separator inside a menu, but inside a listbox it is decoration: a listbox may hold
	# options and groups of them and nothing else, and a separator in one is an error (axe:
	# aria-required-children). The Menu sets this on the dividers it holds.
	prop role = 'separator'

	<self.spectrum-Menu-divider.spectrum-Divider.spectrum-Divider--sizeS
		role=role
	>

# Spectrum menu: the list of rows that opens out of a button, a picker or a field — things to
# do, or things to choose between. Its own data lives in a MenuStore (menu.store.imba); the
# rows are its children.
#
#   <Menu label='File'>
#       <MenuItem label='Rename'>
#       <MenuDivider>
#       <MenuItem label='Delete'>
#
#   <Menu role='listbox' selection='single' @select=(do pick($1.detail.value))>
#   <Menu size='L' selection='multiple' store=myStore>
#
# The arrow keys walk the rows and Home and End jump to the ends, which is `roving`; a list
# whose focus belongs somewhere else — a combo box keeps it in the field — turns that off and
# marks its row with `focused` instead.
#
# A Menu is the list and nothing else: it does not open, close or place itself. ActionMenu and
# ComboBox are the ones that put it in a popover.
export tag Menu
	get items
		# rendered on a server there is no DOM to ask, only the markup being written out
		return [] unless self.querySelectorAll
		Array.from(self.querySelectorAll('.spectrum-Menu-item'))

	get dividers
		return [] unless self.querySelectorAll
		Array.from(self.querySelectorAll('.spectrum-Menu-divider'))

	get pickableItems
		items.filter do(item) item.getAttribute('aria-disabled') != 'true'

	def focusFirst
		const first = pickableItems[0]
		first and first.focus!

	def moveFocus step
		const list = pickableItems
		return unless list.length
		const at = list.indexOf(document.activeElement)
		const row = list[at < 0 ? 0 : (at + step + list.length) % list.length]
		row.focus!
		# A menu long enough to scroll — a picker's list of twenty — would otherwise walk off
		# its own bottom edge: focus moves, the row is out of sight, and the reader sees nothing
		# happen. `nearest` scrolls only when it has to, so a row already on screen stays put.
		row.scrollIntoView({ block: 'nearest' }) if row.scrollIntoView

	def handleKeydown e
		return unless store.roving
		if e.key == 'ArrowDown'
			e.preventDefault!
			moveFocus(1)
		elif e.key == 'ArrowUp'
			e.preventDefault!
			moveFocus(-1)
		elif e.key == 'Home' or e.key == 'End'
			e.preventDefault!
			const list = pickableItems
			const edge = e.key == 'Home' ? list[0] : list[list.length - 1]
			edge and edge.focus!

	# A row was picked. A menu you can pick from does the picking itself — one row at a time,
	# or as many as you like — so the row's own `selected` is set here rather than the page
	# having to listen, work out which row it was and set it back. A menu of actions
	# ('none') leaves every row as it found it: there is nothing to stay picked.
	def handleSelect e
		return if e.target == self
		# The row's own `select` is on its way up the page; the menu answers it and sends one of
		# its own in its place, so a page listening on the <Menu> hears a row being picked once
		# rather than twice (COMPONENT_NOTES.md, batch 11).
		e.stopPropagation!
		const row = e.target
		if store.isSelectable and row and row.selected != undefined
			if store.isMultiple
				row.selected = !row.selected
			else
				for item in items
					item.selected = item == row
		# `bubbles: no`: a listener written on this <Menu> still hears it (an event reaches its
		# own target whether or not it bubbles), while a menu nested in something that reports
		# picks of its own — an ActionMenu, a ComboBox — does not have this one climb past its
		# own event as well.
		emit('select', e.detail, { bubbles: no })

	# The menu's own role is set here rather than written in the markup below. `role` is a
	# field of the store, so connectStore makes it a property of the tag: `role='listbox'` on
	# a <Menu> sets that field, which is what it should do — and `role=…` inside this tag's
	# own markup would set it again rather than reaching the element as an attribute, which is
	# what a screen reader reads (COMPONENT_NOTES.md, batch 11).
	#
	# The rows take their role from the menu they are in rather than each being told: a menu of
	# settings has checkbox rows, a listbox has options. A row given a role of its own keeps
	# it. Rendered on a server there is nothing to walk, and every row keeps the plain
	# 'menuitem' it starts with until the browser has it.
	def rendered
		if store.ariaRole
			self.setAttribute('role', store.ariaRole)
		else
			self.removeAttribute('role')
		# Only where the menu's own selection decides a role for every row: a plain menu of
		# actions leaves each row to name itself, so a checkable one keeps its checkbox role.
		if store.isSelectable or store.role == 'listbox'
			for item in items
				item.itemRole = store.itemRole unless item.itemRole
		for divider in dividers
			divider.role = store.dividerRole

	<self.spectrum-Menu.{store.sizeClass}
		.{store.selectionClass}
		ariaLabel=(store.label or null)
		ariaMultiSelectable=store.ariaMultiSelectable
		@keydown=handleKeydown
		@select=handleSelect
	>
		<slot>

connectStore(Menu, MenuStore)
