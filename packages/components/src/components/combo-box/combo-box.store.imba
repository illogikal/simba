import { types } from 'mobx-state-tree'
import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { strings } from '../../lib/strings'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const COMBO_BOX_SIZES = ['S', 'M', 'L', 'XL']

# How the list narrows as the field is typed in.
#   contains  — anything the typing appears in, anywhere (the usual)
#   starts    — only what begins with it
#   none      — the whole list, always; the field is a label, not a filter
export const COMBO_BOX_FILTERS = ['contains', 'starts', 'none']

const fold = do(text) text.toLocaleLowerCase!.normalize('NFKD').replace(/\p{Diacritic}/gu, '')

# One option per line, or separated by commas. A line can carry a value of its own
# ('gb=United Kingdom'), and end in '!' to say the row cannot be picked.
#
# A line wrapped in square brackets is a heading, and the rows under it belong to it until the
# next heading:
#
#   [Europe]
#   fr=France
#   de=Germany
#   [Asia]
#   jp=Japan
#
# Brackets rather than the obvious `--` or `#`, because in this library an option list can hold
# `--spectrum-spacing-100` or `#ff0000` as a real value — the spacing field and the colour field
# both do. A whole entry wrapped in brackets is not something either of them can mean.
#
# Every option still comes back in one flat list, in the order it was written, each carrying the
# heading it fell under. Nothing that reads `items` has to know about headings, and a list with
# no headings parses to exactly what it did before.
export def parseOptions(text\string)
	const parts = text.includes('\n') ? text.split('\n') : text.split(',')
	const options = []
	let section = ''
	for part in parts
		let entry = part.trim()
		continue unless entry
		if entry.length > 2 and entry.startsWith('[') and entry.endsWith(']')
			section = entry.slice(1, -1).trim()
			continue
		const disabled = entry.endsWith('!')
		entry = entry.slice(0, -1).trim() if disabled
		const at = entry.indexOf('=')
		const value = at > 0 ? entry.slice(0, at).trim() : entry
		const label = at > 0 ? entry.slice(at + 1).trim() : entry
		options.push({ value, label, disabled, section })
	options

# The rows of a list, cut into the runs their headings cover. Each row keeps the place it has in
# the list it came from, because that is what the keyboard counts: a heading is not a row, and
# the arrow keys have to land on the same thing whether or not the list is grouped.
#
# Called with what is actually on show, so a search that empties a section drops the heading too
# rather than leaving it over nothing.
export def groupOptions(items)
	const groups = []
	let current = null
	for item, index in items
		const name = item.section or ''
		if !current or current.name != name
			current = { name, rows: [] }
			groups.push(current)
		current.rows.push({ item, index })
	groups

# Everything a ComboBox shows. The options are a string so a page can set them in markup;
# `text` is what is in the field and `value` is what has been picked, which are not the same
# thing while someone is typing.
export const ComboBoxStore = types.model('ComboBoxStore', {
	options: types.optional(types.string, '')
	value: types.optional(types.string, '')
	# Multiple picked at once, as a comma-separated list of values, when `multiple` is set.
	values: types.optional(types.string, '')
	# Pick more than one. The list stays open as rows are ticked, and the field summarises
	# what has been picked rather than holding one row's label.
	multiple: types.optional(types.boolean, no)
	# the word after the count once multiple rows are picked ("3 selected"); set for the whole
	# app with `setStrings`, or here for one field
	selectedWord: types.optional(types.string, do strings.selected)
	text: types.optional(types.string, '')
	label: types.optional(types.string, '')
	# the label beside the field rather than above it
	sideLabel: types.optional(types.boolean, no)
	placeholder: types.optional(types.string, '')
	filter: types.optional(types.enumeration('ComboBoxFilter', COMBO_BOX_FILTERS), 'contains')
	size: types.optional(types.enumeration('ComboBoxSize', COMBO_BOX_SIZES), 'M')
	quiet: types.optional(types.boolean, no)
	# Whether what the field holds has been checked, and how it came out (see lib/field.ts).
	# Spectrum draws both states, with the checkmark or the alert icon in the field.
	validation: types.optional(types.enumeration('ComboBoxValidation', VALIDATION_STATES), 'neutral')
	# The words underneath: what is expected, and what went wrong. The error is shown in
	# place of the help text while the field is invalid.
	helpText: types.optional(types.string, '')
	# A combo box inside a form needs these for the same reasons a text field does: `name` so a
	# plain form submit carries it, and `autoComplete` so the browser can fill a saved value in.
	# Without them an address form's administrative field is the one box autofill cannot complete.
	name: types.optional(types.string, '')
	autoComplete: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	# Fill the column the field is in, rather than Spectrum's own fixed width.
	fullWidth: types.optional(types.boolean, no)
	loading: types.optional(types.boolean, no)
	# An icon for each row, drawn before its label: the icon's name, with `{value}` standing for
	# the row's value. `{value}` alone when the values are icon names (an icon field);
	# `flags:{value}` for rows of countries by code. With no `icon` of its own, the field draws the
	# chosen row's icon inside it too.
	optionIcon: types.optional(types.string, '')
	# An icon's name, drawn inside the field before the text, as a Search draws its magnifier:
	# what the field holds, at a glance (the icon an icon field has picked, a country's flag).
	# It shows the value rather than adding to it, so a screen reader is not told about it.
	icon: types.optional(types.string, '')
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	# the list is open
	open: types.optional(types.boolean, no)
	# which row the keyboard is on, -1 for none
	active: types.optional(types.number, -1)
}).views(do(store)
	{
		# the pattern rows' icons come from: `optionIcon` here; a DataPicker adds its pack's own
		get optionIconPattern
			store.optionIcon

		# what stands in for `{value}` in a row's icon: the value itself here; a DataPicker's pack
		# can map it (a currency to its country), or answer '' for a row with no icon
		def rowIconValue value
			String(value)

		# the icon for a row with this value, or '' (see `optionIcon`)
		def rowIcon value
			const pattern = store.optionIconPattern
			return '' unless pattern and value
			const fill = store.rowIconValue(value)
			fill ? pattern.replace(/\{value\}/g, fill) : ''

		# what the field draws inside it: its own `icon`, else the chosen row's
		get fieldIcon
			return store.icon if store.icon
			return '' if store.multiple or !store.value
			store.rowIcon(store.value)

		get items # type: { value: string, label: string, disabled: boolean, section: string }[]
			parseOptions(store.options)

		get selected # type: { value: string, label: string, disabled: boolean, section: string } | null
			store.items.find(do(item) item.value == store.value) or null

		get selectedLabel
			store.selected ? store.selected.label : ''

		# the values picked, as a list: one in a single-pick field, however many in a multiple
		get picked # type: string[]
			return store.values.split(',').map(do(part) part.trim()).filter(Boolean) if store.multiple
			store.value ? [store.value] : []

		get pickedItems # type: { value: string, label: string, disabled: boolean }[]
			store.picked.map(do(value) store.items.find(do(item) item.value == value)).filter(Boolean)

		isPicked: do(value)
			store.picked.includes(value)

		# What the field reads while multiple rows are picked: the one label when there is one,
		# and a count once there are more — a field is one line, and five labels do not fit in
		# it. The count is what a reader can check at a glance; the rows carry the ticks.
		get summary
			const items = store.pickedItems
			return '' if items.length == 0
			return items[0].label if items.length == 1
			"{items.length} {store.selectedWord}"

		# The rows on show. While the field holds exactly what was picked, the whole list is
		# shown: someone who opened a filled field is looking for the other options, not for
		# the one row they already have.
		get shown # type: { value: string, label: string, disabled: boolean, section: string }[]
			return store.items if store.filter == 'none'
			const typed = store.text.trim!
			return store.items unless typed
			return store.items if typed == store.selectedLabel
			const needle = fold(typed)
			store.items.filter(do(item)
				const hay = fold(item.label)
				store.filter == 'starts' ? hay.startsWith(needle) : hay.includes(needle)
			)

		get pickable # type: { value: string, label: string, disabled: boolean }[]
			store.shown.filter(do(item) !item.disabled)

		get isEmpty
			store.shown.length == 0

		get isValid
			store.validation == 'valid'

		get isInvalid
			store.validation == 'invalid'

		# the words underneath: the error while it is invalid, the help text otherwise
		# What is on show, cut into its headings' runs. One group with an empty name means the
		# list has no headings at all, which is what every list written before this looked like.
		get groups # type: { name: string, rows: { item: { value: string, label: string, disabled: boolean, section: string }, index: number }[] }[]
			groupOptions(store.shown)

		get hasSections
			store.items.some(do(item) !!item.section)

		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

		get ariaInvalid
			ariaInvalidFor(store.validation)

		# the row the keyboard is on, kept inside the list on show
		get activeAt
			store.active >= 0 and store.active < store.shown.length ? store.active : -1

		get activeItem # type: { value: string, label: string, disabled: boolean, section: string } | null
			store.activeAt >= 0 ? store.shown[store.activeAt] : null

		get sizeClass
			"spectrum-Combobox--size{store.size}"

		get textfieldSizeClass
			"spectrum-Textfield--size{store.size}"

		get buttonSizeClass
			"spectrum-PickerButton--size{store.size}"

		get inert
			store.disabled or store.readOnly

		# What a page is handed when something is picked: one value in a single-pick field, and
		# in a multiple the whole list, so a page never has to work out what moved.
		get detail # type: { value: string, label: string, text: string, values: string[], multiple: boolean }
			return { value: store.value, label: store.selectedLabel, text: store.text, values: [], multiple: no } unless store.multiple
			{
				value: store.picked[store.picked.length - 1] or ''
				label: store.summary
				text: store.text
				values: store.picked.slice()
				multiple: yes
			}
	}
).actions(do(store)
	{
		...storeActions(store)

		setText: do(text)
			store.text = text

		setOpen: do(open)
			store.open = open
			store.active = -1 unless open

		setActive: do(index)
			store.active = index

		# The first row that can be picked, which is where typing leaves the keyboard. Nothing
		# pickable on show (every row disabled) leaves it on no row at all.
		highlightFirst: do
			const at = store.shown.findIndex(do(item) !item.disabled)
			store.active = at

		# Move the keyboard's row by `step`, skipping rows that cannot be picked and rolling
		# round at both ends.
		moveActive: do(step)
			const rows = store.shown
			return if rows.length == 0
			let at = store.activeAt
			let moved = 0
			while moved < rows.length
				at = at < 0 and step < 0 ? rows.length - 1 : ((at + step) % rows.length + rows.length) % rows.length
				moved++
				break unless rows[at].disabled
			store.active = at

		# Pick a value. A single-pick field takes it, shows its label and shuts; a multiple
		# ticks or unticks the row and stays open, because picking multiple means picking again.
		select: do(value)
			const item = store.items.find(do(entry) entry.value == value)
			return unless item and !item.disabled
			if store.multiple
				const picked = store.picked
				const next = picked.includes(item.value) ? picked.filter(do(entry) entry != item.value) : picked.concat(item.value)
				# kept in the order the options are written, not the order they were pressed:
				# the field and the list then read the same way round
				store.values = store.items.filter(do(entry) next.includes(entry.value)).map(do(entry) entry.value).join(',')
				store.value = item.value
				store.text = ''
			else
				store.value = item.value
				store.text = item.label
				store.open = no
				store.active = -1

		clear: do
			store.value = ''
			store.values = ''
			store.text = ''
			store.active = -1
	}
)

# A ComboBoxStore from loose values (invalid ones are dropped instead of throwing).
export const createComboBoxStore = storeFactory(ComboBoxStore)
