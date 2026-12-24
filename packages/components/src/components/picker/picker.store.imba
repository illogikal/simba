import { types } from 'mobx-state-tree'
import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'
import { parseOptions } from '../combo-box/combo-box.store'

export const PICKER_SIZES = ['S', 'M', 'L', 'XL']
# Which end of a field the button form is joined to, when the picker is drawn as a picker
# button rather than as a field of its own.
export const PICKER_DIRECTIONS = ['right', 'left']
const SIZE_CLASSES = { S: 'spectrum-Picker--sizeS', M: '', L: 'spectrum-Picker--sizeL', XL: 'spectrum-Picker--sizeXL' }

# Everything a Picker shows: the rows to choose between, which of them are chosen, and which of
# the two shapes — a field or a button — it is drawn in.
#
# The options are one string so a page can write them in markup; they are read the way a
# ComboBox reads its own (`value=Label`, `!` for a row that cannot be picked), because a picker
# and a combo box are the same list wearing different clothes.
export const PickerStore = types.model('PickerStore', {
	options: types.optional(types.string, '')
	# the row that is picked, by value
	value: types.optional(types.string, '')
	# Multiple rows, by value, comma separated — the multiple form's answer. `value` is left
	# alone in that form, so a page can switch between the two without losing either.
	values: types.optional(types.string, '')
	multiple: types.optional(types.boolean, no)
	# The word after the count once more than one row is picked: "3 selected", "3 types". One
	# row shows its own words rather than a count.
	selectedWord: types.optional(types.string, do strings.selected)
	# A row above the rest that means all of them — a filter's "no filter". Picking it in the
	# multiple form clears the others; in the single form it clears the value.
	allSelector: types.optional(types.boolean, no)
	allSelectorText: types.optional(types.string, 'All items')
	label: types.optional(types.string, '')
	# what the button says with nothing picked
	placeholder: types.optional(types.string, 'Select an option')
	size: types.optional(types.enumeration('PickerSize', PICKER_SIZES), 'M')
	# Drawn as the little button that sits on the end of a field rather than as a field of its
	# own — Spectrum's picker button, with this picker's list under it.
	asButton: types.optional(types.boolean, no)
	# the button form, joined to nothing: corners all the way round
	buttonRounded: types.optional(types.boolean, no)
	# which end of a field the button form is joined to
	direction: types.optional(types.enumeration('PickerDirection', PICKER_DIRECTIONS), 'right')
	# the button form with no words at all, for a toolbar
	iconOnly: types.optional(types.boolean, no)
	# The mark in it. Empty is the chevron every picker wears; any other value is a workflow
	# icon's name, for a button whose mark says what the list is for.
	icon: types.optional(types.string, '')
	# the field as wide as whatever holds it
	fullWidth: types.optional(types.boolean, no)
	# the label beside the button rather than above it
	sideLabel: types.optional(types.boolean, no)
	quiet: types.optional(types.boolean, no)
	# The rows are on their way: a spinner in place of the chevron, and the list cannot be
	# opened until they are here.
	loading: types.optional(types.boolean, no)
	open: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	validation: types.optional(types.enumeration('PickerValidation', VALIDATION_STATES), 'neutral')
	# the words under the field: what is expected, or what went wrong
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
}).views(do(store)
	{
		get sizeClass
			SIZE_CLASSES[store.size]

		# the rows as written, without the all-row
		get items # type: { value: string, label: string, disabled: boolean }[]
			parseOptions(store.options)

		# What the list draws: the all-row first when there is one. Its value is `all`, which is
		# also what a page gets told when it is picked.
		get rows # type: { value: string, label: string, disabled: boolean }[]
			store.allSelector ? [{ value: 'all', label: store.allSelectorText, disabled: no }, ...store.items] : store.items

		get isEmpty
			store.items.length == 0

		# the values picked in the multiple form, in the order the options are written
		get picked
			return [] unless store.values
			const wanted = store.values.split(',')
			store.items.filter(do(item) wanted.includes(item.value)).map(do(item) item.value)

		# the row that is picked in the single form, if the value names one
		get selected
			store.items.find(do(item) item.value == store.value) or null

		# What the button reads. One row shows its own words; multiple show a count; none shows
		# the all-row's words when there is one, and the placeholder otherwise.
		get shownLabel
			if store.multiple
				const list = store.picked
				return store.emptyLabel if list.length == 0
				return store.labelFor(list[0]) if list.length == 1
				"{list.length} {store.selectedWord}"
			else
				store.selected ? store.selected.label : store.emptyLabel

		# what the button says with nothing picked: a filter says "everything", a field asks
		get emptyLabel
			store.allSelector ? store.allSelectorText : store.placeholder

		# the words of a row, by value
		labelFor: do(value)
			const found = store.items.find(do(item) item.value == value)
			found ? found.label : ''
		# type: (value: string) => string

		# nothing is picked, so the button is showing the placeholder rather than an answer
		get isPlaceholder
			store.multiple ? store.picked.length == 0 : !store.selected

		get isValid
			store.validation == 'valid'

		get isInvalid
			store.validation == 'invalid'

		get ariaInvalid
			ariaInvalidFor(store.validation)

		# nothing to open, nothing to be done with it, or nothing there yet
		get inert
			store.disabled or store.readOnly or store.loading

		# the words under the field: the error while it is invalid, the help text otherwise
		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

		# whether a row is picked, the all-row included: in the multiple form "all" means none
		# of the others are picked, which is how a filter says it is not filtering
		isPicked: do(value)
			if value == 'all'
				return store.multiple ? store.picked.length == 0 : !store.value
			store.multiple ? store.picked.includes(value) : store.value == value
		# type: (value: string) => boolean

		# what a page gets told when a row is picked
		get detail # type: { value: string, values: string[], label: string }
			if store.multiple
				{ value: store.values, values: store.picked, label: store.shownLabel }
			else
				{ value: store.value, values: store.value ? [store.value] : [], label: store.selected ? store.selected.label : '' }
	}
).actions(do(store)
	{
		...storeActions(store)
		setOpen: do(open) store.set('open', !!open) # type: (open: boolean) => boolean
		# Picks a row by value, and in the multiple form unpicks one that was picked. The
		# all-row clears everything, an unknown value clears the picker rather than being kept,
		# and a row that cannot be picked changes nothing — so the button never reads as
		# something that is not in the list.
		select: do(value)
			if value == 'all' and store.allSelector
				return store.multiple ? store.set('values', '') : store.set('value', '')
			# A row that cannot be picked changes nothing; a value with no row at all clears the
			# picker, because the button would otherwise read as something not in the list.
			const row = store.items.find(do(item) item.value == value)
			if row and row.disabled
				return store.multiple ? store.values : store.value
			const found = row
			unless found
				return store.multiple ? store.values : store.set('value', '')
			if store.multiple
				const list = store.picked
				const next = list.includes(found.value) ? list.filter(do(v) v != found.value) : list.concat(found.value)
				# kept in the order the options are written, not the order they were pressed
				const ordered = store.items.filter(do(item) next.includes(item.value)).map(do(item) item.value)
				store.set('values', ordered.join(','))
			else
				store.set('value', found.value)
		# type: (value: string) => unknown
		clear: do store.multiple ? store.set('values', '') : store.set('value', '') # type: () => unknown
	}
)

# A PickerStore from loose values (invalid ones are dropped instead of throwing).
export const createPickerStore = storeFactory(PickerStore)
