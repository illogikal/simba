import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

export const TEXT_FIELD_SIZES = ['S', 'M', 'L', 'XL']
export const TEXT_FIELD_TYPES = ['text', 'email', 'password', 'tel', 'url', 'number', 'date', 'time']

# Everything a TextField shows: one line of writing, with the words above or beside it and the
# help underneath. Add a field per attribute; `<TextField size='L'>` sets it.
#
# A text area is the same control over multiple lines, and it is its own component rather than a
# flag here (text-area/), because the two differ in what they hold, not only in how they look:
# a field can say what kind of writing it takes — an email address, a date, a number — and an
# area takes prose, with a height of its own.
export const TextFieldStore = types.model('TextFieldStore', {
	value: types.optional(types.string, '')
	# Draws a cross at the end of the field that empties it. On by default: a field someone has
	# typed into should let them take it back out. Off for a field that must always hold
	# something, where a cross would offer a state the page cannot accept.
	clearable: types.optional(types.boolean, yes)
	# What that cross is called, for a reader who cannot see it. A field built on this one names
	# what it holds — "Clear the color" — rather than leaving the general word.
	clearLabel: types.optional(types.string, '')
	# The grey words in an empty field. They are not a label: they go when writing starts, so
	# anything the reader still needs then belongs in the label or the help text.
	placeholder: types.optional(types.string, '')
	label: types.optional(types.string, '')
	# What the field is called where it shows no label: read out instead, never drawn. A field
	# whose name is plain from where it sits (a color's value, on the color itself) still needs
	# one for a screen reader, which otherwise hears "Text field".
	ariaLabel: types.optional(types.string, '')
	# What kind of writing it takes, which decides the keyboard a phone offers and what the
	# browser will fill in.
	type: types.optional(types.enumeration('TextFieldType', TEXT_FIELD_TYPES), 'text')
	size: types.optional(types.enumeration('TextFieldSize', TEXT_FIELD_SIZES), 'M')
	quiet: types.optional(types.boolean, no)
	# the label beside the field rather than above it, for a form that reads as a list
	sideLabel: types.optional(types.boolean, no)
	fullWidth: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	required: types.optional(types.boolean, no)
	# Whether what the field holds has been checked, and how it came out. One prop rather than
	# two booleans, so "valid and invalid at once" cannot be said (see lib/field.ts).
	validation: types.optional(types.enumeration('TextFieldValidation', VALIDATION_STATES), 'neutral')
	# the words under the field: what is expected, and what went wrong
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	# The most characters it takes. 0 is no limit.
	maxLength: types.optional(types.number, 0)
	# How much is left of that limit, drawn at the end of the label row. Nothing is shown
	# without a limit to count against.
	showCount: types.optional(types.boolean, no)
	# what a form would send it under, and what the browser may fill in
	name: types.optional(types.string, '')
	autoComplete: types.optional(types.string, '')
	# the pattern a form checks the writing against
	pattern: types.optional(types.string, '')
}).views(do(store)
	{
		get sizeClass
			store.size == 'M' ? '' : "spectrum-Textfield--size{store.size}"

		get isValid
			store.validation == 'valid'

		get isInvalid
			store.validation == 'invalid'

		# Only while there is writing to take back, and only while the field will accept the
		# change: a cross on a disabled or read-only field offers something it cannot do.
		get showsClear
			store.clearable and !!store.value and !store.disabled and !store.readOnly

		# The smaller cross a small field carries, matching the field's own sizes.
		get clearSize
			store.size == 'S' ? 'S' : store.size == 'XL' ? 'L' : 'M'

		get clearName
			store.clearLabel or strings.clearWriting

		get ariaInvalid
			ariaInvalidFor(store.validation)

		# nothing can be written, whichever of the two reasons it is
		get inert
			store.disabled or store.readOnly

		# the words under the field: the error while it is invalid, the help text otherwise
		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

		get hasLimit
			store.maxLength > 0

		get countsDown
			store.showCount and store.hasLimit

		# How many characters are left, which is what Spectrum draws at the end of the label
		# row. It goes negative when a page sets a value longer than the limit, which is worth
		# seeing rather than hiding.
		get charactersLeft
			store.maxLength - store.value.length

		get countLabel
			String(store.charactersLeft)

		get isOverLimit
			store.hasLimit and store.charactersLeft < 0
	}
).actions(do(store)
	{
		...storeActions(store)
		setValue: do(value)
			store.set('value', String(value ?? ''))
		# type: (value: string) => unknown
		clear: do
			store.set('value', '')
		# type: () => unknown
	}
)

# A TextFieldStore from loose values (invalid ones are dropped instead of throwing).
export const createTextFieldStore = storeFactory(TextFieldStore)
