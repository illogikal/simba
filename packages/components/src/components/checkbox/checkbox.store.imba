import { types } from 'mobx-state-tree'
import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const CHECKBOX_SIZES = ['S', 'M', 'L', 'XL']

# Everything a Checkbox shows. Add a field per attribute; `<Checkbox size='L'>` sets it.
export const CheckboxStore = types.model('CheckboxStore', {
	# The words beside the box. A checkbox with no label is a box that says nothing, so give
	# one here or an `aria-label` on the tag.
	label: types.optional(types.string, '')
	# The label is read out but not drawn, for a box whose meaning is plain from where it sits —
	# the one at the head of a table's column, or the one on each of its rows. The words are
	# still needed: without them a screen reader has nothing to say but "checkbox".
	hideLabel: types.optional(types.boolean, no)
	size: types.optional(types.enumeration('CheckboxSize', CHECKBOX_SIZES), 'M')
	checked: types.optional(types.boolean, no)
	# Neither on nor off: the dash a parent box wears when some of its children are ticked.
	# It outranks `checked` in what is drawn, and the next click settles it to on.
	indeterminate: types.optional(types.boolean, no)
	# The accented tick Spectrum uses where the choice carries weight.
	emphasized: types.optional(types.boolean, no)
	# Whether what the field holds has been checked, and how it came out. One prop rather than
	# two booleans, so "valid and invalid at once" cannot be said (see lib/field.ts). Spectrum
	# draws the invalid box; the valid one is ours, in validation.styles.imba.
	validation: types.optional(types.enumeration('CheckboxValidation', VALIDATION_STATES), 'neutral')
	# The words underneath: what is expected, and what went wrong. The error is shown in
	# place of the help text while the field is invalid.
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	# Shown, read out, and not to be changed. Unlike `disabled` it stays in the tab order,
	# because a value worth reading is worth reaching.
	readOnly: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# The name and value a form would send, when the checkbox is in one.
	name: types.optional(types.string, '')
	value: types.optional(types.string, 'on')
	# Fill the column the checkbox is in, rather than sitting at the width of its own label.
	fullWidth: types.optional(types.boolean, no)
}).views(do(store)
	{
		get showLabel
			store.label.length > 0 and !store.hideLabel

		# A box with no words beside it takes its name from the label instead, which is why the
		# label is still required when it is hidden.
		get accessibleLabel
			store.hideLabel and store.label ? store.label : null

		get sizeClass
			"spectrum-Checkbox--size{store.size}"

		get isValid
			store.validation == 'valid'

		get isInvalid
			store.validation == 'invalid'

		# the words underneath: the error while it is invalid, the help text otherwise
		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

		get ariaInvalid
			ariaInvalidFor(store.validation)

		get locked
			store.disabled or store.readOnly

		# `mixed` is what a screen reader says for a box that is neither on nor off.
		get ariaChecked
			store.indeterminate ? 'mixed' : (store.checked ? 'true' : 'false')
	}
).actions(do(store)
	{
		...storeActions(store)

		setChecked: do(checked)
			store.checked = !!checked
			store.indeterminate = no

		# What a click does: a half-ticked box settles to ticked, anything else flips.
		toggle: do
			store.checked = store.indeterminate ? yes : !store.checked
			store.indeterminate = no
	}
)

# A CheckboxStore from loose values (invalid ones are dropped instead of throwing).
export const createCheckboxStore = storeFactory(CheckboxStore)
