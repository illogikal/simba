# All of the FloatingActionButton's styles: Spectrum's CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './floating-action-button.styles'
import '../../lib/press.styles'
import { FloatingActionButtonStore } from './floating-action-button.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'

export * from './floating-action-button.store'

# Spectrum floating action button: the round button that sits over a page, for the one thing
# the page is most for — writing a message, adding a photograph.
#
#   <FloatingActionButton icon='Add' label='New message' @click=compose>
#   <FloatingActionButton variant='secondary' icon='Edit' label='Edit'>
#   <FloatingActionButton variant='danger' size='L' icon='Delete' label='Delete'>
#
# All of its data lives in a FloatingActionButtonStore (floating-action-button.store.imba).
#
# It has no text, so `label` is its accessible name and there is nothing else a reader can be
# told about it. A click is an ordinary DOM event; the button does not decide what happens.
#
# Where it floats is the page's business, not the button's. Spectrum draws a round button with
# a shadow and leaves the placing out, and so does this: it is an ordinary element until a page
# positions it. The docs page shows one way of doing that.
export tag FloatingActionButton
	def render
		<self.spectrum-FloatingActionButton-host>
			<button.spectrum-FloatingActionButton.spectrum-Pressable.{store.variantClass}.{store.sizeClass}
				type='button'
				disabled=store.disabled
				ariaLabel=(store.label or null)
			>
				<Icon.spectrum-FloatingActionButton-icon name=store.icon size=store.iconSize>

connectStore(FloatingActionButton, FloatingActionButtonStore)
