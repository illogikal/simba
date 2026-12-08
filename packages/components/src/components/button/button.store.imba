import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'
import { preloadIcons } from '../icon/icon-loader'

export const BUTTON_VARIANTS = ['accent', 'primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
export const BUTTON_TREATMENTS = ['fill', 'outline']
export const BUTTON_SIZES = ['S', 'M', 'L', 'XL']
export const BUTTON_TYPES = ['button', 'submit', 'reset']

# The app-relative path of `href` when it points into this app, else null. Internal means
# a path ("/docs"), a query on the current page ("?tab=2" → "/current/page?tab=2") or an
# absolute URL on the same origin. Protocol-relative ("//cdn…"), other origins, other
# schemes (mailto:, tel:) and in-page anchors ("#top", left to the browser so it scrolls)
# are not. `base` is the current page's URL.
export def internalPath href, base = globalThis.location..href # type: (href: unknown, base?: string) => string | null
	return null unless href and typeof href == 'string'
	const url = href.trim!
	return null if url.startsWith('//')
	return url if url.startsWith('/')
	let page = null
	if base
		try
			page = new URL(base)
	if url.startsWith('?')
		# the router resolves a bare "?…" against "/", so give it the current path
		return (page ? page.pathname : '/') + url
	return null unless page and /^https?:\/\//i.test(url)
	try
		const parsed = new URL(url)
		parsed.origin == page.origin ? (parsed.pathname + parsed.search + parsed.hash) : null
	catch
		null

# An Error with a name, the way `run` reports why it stopped: 'TimeoutError', 'AbortError'
# (cancelled), 'OfflineError'.
export def namedError name, message # type: (name: string, message: string) => Error
	const error = new Error(message)
	error.name = name
	error

# Whether `run` tries a failed attempt again: an error can say so itself (`retryable`);
# otherwise network failures (fetch throws a TypeError) and server errors (`status` 5xx) are
# worth another try, while a rejected request (4xx), a timeout or a cancel are not.
export def isRetryable error # type: (error: any) => boolean
	return no unless error
	return !!error.retryable if error.retryable != undefined
	error.name == 'TypeError' or (error.status >= 500 and error.status < 600)

# Errors that don't mean "sending broke", so the button goes back to normal instead of
# showing the error: you cancelled it (AbortError), the form needs fixing (ValidationError,
# or a server's per-field answer in `fields`), the browser is offline (OfflineError: send it
# when the connection is back), or the error says so itself (`quiet: true`, e.g. a 401 that
# only needs logging in again).
export def isQuietError error # type: (error: any) => boolean
	return no unless error
	return !!error.quiet if error.quiet != undefined
	['AbortError', 'ValidationError', 'OfflineError'].includes(error.name) or !!error.fields

# how each outcome looks on the button
const OUTCOME_VARIANTS = { success: 'success', warning: 'warning', error: 'danger' }
const OUTCOME_ICONS = { success: 'Checkmark', warning: 'AlertTriangle', error: 'AlertDiamond' }

def sleep ms, signal
	new Promise do(resolve, reject)
		const timer = setTimeout(resolve, ms)
		signal.addEventListener('abort') do
			clearTimeout(timer)
			reject(signal.reason)

def newKey
	globalThis.crypto..randomUUID ? globalThis.crypto.randomUUID! : "{Date.now!}-{Math.random!.toString(36).slice(2)}"

# One attempt of `run`: the task, raced against the run's cancel and this attempt's timeout.
# The task gets a signal that aborts on either, so `fetch` stops too.
def attempt task, outer, ms, info
	const inner = new AbortController
	const forward = do inner.abort(outer.reason)
	outer.addEventListener('abort', forward)
	let timer = null
	try
		const stopped = new Promise do(_, reject)
			inner.signal.addEventListener('abort') do reject(inner.signal.reason)
		if ms > 0
			timer = setTimeout(&, ms) do inner.abort(namedError('TimeoutError', "timed out after {ms} ms"))
		const work = Promise.resolve(task(inner.signal, info))
		# the task may fail later (it was aborted): that's already reported
		work.catch(do null)
		await Promise.race([work, stopped])
	finally
		clearTimeout(timer)
		outer.removeEventListener('abort', forward)

# Everything a Button shows, as a mobx-state-tree store. The Button tag reads all of its
# data from one of these: pass your own (`<Button store=saveButton>`) to drive the button
# from anywhere, or set attributes (`<Button variant='danger'>`) and the tag keeps a store
# of its own. Invalid values are ignored, so the store always holds something Spectrum can draw.
export const ButtonStore = types.model('ButtonStore', {
	variant: types.optional(types.enumeration('ButtonVariant', BUTTON_VARIANTS), 'accent')
	treatment: types.optional(types.enumeration('ButtonTreatment', BUTTON_TREATMENTS), 'fill')
	size: types.optional(types.enumeration('ButtonSize', BUTTON_SIZES), 'M')
	label: types.optional(types.string, '')
	icon: types.optional(types.string, '')
	iconAfter: types.optional(types.boolean, no)
	hideLabel: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	pending: types.optional(types.boolean, no)
	# spoken after the label while pending ("Save pending"); set it to translate the word
	pendingLabel: types.optional(types.string, do strings.pending)
	# After an `action` finishes (see `run`) the button shows success for `successDuration`
	# milliseconds (0: until the next click): the success variant, a checkmark and
	# `successLabel` ("Saved"; empty keeps the label).
	succeeded: types.optional(types.boolean, no)
	successLabel: types.optional(types.string, '')
	successDuration: types.optional(types.number, 2000)
	# If the `action` fails (it throws, or runs past `timeout`) the button shows the error for
	# `errorDuration` milliseconds (0: until the next click): the danger variant, an alert
	# icon and `errorLabel` ("Failed"; empty keeps the label).
	failed: types.optional(types.boolean, no)
	errorLabel: types.optional(types.string, '')
	errorDuration: types.optional(types.number, 3000)
	# A task that resolves to `{ warning: … }` only partly worked: the button shows the warning
	# variant, an alert icon and `warningLabel` ("Saved, with problems") for successDuration ms.
	warned: types.optional(types.boolean, no)
	warningLabel: types.optional(types.string, '')
	# milliseconds `run` waits for each attempt before it gives up with a TimeoutError (0: no limit)
	timeout: types.optional(types.number, 0)
	# how many more times `run` tries after an attempt fails with a retryable error (see
	# isRetryable), waiting retryDelay ms, then twice that, and so on
	retries: types.optional(types.number, 0)
	retryDelay: types.optional(types.number, 1000)
	# after slowAfter ms still pending (0: never) the button says `slowLabel` ("Still sending…")
	slowAfter: types.optional(types.number, 0)
	slowLabel: types.optional(types.string, '')
	slow: types.optional(types.boolean, no)
	# An error with `retryAfter` (seconds, like a 429 answer's Retry-After) locks the button for
	# that long, counting down in `waitLabel` ("Try again in {seconds} s"; empty keeps the label).
	waitSeconds: types.optional(types.number, 0)
	waitLabel: types.optional(types.string, '')
	noWrap: types.optional(types.boolean, no)
	# fills the width of its container (forms, dialogs, narrow screens)
	fullWidth: types.optional(types.boolean, no)
	href: types.optional(types.string, '')
	target: types.optional(types.string, '')
	type: types.optional(types.enumeration('ButtonType', BUTTON_TYPES), 'button')
}).volatile(do
	{ successTimer: null, errorTimer: null, warningTimer: null, slowTimer: null, waitTimer: null, controller: null, waitFrom: 0 }
).views(do(store)
	{
		# disabled, pending or waiting out a rate limit: clicks are swallowed
		get inert
			store.disabled or store.pending or store.waiting

		get waiting
			store.waitSeconds > 0

		# renders an <a> that can be followed
		get isLink
			!!store.href and !store.disabled

		# a link into this app that opens in the same tab: navigated with the router (route-to)
		get routePath # type: string | null
			return null unless store.isLink
			return null if store.target and store.target != '_self'
			internalPath(store.href)

		get isRoute
			store.routePath != null

		get linkTarget # type: string | null
			store.isLink and store.target ? store.target : null

		get linkRel # type: string | null
			store.isLink and store.target == '_blank' ? 'noopener noreferrer' : null

		# An explicit accessible name, where the content alone doesn't give the right one:
		# an icon-only button ("Edit"), and a pending button ("Save pending": Spectrum hides the
		# label while pending, and browsers disagree on whether the spinner's label counts).
		# Otherwise null: the visible label names the button.
		get accessibleLabel # type: string | null
			const own = store.hideLabel ? (store.label or store.icon or null) : (store.label or null)
			if store.pending
				# a slow label already says it's busy ("Still sending…"); otherwise "Save pending"
				store.shownLabel or (own ? "{own} {store.pendingLabel}" : null)
			elif store.hideLabel
				# icon-only: the state's label ("Saved", "Try again in 8 s") or the button's own
				store.shownLabel or own
			else
				# the visible text names the button, whichever label it shows
				null

		# What the Button's live region says, so screen readers hear a change they can't see
		# happen on a focused button: the outcome ("Sent", "Failed"), "Still sending…", or the
		# rate limit's first count ("Try again in 10 s", not every tick). '' otherwise.
		get announcement
			if store.pending
				store.slow ? store.slowLabel : ''
			elif store.waiting
				store.waitLabel ? store.waitLabel.replace('{seconds}', String(store.waitFrom or store.waitSeconds)) : ''
			elif store.outcome
				store.shownLabel
			else
				''

		# how the last action ended, while the button shows it
		get outcome # type: 'success' | 'warning' | 'error' | null
			store.succeeded ? 'success' : (store.warned ? 'warning' : (store.failed ? 'error' : null))

		# what the button shows right now: an outcome replaces the variant, the icon and the label
		get shownVariant
			OUTCOME_VARIANTS[store.outcome] or store.variant

		get shownIcon
			OUTCOME_ICONS[store.outcome] or store.icon

		# the label for the button's current state, or '' to keep its own
		get shownLabel
			if store.pending
				store.slow ? store.slowLabel : ''
			elif store.waiting
				store.waitLabel.replace('{seconds}', String(store.waitSeconds))
			else
				const labels = { success: store.successLabel, warning: store.warningLabel, error: store.errorLabel }
				labels[store.outcome] or ''

		get showIconBefore
			!!store.shownIcon and (!!store.outcome or !store.iconAfter)

		get showIconAfter
			!!store.shownIcon and !store.outcome and store.iconAfter
	}
).actions(do(store)
	{
		...storeActions(store)
		setPending: do(value) store.pending = !!value # type: (value: boolean) => void
		setDisabled: do(value) store.disabled = !!value # type: (value: boolean) => void
		setSucceeded: do(value) # type: (value: boolean) => void
			clearTimeout(store.successTimer)
			store.succeeded = !!value
			if store.succeeded and store.successDuration > 0
				store.successTimer = setTimeout(&, store.successDuration) do store.setSucceeded(no)

		setFailed: do(value) # type: (value: boolean) => void
			clearTimeout(store.errorTimer)
			store.failed = !!value
			if store.failed and store.errorDuration > 0
				store.errorTimer = setTimeout(&, store.errorDuration) do store.setFailed(no)

		setWarned: do(value) # type: (value: boolean) => void
			clearTimeout(store.warningTimer)
			store.warned = !!value
			if store.warned and store.successDuration > 0
				store.warningTimer = setTimeout(&, store.successDuration) do store.setWarned(no)

		# hides the last outcome (a new run does this itself)
		clearOutcome: do # type: () => void
			store.setSucceeded(no)
			store.setWarned(no)
			store.setFailed(no)

		setSlow: do(value) store.slow = !!value # type: (value: boolean) => void

		# locks the button for `seconds`, counting down once a second
		wait: do(seconds) # type: (seconds: number) => void
			clearInterval(store.waitTimer)
			store.waitSeconds = Math.max(0, Math.ceil(Number(seconds) or 0))
			store.waitFrom = store.waitSeconds
			if store.waitSeconds > 0
				store.waitTimer = setInterval(&, 1000) do store.tick!

		tick: do # type: () => void
			store.waitSeconds = Math.max(0, store.waitSeconds - 1)
			clearInterval(store.waitTimer) if store.waitSeconds == 0

		setController: do(value) store.controller = value # type: (value: AbortController | null) => void

		# Stops the running action: its signal aborts, `run` rejects with an AbortError and the
		# button goes back to normal (no error shown).
		cancel: do # type: () => void
			store.controller..abort(namedError('AbortError', 'cancelled'))

		beforeDestroy: do
			store.cancel!
			clearTimeout(store.successTimer)
			clearTimeout(store.errorTimer)
			clearTimeout(store.warningTimer)
			clearTimeout(store.slowTimer)
			clearInterval(store.waitTimer)

		# Click → pending → outcome. Runs `task(signal, { attempt, key })` with the button
		# pending and resolves with what it returns; the button then shows success, or the
		# warning if the result has `warning`. When `task` fails:
		#   - a retryable error (isRetryable) is tried again, up to `retries` more times;
		#   - an error with `retryAfter` (seconds) locks the button and counts down (`wait`);
		#   - a quiet error (isQuietError: cancelled, offline, a ValidationError / `fields`
		#     answer, or `quiet: true`) puts the button back to normal;
		#   - anything else shows the error;
		# and `run` rejects with the error either way. Each attempt that runs past `timeout`
		# fails with a TimeoutError; `cancel()` stops the run with an AbortError; offline
		# (navigator.onLine is false) it fails at once with an OfflineError. `signal` aborts on
		# timeout and cancel: pass it to `fetch`. `key` is the same for every attempt of the
		# run (pass `options.key` to reuse one across runs): send it as an idempotency key so
		# the server can ignore a repeat. Ignored while the button is inert.
		run: do(task, options = {}) # type: (task: (signal: AbortSignal, info: { attempt: number, key: string }) => unknown, options?: { key?: string }) => Promise<unknown>
			return if store.inert
			store.clearOutcome!
			const controller = new AbortController
			store.setController(controller)
			store.setPending(yes)
			# the outcome icons, so the first "Sent" doesn't show up without its checkmark
			preloadIcons(['Checkmark', 'AlertTriangle', 'AlertDiamond'])
			if store.slowAfter > 0
				store.slowTimer = setTimeout(&, store.slowAfter) do store.setSlow(yes)
			const key = options.key or newKey!
			try
				throw namedError('OfflineError', 'offline') if globalThis.navigator..onLine === no
				let tries = 0
				let result = null
				while yes
					tries += 1
					try
						result = await attempt(task, controller.signal, store.timeout, { attempt: tries, key: key })
						break
					catch error
						throw error if controller.signal.aborted or tries > store.retries or !isRetryable(error)
						await sleep(store.retryDelay * 2 ** (tries - 1), controller.signal)
				result..warning ? store.setWarned(yes) : store.setSucceeded(yes)
				return result
			catch error
				if error..retryAfter > 0
					store.wait(error.retryAfter)
				elif !isQuietError(error)
					store.setFailed(yes)
				throw error
			finally
				clearTimeout(store.slowTimer)
				store.setSlow(no)
				store.setController(null)
				store.setPending(no)
	}
)

# A ButtonStore from loose values (invalid ones are dropped instead of throwing).
export const createButtonStore = storeFactory(ButtonStore)
