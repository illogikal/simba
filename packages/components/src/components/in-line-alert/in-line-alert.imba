# All of the InLineAlert's styles: Spectrum's in-line alert CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './in-line-alert.styles'
import { InLineAlertStore } from './in-line-alert.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'
import { Button } from '../button/button'

export * from './in-line-alert.store'

# Spectrum in-line alert: the boxed message that sits in the page itself, where what it is
# about is — not over it like a dialog, and not off in a corner like a toast. Its own data
# lives in an InLineAlertStore (in-line-alert.store.imba).
#
#   <InLineAlert header='Saved' content='Your changes are live.' variant='positive'>
#   <InLineAlert store=problem variant='negative' live='assertive' dismissible>
#   <InLineAlert header='Payment'>                     # the words as children instead
#     "We could not take the payment."
#     <ButtonGroup slot='footer'>…                     # buttons of your own
#
# Emits `dismiss` when its button is pressed, having already taken itself off the page.
export tag InLineAlert
	def handleDismiss
		store.dismiss!
		emit('dismiss')

	def render
		<self.spectrum-InLineAlert-host>
			if store.isOpen
				<div.spectrum-InLineAlert.{store.variantClass}
					role=store.role
					style=store.ownColorStyle
				>
					<div.spectrum-InLineAlert-header>
						<slot name='header'> store.header
						if store.showsIcon
							<Icon.spectrum-InLineAlert-icon name=store.icon size='M'>
					<div.spectrum-InLineAlert-content>
						<slot> store.content
					if store.showsFooter
						<div.spectrum-InLineAlert-footer>
							<slot name='footer'>
								<Button
									variant='secondary'
									treatment='outline'
									label=store.dismissLabel
									@click=handleDismiss
								>

connectStore(InLineAlert, InLineAlertStore)
