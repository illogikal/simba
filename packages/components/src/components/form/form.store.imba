import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Where each item's label goes: above its field, or beside it in a column of its own.
export const FORM_LABEL_POSITIONS = ['top', 'side']
# How labels beside their fields line up in that column.
export const FORM_LABEL_ALIGNMENTS = ['start', 'end']
export const FORM_METHODS = ['get', 'post', 'dialog']

# Everything a Form is besides its fields: how it lays their labels out, and what happens when
# it is sent. `<Form labelPosition='side' @submit=save>`
export const FormStore = types.model('FormStore', {
	labelPosition: types.optional(types.enumeration('FormLabelPosition', FORM_LABEL_POSITIONS), 'top')
	labelAlignment: types.optional(types.enumeration('FormLabelAlignment', FORM_LABEL_ALIGNMENTS), 'start')
	# Every field in it at once, through a disabled fieldset.
	disabled: types.optional(types.boolean, no)
	name: types.optional(types.string, '')
	# Where the browser sends it. Empty keeps it in the page: `submit` has the values and the
	# page does the sending.
	action: types.optional(types.string, '')
	method: types.optional(types.enumeration('FormMethod', FORM_METHODS), 'get')
	# Skips the browser's own checks (required, type, pattern) for a page that does its own.
	noValidate: types.optional(types.boolean, no)
	# What the form is called for screen readers, which makes it a landmark. Empty is neither.
	label: types.optional(types.string, '')
}).views(do(store)
	{
		get labelsAbove
			store.labelPosition == 'top'

		# FieldLabel's name for the side a label sits on (left is the start, right the end)
		get labelSide
			return 'none' if store.labelsAbove
			store.labelAlignment == 'end' ? 'right' : 'left'
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A FormStore from loose values (invalid ones are dropped instead of throwing).
export const createFormStore = storeFactory(FormStore)

# Everything the values of a form's fields come to, as `submit` gives them: one entry per name,
# and a list for a name that several fields share (a group of checkboxes).
export def formValues form # type: (form: HTMLFormElement) => Record<string, string | string[]>
	const values = {}
	for entry of new FormData(form)
		const key = entry[0]
		const text = typeof entry[1] == 'string' ? entry[1] : entry[1].name
		if Object.hasOwn(values, key)
			values[key] = [].concat(values[key], text)
		else
			values[key] = text
	values
