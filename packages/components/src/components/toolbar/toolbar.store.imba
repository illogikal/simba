import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { spacingField } from '../../lib/layout'
import { parseShortcuts } from '../../lib/shortcuts'

export const TOOLBAR_SIZES = ['auto', 'S', 'M', 'L']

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
	# One size for the controls in it: each one that wasn't given a size of its own takes this.
	# `auto` leaves every control at the size it has.
	size: types.optional(types.enumeration('ToolbarSize', TOOLBAR_SIZES), 'auto')
	# Buttons that don't fit go into a "More" menu at the end instead of onto another line. Only
	# buttons move — a picker or a search can't be a menu row — so they stay where they are.
	overflow: types.optional(types.boolean, no)
	# what the "More" menu's button is called
	moreLabel: types.optional(types.string, 'More')
	# Keys that press its controls from anywhere on the page while the toolbar is there, one to a
	# line or separated by commas: `mod+s=Save, mod+shift+z=Redo`. The right-hand side is a
	# control's `data-action`, id or label; `mod` is ⌘ on a Mac and Ctrl elsewhere. They never fire while
	# someone is typing in a text field, and a control that is disabled is not pressed.
	shortcuts: types.optional(types.string, '')
}).views(do(store)
	{
		# the bindings, read: { combo, action, text }
		get shortcutList # type: import('../../lib/shortcuts').Shortcut[]
			parseShortcuts(store.shortcuts)
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A ToolbarStore from loose values (invalid ones are dropped instead of throwing).
export const createToolbarStore = storeFactory(ToolbarStore)
