import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const TEXT_AREA_SIZES = ['S', 'M', 'L', 'XL']
export const TEXT_AREA_RESIZE = ['none', 'vertical', 'horizontal', 'both']

# Everything a TextArea shows: multiple lines of writing, with its name above or beside it and
# its help underneath. Add a field per attribute; `<TextArea rows=6>` sets it.
#
# It is its own component rather than a flag on the TextField, because the two differ in what
# they hold: a field takes one line of a known kind — an email address, a date, a number — and
# an area takes prose, with a height of its own, a way to grow, and a limit worth counting.
export const TextAreaStore = types.model('TextAreaStore', {
	value: types.optional(types.string, '')
	# Draws a cross in the top corner of the area that empties it. Off by default, unlike the
	# single-line fields: a text area has never carried one, and multiple lines of writing are
	# not something a reader expects one button to be able to throw away.
	clearable: types.optional(types.boolean, no)
	# The grey words in an empty area. They go when writing starts, so anything the reader
	# still needs then belongs in the label or the help text.
	placeholder: types.optional(types.string, '')
	label: types.optional(types.string, '')
	size: types.optional(types.enumeration('TextAreaSize', TEXT_AREA_SIZES), 'M')
	quiet: types.optional(types.boolean, no)
	# the label beside the area rather than above it
	sideLabel: types.optional(types.boolean, no)
	fullWidth: types.optional(types.boolean, no)
	# How many lines it is drawn at before it is written in. 0 leaves it to Spectrum's own
	# smallest height.
	rows: types.optional(types.number, 0)
	# It grows as the writing does, rather than scrolling inside a fixed height.
	grows: types.optional(types.boolean, no)
	# Which way the reader may drag it bigger. A growing area is not dragged at all, since it
	# sizes itself.
	resize: types.optional(types.enumeration('TextAreaResize', TEXT_AREA_RESIZE), 'vertical')
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	required: types.optional(types.boolean, no)
	validation: types.optional(types.enumeration('TextAreaValidation', VALIDATION_STATES), 'neutral')
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	# The most characters it takes. 0 is no limit.
	maxLength: types.optional(types.number, 0)
	# How much is left of that limit, drawn at the end of the label row.
	showCount: types.optional(types.boolean, no)
	name: types.optional(types.string, '')
}).views(do(store)
	{
		get sizeClass
			store.size == 'M' ? '' : "spectrum-Textfield--size{store.size}"

		get isValid
			store.validation == 'valid'

		get isInvalid
			store.validation == 'invalid'

		get ariaInvalid
			ariaInvalidFor(store.validation)

		get inert
			store.disabled or store.readOnly

		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

		get hasLimit
			store.maxLength > 0

		get countsDown
			store.showCount and store.hasLimit

		get charactersLeft
			store.maxLength - store.value.length

		get countLabel
			String(store.charactersLeft)

		get isOverLimit
			store.hasLimit and store.charactersLeft < 0

		# An area that grows sizes itself, so it is not dragged; a quiet one is not dragged
		# either, which is Spectrum's rule rather than ours.
		get resizeStyle
			return 'resize: none' if store.grows or store.quiet
			"resize: {store.resize}"

		# the lines it starts at, where a page asked for a number of them
		get rowsAttribute
			store.rows > 0 ? store.rows : null

		# Only while there is writing to take back, and only while the area will accept the
		# change: a cross on a disabled or read-only area offers something it cannot do.
		get showsClear
			store.clearable and !!store.value and !store.disabled and !store.readOnly

		# The smaller cross a small area carries, matching the text field's own sizes.
		get clearSize
			store.size == 'S' ? 'S' : store.size == 'XL' ? 'L' : 'M'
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

# A TextAreaStore from loose values (invalid ones are dropped instead of throwing).
export const createTextAreaStore = storeFactory(TextAreaStore)
