import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { spacingField } from '../../lib/layout'

# A Spacer has one prop. Like the other layout components it keeps no store of its own (see
# `connectProps`); this describes it.
export const SpacerStore = types.model('SpacerStore', {
	# Empty: take all the room left in the Flex, pushing what follows to the far end. Set: exactly
	# this much room instead, a Spectrum spacing number ('400') or any CSS spacing value.
	size: spacingField('SpacerSize', '')
}).actions(do(store)
	{
		...storeActions(store)
	}
)

# A SpacerStore from loose values (invalid ones are dropped instead of throwing).
export const createSpacerStore = storeFactory(SpacerStore)
