# The Clickout's own styles. Spectrum has nothing to say about this one: it is behaviour, not
# a thing to look at.
import './clickout.styles'
import { ClickoutStore } from './clickout.store'
import { connectStore } from '../../lib/store-tag'

export * from './clickout.store'

# Clickout: tells a page when a press landed outside what it wraps. Its own data lives in a
# ClickoutStore (clickout.store.imba).
#
#   <Clickout @outside=(do menu.close!)>
#       <div.menu> …
#
#   <Clickout on='click' @outside=dismiss @inside=keep>
#   <Clickout enabled=open includeBlur>       # also when the page itself loses focus
#
# Every dismissable thing needs this and each one writes it again: the listener on the
# document, the `contains` check, the removal on unmount, the care not to count the press that
# opened it. It is one tag here instead.
#
# `outside` and `inside` both carry the original event as `detail.event`, so a page can see
# what was pressed and where.
#
# Escape is not part of this: a key is not a press, and a page that answers one usually wants
# to answer the other differently. Listen for it where the thing being dismissed lives.
export tag Clickout
	def handlePress e
		return unless store.watching
		# composedPath, not target: a press inside a shadow root reports the host as its
		# target, which would read as a press outside whatever that host holds
		const path = e.composedPath ? e.composedPath! : [e.target]
		const inside = path.includes(self) or self.contains(e.target)
		emit(inside ? 'inside' : 'outside', { event: e })

	def handleBlur e
		return unless store.watching and store.includeBlur
		# the page itself lost focus: a press in an iframe, a plugin panel, another window
		emit('outside', { event: e })

	def mount
		#press = do(e) handlePress(e)
		#blur = do(e) handleBlur(e)
		# captured, so a handler that stops the event on its way up does not hide the press
		document.addEventListener(store.on, #press, yes)
		#watched = store.on
		window.addEventListener('blur', #blur)

	def unmount
		document.removeEventListener(#watched, #press, yes)
		window.removeEventListener('blur', #blur)

	# The event to watch can be changed while the tag is in the page, so the listener follows.
	def rendered
		return unless #press and #watched and #watched != store.on
		document.removeEventListener(#watched, #press, yes)
		document.addEventListener(store.on, #press, yes)
		#watched = store.on

	<self.spectrum-Clickout>
		<slot>

connectStore(Clickout, ClickoutStore)
