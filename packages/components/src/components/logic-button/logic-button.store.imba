import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# The two ways of joining the rules around it: every rule has to match, or any one of them.
export const LOGIC_OPERATORS = ['and', 'or']

# Everything a LogicButton shows. Add a field per attribute;
# `<LogicButton operator='or'>` sets it.
export const LogicButtonStore = types.model('LogicButtonStore', {
	operator: types.optional(types.enumeration('LogicOperator', LOGIC_OPERATORS), 'and')
	# What the button says. Empty means the operator's own name, in the words of whatever
	# language the library is set to.
	label: types.optional(types.string, '')
	# A button that only says how the rules are joined, without being the way to change it.
	# It is still read out, and still says what it says; it just cannot be pressed.
	readOnly: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		get operatorClass
			"spectrum-LogicButton--{store.operator}"

		get isAnd
			store.operator == 'and'

		# what it would become if it were pressed
		get otherOperator
			store.isAnd ? 'or' : 'and'
	}
).actions(do(store)
	{
		...storeActions(store)

		def setOperator operator
			return unless LOGIC_OPERATORS.indexOf(operator) >= 0
			store.operator = operator

		# the whole of what the button does: the two operators take turns
		def toggle
			store.operator = store.otherOperator
	}
)

# A LogicButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createLogicButtonStore = storeFactory(LogicButtonStore)
