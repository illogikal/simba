import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { spacingField } from '../../lib/layout'

# Everything a Toolbar is: a row of controls that the keyboard treats as one stop.
export const ToolbarStore = types.model('ToolbarStore', {
	# what the controls are for, read out as the toolbar's name. A toolbar needs one when there
	# is more than one on the page.
	label: types.optional(types.string, '')
	# controls that don't fit go onto another line, rather than being cut off
	wrap: types.optional(types.boolean, yes)
	# the room between controls: a Spectrum spacing number or any CSS spacing value
	gap: spacingField('ToolbarGap', '100')
	# turns the toolbar's arrow keys off and leaves every control its own Tab stop
	plainTabbing: types.optional(types.boolean, no)
}).actions(do(store)
	{
		...storeActions(store)
	}
)

# A ToolbarStore from loose values (invalid ones are dropped instead of throwing).
export const createToolbarStore = storeFactory(ToolbarStore)
