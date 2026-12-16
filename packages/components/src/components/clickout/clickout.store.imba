import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Which press the wrapper answers to. `pointerdown` fires as the press begins, which is what a
# menu or a popover wants — a press that starts outside has already left. `click` waits for the
# release, which is what a page wants when the press might be a drag.
export const CLICKOUT_EVENTS = ['pointerdown', 'click']

# Everything a Clickout watches for. Add a field per attribute; `<Clickout on='click'>` sets it.
export const ClickoutStore = types.model('ClickoutStore', {
	# Stop watching without taking the wrapper out of the page.
	enabled: types.optional(types.boolean, yes)
	on: types.optional(types.enumeration('ClickoutEvent', CLICKOUT_EVENTS), 'pointerdown')
	# Also count a press in another frame or a tab change as a press outside. A page that opens
	# an iframe or a plugin panel usually wants this; one that does not can leave it off.
	includeBlur: types.optional(types.boolean, no)
}).views(do(store)
	{
		get watching
			store.enabled
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A ClickoutStore from loose values (invalid ones are dropped instead of throwing).
export const createClickoutStore = storeFactory(ClickoutStore)
