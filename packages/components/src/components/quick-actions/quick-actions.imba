# All of the QuickActions styles. Spectrum's own package for this one is from before its
# tokens — it reads `--spectrum-global-*` and `--spectrum-alias-*`, which nothing in this
# library declares — so the bar is drawn here from the tokens the rest of simba uses, in the
# file's "Local styles" section (COMPONENT_NOTES.md, batch 12). The buttons inside it are
# <ActionButton>s, which bring their own CSS.
import './quick-actions.styles'
import { QuickActionsStore } from './quick-actions.store'
import { connectStore } from '../../lib/store-tag'

export * from './quick-actions.store'

# Spectrum quick actions: the little bar of buttons that appears over a thing — an asset card,
# a picture, a row — with the two or three things you would do to it. Its own data lives in a
# QuickActionsStore (quick-actions.store.imba); the buttons are its children.
#
#   <AssetCard …>
#       <QuickActions>
#           <ActionButton icon='Edit' label='Edit' hideLabel quiet>
#           <ActionButton icon='Delete' label='Delete' hideLabel quiet>
#
#   <QuickActions placement='bottom-start' overlay>…
#   <QuickActions store=myStore onHover=no>…        # a page that shows it itself
#
# By default the bar shows while the pointer is over whatever holds it, and while anything in
# there has the keyboard — the second half is what makes it reachable without a mouse, and it
# is the half that is usually left out. The bar positions itself against the nearest
# positioned ancestor, so the thing it belongs to needs a `position` of its own; the local
# styles give a card or a figure one if it has none.
export tag QuickActions
	# the element the bar watches: whatever holds it
	get host
		self.parentElement

	def handleEnter
		store.setOpen(yes) if store.onHover
	def handleLeave
		store.setOpen(no) if store.onHover
	def handleFocusIn
		store.setOpen(yes) if store.onHover
	def handleFocusOut e
		return unless store.onHover
		# focus moving between two buttons in the bar is not focus leaving it
		const next = e.relatedTarget
		return if next and host and host.contains(next)
		store.setOpen(no)

	def mount
		return unless host and host.addEventListener
		#enter = do handleEnter!
		#leave = do handleLeave!
		#focusIn = do handleFocusIn!
		#focusOut = do(e) handleFocusOut(e)
		host.addEventListener('pointerenter', #enter)
		host.addEventListener('pointerleave', #leave)
		host.addEventListener('focusin', #focusIn)
		host.addEventListener('focusout', #focusOut)

	def unmount
		return unless host and host.removeEventListener
		host.removeEventListener('pointerenter', #enter)
		host.removeEventListener('pointerleave', #leave)
		host.removeEventListener('focusin', #focusIn)
		host.removeEventListener('focusout', #focusOut)

	def render
		<self.spectrum-QuickActions.{store.placementClass}
			.is-open=store.shown
			.spectrum-QuickActions--overlay=store.overlay
			role='group'
			ariaLabel=(store.label or null)
			# Hidden from readers and from the keyboard while it is down, rather than merely
			# transparent: a button nobody can see is not a button anybody should reach.
			ariaHidden=(store.shown ? null : 'true')
		>
			<div.spectrum-QuickActions-bar>
				<slot>

connectStore(QuickActions, QuickActionsStore)
