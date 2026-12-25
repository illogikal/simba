import { types, destroy } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const TOAST_VARIANTS = ['neutral', 'info', 'positive', 'negative']

# Spectrum: a toast stays at least five seconds, and one with an action stays until it is used
# or closed, since it can't be pressed once it is gone.
export const TOAST_MIN_TIMEOUT = 5000

const ICONS = { info: 'InfoCircle', positive: 'CheckmarkCircle', negative: 'AlertDiamond' }

let toasts = 0

# Everything one Toast shows: a short message that comes up over the page after something
# happened, and goes by itself. `<Toast variant='positive' message='Saved'>`
export const ToastStore = types.model('ToastStore', {
	# Which toast in a ToastRegion's queue this is; any unique text. Empty gets one when it is
	# queued.
	id: types.optional(types.string, '')
	variant: types.optional(types.enumeration('ToastVariant', TOAST_VARIANTS), 'neutral')
	# The message. Children replace it.
	message: types.optional(types.string, '')
	# One thing to do about it, as an outline button. A toast with one doesn't time out.
	actionLabel: types.optional(types.string, '')
	dismissable: types.optional(types.boolean, yes)
	closeLabel: types.optional(types.string, 'Close')
	# How long it stays, in milliseconds (no less than 5000). 0 keeps it until it is closed.
	timeout: types.optional(types.number, TOAST_MIN_TIMEOUT)
	open: types.optional(types.boolean, yes)
}).views(do(store)
	{
		get variantClass
			store.variant == 'neutral' ? '' : "spectrum-Toast--{store.variant}"

		get icon
			ICONS[store.variant] or ''

		# the time it actually stays: 0 is "until closed"
		get shownTimeout
			return 0 if store.actionLabel or store.timeout <= 0
			Math.max(store.timeout, TOAST_MIN_TIMEOUT)

		# Something gone wrong is announced at once; anything else waits for a pause.
		get role
			store.variant == 'negative' ? 'alert' : 'status'
	}
).actions(do(store)
	{
		...storeActions(store)
		close: do store.open = no
	}
)

# A ToastStore from loose values (invalid ones are dropped instead of throwing).
export const createToastStore = storeFactory(ToastStore)

export const TOAST_PLACEMENTS = ['bottom', 'top']
export const TOAST_ALIGNMENTS = ['center', 'start', 'end']

# The queue of toasts a ToastRegion shows, oldest first.
export const ToastQueueStore = types.model('ToastQueueStore', {
	toasts: types.array(ToastStore)
	# How many show at once; the rest wait their turn.
	max: types.optional(types.number, 3)
}).views(do(store)
	{
		get shown # type: import("mobx-state-tree").Instance<typeof ToastStore>[]
			store.toasts.slice(0, Math.max(1, store.max))

		get waiting
			Math.max(0, store.toasts.length - Math.max(1, store.max))
	}
).actions(do(store)
	{
		...storeActions(store)
		add: do(values) # type: (values: Record<string, unknown>) => import("mobx-state-tree").Instance<typeof ToastStore>
			const item = createToastStore({ ...values, id: values.id or "toast-{++toasts}" })
			# the same id twice replaces the first ("Saving…" then "Saved")
			const old = store.toasts.find(do(t) t.id == item.id)
			if old
				store.toasts.splice(store.toasts.indexOf(old), 1, item)
			else
				store.toasts.push(item)
			store.toasts.find(do(t) t.id == item.id)
		remove: do(id) # type: (id: string) => void
			const item = store.toasts.find(do(t) t.id == id)
			destroy(item) if item
		clear: do
			store.toasts.clear!
	}
)

# The app's toasts: what `toast()` adds to and what every ToastRegion shows.
export const toastQueue = ToastQueueStore.create!

# What to run for each queued toast, by id: kept out of the store, since functions aren't state.
const toastHandlers = {}

# Shows a toast in the page's ToastRegion and returns a function that takes it away early.
#
#   toast({ variant: 'positive', message: 'Saved' })
#   const hide = toast({ message: 'Uploading…', timeout: 0 })
#   toast({ variant: 'negative', message: 'Upload failed', actionLabel: 'Retry', onAction: retry })
#
# `onAction` runs when its button is pressed, and `onClose` once whenever it goes, with how it
# went: 'timeout', 'button' (its close button), 'action', or 'hide' (the returned function).
export def toast options = {} # type: (options: { id?: string, variant?: "neutral" | "info" | "positive" | "negative", message?: string, actionLabel?: string, dismissable?: boolean, closeLabel?: string, timeout?: number, onAction?: () => void, onClose?: (reason: "timeout" | "button" | "action" | "hide") => void }) => () => void
	const { onAction, onClose, ...values } = options
	const id = toastQueue.add(values).id
	toastHandlers[id] = { onAction, onClose }
	return do closeToast(id, 'hide')

# Takes a queued toast away and runs its `onClose` with how it went. Nothing happens for one
# already gone.
export def closeToast id, reason = 'hide' # type: (id: string, reason?: string) => void
	const handlers = toastHandlers[id]
	delete toastHandlers[id]
	toastQueue.remove(id)
	handlers.onClose(reason) if handlers and handlers.onClose

# Runs a queued toast's `onAction`. The toast then closes itself, fading out, and its `close`
# (with the reason 'action') takes it off the queue.
export def actOnToast id # type: (id: string) => void
	const handlers = toastHandlers[id]
	handlers.onAction! if handlers and handlers.onAction
