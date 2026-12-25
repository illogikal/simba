import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Spectrum's five kinds of alert dialog. Each sets its buttons' look, and warning and error put
# a mark beside the heading.
export const ALERT_DIALOG_VARIANTS = ['confirmation', 'information', 'warning', 'error', 'destructive']

# Spectrum's buttons per kind: the primary one last, the others outline secondary before it.
const PRIMARY = {
	confirmation: { variant: 'accent', treatment: 'fill' }
	information: { variant: 'primary', treatment: 'outline' }
	warning: { variant: 'primary', treatment: 'outline' }
	error: { variant: 'primary', treatment: 'outline' }
	destructive: { variant: 'danger', treatment: 'fill' }
}

const ICONS = { warning: 'AlertTriangle', error: 'AlertDiamond' }

# Everything an AlertDialog shows: a question or a warning the page waits on, a few words about
# it, and up to three buttons. `<AlertDialog heading='Delete 3 files?' variant='destructive'
# primaryLabel='Delete' cancelLabel='Cancel'>`
export const AlertDialogStore = types.model('AlertDialogStore', {
	variant: types.optional(types.enumeration('AlertDialogVariant', ALERT_DIALOG_VARIANTS), 'confirmation')
	heading: types.optional(types.string, '')
	# The words under the heading. Children replace them.
	content: types.optional(types.string, '')
	# The answer the dialog is asking for: last, and the most prominent.
	primaryLabel: types.optional(types.string, 'OK')
	# A second answer ("Remind me later"), before the primary one. Empty is none.
	secondaryLabel: types.optional(types.string, '')
	# The way out without answering, first. Empty is none, which leaves Escape to close it.
	cancelLabel: types.optional(types.string, '')
	open: types.optional(types.boolean, no)
	# Escape cancels it. Off for one that must be answered with a button.
	dismissOnEscape: types.optional(types.boolean, yes)
}).views(do(store)
	{
		get variantClass
			ICONS[store.variant] ? "spectrum-AlertDialog--{store.variant}" : ''

		get icon
			ICONS[store.variant] or ''

		get primaryButton # type: { variant: string, treatment: string }
			PRIMARY[store.variant]

		# Which button has focus when it opens: the primary one, except that a destructive
		# dialog starts on the way out, so a reflex Enter doesn't delete anything.
		get focusOn # type: "primary" | "cancel"
			store.variant == 'destructive' and store.cancelLabel ? 'cancel' : 'primary'
	}
).actions(do(store)
	{
		...storeActions(store)
		show: do store.open = yes
		hide: do store.open = no
	}
)

# An AlertDialogStore from loose values (invalid ones are dropped instead of throwing).
export const createAlertDialogStore = storeFactory(AlertDialogStore)
