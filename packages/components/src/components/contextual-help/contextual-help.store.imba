import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { POPOVER_ALIGNMENTS, POPOVER_PLACEMENTS } from '../popover/popover.store'

# The two marks Spectrum's contextual help comes with: `info` for something worth knowing about
# the thing beside it, `help` for how to use it.
export const CONTEXTUAL_HELP_ICONS = ['info', 'help']

const WORKFLOW = { info: 'InfoCircle', help: 'HelpCircle' }

# Everything a ContextualHelp shows: a small quiet button beside a field or a heading that opens
# a few words about it. `<ContextualHelp heading='Permissions' body='…'>`
export const ContextualHelpStore = types.model('ContextualHelpStore', {
	icon: types.optional(types.enumeration('ContextualHelpIcon', CONTEXTUAL_HELP_ICONS), 'info')
	heading: types.optional(types.string, '')
	# The words under the heading. Children replace them, for more than a sentence or two.
	body: types.optional(types.string, '')
	# A link at the end, to where the whole story is.
	linkLabel: types.optional(types.string, '')
	linkHref: types.optional(types.string, '')
	placement: types.optional(types.enumeration('ContextualHelpPlacement', POPOVER_PLACEMENTS), 'bottom')
	alignment: types.optional(types.enumeration('ContextualHelpAlignment', POPOVER_ALIGNMENTS), 'start')
	# What the button is called for a reader who can't see the mark. Empty is "Information" or
	# "Help", by the icon.
	label: types.optional(types.string, '')
	open: types.optional(types.boolean, no)
}).views(do(store)
	{
		get workflowIcon
			WORKFLOW[store.icon]

		get buttonLabel
			store.label or (store.icon == 'help' ? 'Help' : 'Information')

		get showsLink
			!!(store.linkLabel and store.linkHref)
	}
).actions(do(store)
	{
		...storeActions(store)
		setOpen: do(open) store.open = !!open # type: (open: boolean) => void
	}
)

# A ContextualHelpStore from loose values (invalid ones are dropped instead of throwing).
export const createContextualHelpStore = storeFactory(ContextualHelpStore)
