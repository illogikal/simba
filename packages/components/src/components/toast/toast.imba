# All of the Toast's styles: Spectrum's toast CSS, copied into Imba by `bun run styles`, and the
# tag's own rules (ToastRegion's among them) in the file's "Local styles" section.
import './toast.styles'
import { ToastStore, ToastQueueStore, toastQueue, closeToast, actOnToast } from './toast.store'
import { connectStore } from '../../lib/store-tag'
import { exitMs } from '../../lib/popover'
import { Icon } from '../icon/icon'
import { Button } from '../button/button'
import { CloseButton } from '../close-button/close-button'

export * from './toast.store'

# Spectrum toast: a short message that comes up over the page after something happened ("Saved",
# "Upload failed") and goes by itself. Its data lives in a ToastStore (toast.store.imba). Most
# apps don't write one: they put one <ToastRegion> in the page and call `toast()`:
#
#   import { toast } from 'simba/toast'
#   toast({ variant: 'positive', message: 'Saved' })
#
# A toast stays at least five seconds, and the clock stops while the pointer is over it or focus
# is in it, so it never goes from under someone reading it. One with an action stays until it is
# used or closed. `action` fires for its button and `close` (with `reason`: timeout, button or
# action) when it goes. Written by hand, a toast is a live region itself (`alert` when negative,
# `status` otherwise); in a ToastRegion the region announces them.
#
# What the action does can also be handed over as a function, as `toast()` takes one:
#
#   <Toast message='Moved to the bin' actionLabel='Undo' onAction=(do restore!)>
#   <Toast message='Saved' onClose=(do(reason) log(reason))>
#
# It comes and goes the way a Popover does: a fade and a short slide in from the edge it is
# on, driven by `.is-open`, over Spectrum's overlay duration (`--mod-overlay-animation-duration`,
# which retunes every overlay at once) and `--mod-toast-animation-distance`. On the way out the
# class comes off and the toast stays until the transition is over, however it was closed.
export tag Toast
	# off in a ToastRegion, which has live regions of its own that are always in the page
	prop live = yes
	# Run when the action button is pressed, before the toast closes. Functions aren't state, so
	# these are the tag's, not the store's; `action` and `close` still fire either way.
	prop onAction = null
	# Run once when it has gone, with how: timeout, button or action.
	prop onClose = null

	# `.is-open`: on a frame after the toast appears, so it has a closed state to come from;
	# off while it goes
	#shown = no
	#entering = no
	#leaving = no
	#closing = no

	#timer = null
	#left = 0
	#startedAt = 0
	# the clock waits while the pointer is over the toast or focus is in it
	#hover = no
	#focus = no
	#armedFor = -1

	get held
		#hover or #focus

	def rendered
		arm!
		settle!

	# Opens a toast that has just appeared, a frame later; and when the page shuts it by
	# setting `open`, keeps it drawn while it fades out.
	def settle
		if store.open and !#shown and !#entering and !#closing
			#entering = yes
			const go = do
				#entering = no
				#shown = yes
				render!
			globalThis.requestAnimationFrame ? globalThis.requestAnimationFrame(go) : go!
		elif !store.open and #shown and !#closing
			#shown = no
			#leaving = yes
			render!
			const ms = $toast ? exitMs($toast) : 0
			const gone = do
				#leaving = no
				render!
			ms ? setTimeout(gone, ms) : gone!

	def unmount
		clearTimeout(#timer) if #timer
		#timer = null
		#armedFor = -1

	# (re)starts the clock when the toast opens or its timeout changes
	def arm
		const ms = store.open ? store.shownTimeout : 0
		return if ms == #armedFor
		clearTimeout(#timer) if #timer
		#timer = null
		#armedFor = ms
		#left = ms
		run! unless held

	def run
		return if #timer or #left <= 0 or held
		#startedAt = Date.now!
		#timer = setTimeout(&, #left) do
			#timer = null
			#left = 0
			finish('timeout')

	def stop
		return unless #timer
		clearTimeout(#timer)
		#timer = null
		# a toast held to the last moment gets a little longer once let go, not an instant exit
		#left = Math.max(1500, #left - (Date.now! - #startedAt))

	def hold kind, on, e
		# focus moving between the toast's own buttons isn't leaving it
		return if kind == 'focus' and !on and e.relatedTarget and contains(e.relatedTarget)
		kind == 'hover' ? (#hover = on) : (#focus = on)
		held ? stop! : run!

	# goes: the class comes off, and the store shuts once the transition is over
	def finish reason
		return if #closing
		#closing = yes
		#shown = no
		render!
		const ms = $toast ? exitMs($toast) : 0
		const done = do
			#closing = no
			store.close!
			emit('close', { reason })
			onClose(reason) if typeof onClose == 'function'
		ms ? setTimeout(done, ms) : done!

	def handleAction
		onAction! if typeof onAction == 'function'
		emit('action')
		finish('action')

	def render
		<self.spectrum-Toast-host
			@pointerenter=hold('hover', yes, e)
			@pointerleave=hold('hover', no, e)
			@focusin=hold('focus', yes, e)
			@focusout=hold('focus', no, e)
		>
			# shut by the page while it was showing: still drawn, so it can fade from where it is
			if store.open or #leaving or #closing or #shown
				# open at once where there are no frames (rendered on a server)
				<div$toast.spectrum-Toast.{store.variantClass}
					.is-open=(#shown or !globalThis.requestAnimationFrame)
					role=(live ? store.role : 'group')
				>
					if store.icon
						<Icon.spectrum-Toast-typeIcon name=store.icon>
					<div.spectrum-Toast-body>
						<div.spectrum-Toast-content>
							<slot> store.message
						if store.actionLabel
							<Button variant='light' treatment='outline' label=store.actionLabel @click.stop=handleAction>
					if store.dismissable
						<div.spectrum-Toast-buttons>
							<CloseButton static='white' label=store.closeLabel @click.stop=finish('button')>

connectStore(Toast, ToastStore)

# Where the toasts that `toast()` makes come up: one per page, usually in the app's root.
#
#   <ToastRegion>                                  # bottom center
#   <ToastRegion placement='top' alignment='end'>
#
# It shows the queue's oldest few (`max`, 3 by default; the rest wait their turn), oldest
# nearest the edge so a new one never moves the others, and is a labelled landmark (`label`, "Notifications"). It announces each new
# toast through two live regions that are always in the page, since a live region added along
# with its words is often not read: negative ones at once, the others at the next pause.
export tag ToastRegion
	prop placement = 'bottom'
	prop alignment = 'center'
	prop label = 'Notifications'
	prop max = 3
	# a queue of its own instead of the app's, for a region `toast()` shouldn't reach (a demo)
	prop queue = null

	#announced = new Set

	get shownQueue
		queue or toastQueue

	def rendered
		shownQueue.set('max', max) if shownQueue.max != max
		# say each toast once, as it is first shown
		for item in shownQueue.shown when !#announced.has(item.id)
			#announced.add(item.id)
			const where = item.variant == 'negative' ? $assertive : $polite
			where.textContent = ''
			setTimeout(&, 50) do where.textContent = item.message

	# the toast has faded out: off the queue, and `onClose` told how it went
	def closed item, e
		const reason = (e and e.detail and e.detail.reason) or 'hide'
		shownQueue == toastQueue ? closeToast(item.id, reason) : shownQueue.remove(item.id)

	def acted item
		actOnToast(item.id) if shownQueue == toastQueue

	def render
		<self.spectrum-ToastRegion.-{placement}.-{alignment} role='region' aria-label=label>
			<div.spectrum-ToastRegion-list>
				for item in shownQueue.shown
					<Toast key=item.id store=item live=no @close.stop=closed(item, e) @action.stop=acted(item)>
			<div$polite.spectrum-ToastRegion-live aria-live='polite'>
			<div$assertive.spectrum-ToastRegion-live aria-live='assertive'>
