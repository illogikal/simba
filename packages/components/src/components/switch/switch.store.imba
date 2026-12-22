import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const SWITCH_SIZES = ['S', 'M', 'L', 'XL']

# Everything a Switch shows. Add a field per attribute; `<Switch size='L'>` sets it.
#
# A switch is not a checkbox: it takes effect as soon as it is flicked, where a checkbox waits
# for the form to be sent. That is why it has no validation and no indeterminate state — there
# is nothing to be half-done about, and nothing to be wrong about either.
export const SwitchStore = types.model('SwitchStore', {
	# The words beside the switch. A switch with no label says nothing about what it turns on,
	# so give one here or an `aria-label` on the tag.
	label: types.optional(types.string, '')
	# The words underneath, for anything the label cannot say on its own. A switch has no
	# error text because it has no validation: see the note above.
	helpText: types.optional(types.string, '')
	size: types.optional(types.enumeration('SwitchSize', SWITCH_SIZES), 'M')
	checked: types.optional(types.boolean, no)
	# The accented switch Spectrum uses where the choice carries weight.
	emphasized: types.optional(types.boolean, no)
	# Shown, read out, and not to be changed. Unlike `disabled` it stays in the tab order,
	# because a setting worth reading is worth reaching.
	readOnly: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# The label on the other side, for a row of settings where the words line up on the left
	# and the switches on the right.
	labelFirst: types.optional(types.boolean, no)
	# The name and value a form would send, when the switch is in one.
	name: types.optional(types.string, '')
	value: types.optional(types.string, 'on')
	# Fill the column the switch is in, rather than sitting at the width of its own label.
	fullWidth: types.optional(types.boolean, no)
}).views(do(store)
	{
		get sizeClass
			"spectrum-Switch--size{store.size}"

		# nothing can be flicked, whichever of the two reasons it is
		get inert
			store.disabled or store.readOnly
	}
).actions(do(store)
	{
		...storeActions(store)
		# Flicks the switch. Does nothing while it cannot be changed.
		toggle: do
			return if store.inert
			store.set('checked', !store.checked)
		# type: () => unknown
	}
)

# A SwitchStore from loose values (invalid ones are dropped instead of throwing).
export const createSwitchStore = storeFactory(SwitchStore)
