# All of the Underlay's styles: Spectrum's underlay CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './underlay.styles'
import { UnderlayStore } from './underlay.store'
import { connectStore } from '../../lib/store-tag'

export * from './underlay.store'

# Spectrum underlay: the dimmed layer behind an overlay, for an overlay a page builds itself.
# Its data lives in an UnderlayStore (underlay.store.imba):
#
#   <Underlay open=panelOpen @press=(panelOpen = no)>
#   <Underlay open=saving contained>           # dims its positioned parent only
#
# Modal, Dialog and Drawer don't use it: they are native `<dialog>`s, and the browser draws their
# backdrop. It fades with Spectrum's own timing and takes presses only while it is open, so a
# shut one is never in the way. It is not focusable and says nothing to a screen reader: what
# it dims behind is the overlay's business, and the overlay is what has to be reachable.
#
# `press` fires when it is pressed, which is how a page closes the overlay over it.
export tag Underlay
	def handlePress e
		emit('press') if store.open

	<self.spectrum-Underlay
		.is-open=store.open
		.spectrum-Underlay--contained=store.contained
		ariaHidden='true'
		@click=handlePress
	>

connectStore(Underlay, UnderlayStore)
