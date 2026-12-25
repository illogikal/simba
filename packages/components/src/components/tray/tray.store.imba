import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Everything a Tray holds besides its content: a panel that slides up from the bottom of a small
# screen, where a popover or a dialog would be on a large one.
# `<Tray open=picking label='Sort by'>`
export const TrayStore = types.model('TrayStore', {
	open: types.optional(types.boolean, no)
	# What the tray is called for screen readers, since it has no heading of its own.
	label: types.optional(types.string, '')
	# A press on the dimmed page above it closes it.
	dismissable: types.optional(types.boolean, yes)
	dismissOnEscape: types.optional(types.boolean, yes)
}).actions(do(store)
	{
		...storeActions(store)
		show: do store.open = yes
		hide: do store.open = no
	}
)

# A TrayStore from loose values (invalid ones are dropped instead of throwing).
export const createTrayStore = storeFactory(TrayStore)
