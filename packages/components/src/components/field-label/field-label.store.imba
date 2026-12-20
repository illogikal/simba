import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const FIELD_LABEL_SIZES = ['S', 'M', 'L', 'XL']

# Above the field it labels ('none'), or beside it, where a form puts its labels in a column.
export const FIELD_LABEL_SIDES = ['none', 'left', 'right']

# Everything a FieldLabel shows. Add a field per attribute; `<FieldLabel size='L'>` sets it.
export const FieldLabelStore = types.model('FieldLabelStore', {
	size: types.optional(types.enumeration('FieldLabelSize', FIELD_LABEL_SIZES), 'M')
	side: types.optional(types.enumeration('FieldLabelSide', FIELD_LABEL_SIDES), 'none')
	required: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	label: types.optional(types.string, '')
	# The id of the form control this labels. With one the tag renders a <label for=…>; without
	# one it renders a <span>, because a <label> that labels nothing is a promise it can't keep —
	# and a field label is often just standing text, like the count in an action bar.
	forId: types.optional(types.string, '')
}).views(do(store)
	{
		get sizeClass
			"spectrum-FieldLabel--size{store.size}"

		get sideClass
			store.side == 'none' ? '' : "spectrum-FieldLabel--{store.side}"

		get labelsAControl
			store.forId != ''

		# Which of Spectrum's asterisks marks a required field at this size. It is a UI icon,
		# so the class sizes it from the matching token.
		get asteriskName
			({ S: 'Asterisk75', M: 'Asterisk75', L: 'Asterisk100', XL: 'Asterisk200' })[store.size] or 'Asterisk75'

		get asteriskClass
			"spectrum-UIIcon-{store.asteriskName}"
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A FieldLabelStore from loose values (invalid ones are dropped instead of throwing).
export const createFieldLabelStore = storeFactory(FieldLabelStore)
