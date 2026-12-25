# All of the AlertBanner's styles: Spectrum's alert banner CSS, copied into Imba by
# `bun run styles`, and the tag's own rules (the positive and warning variants among them) in
# the file's "Local styles" section.
import './alert-banner.styles'
import { AlertBannerStore } from './alert-banner.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'
import { Button } from '../button/button'
import { CloseButton } from '../close-button/close-button'
import { Divider } from '../divider/divider'

export * from './alert-banner.store'

# Spectrum alert banner: a bar across the top of a page or a panel with something about the
# whole app (a lost connection, an ending session, a new version), and perhaps one thing to do
# about it. Its data lives in an AlertBannerStore (alert-banner.store.imba):
#
#   <AlertBanner text='A new version is ready.' actionLabel='Reload' @action=reload>
#   <AlertBanner variant='warning' dismissable=no> "Payments are paused for maintenance."
#
# `action` fires for the button, `close` for the close button, which also shuts the banner.
# A negative banner is a live `alert`, read out at once; the others are a `status`, read out
# at the next pause. It is for the whole app: a message about one part of a page is an
# InLineAlert, and one that comes and goes a Toast.
export tag AlertBanner
	def handleAction
		emit('action')

	def handleClose
		store.close!
		emit('close')

	def render
		<self.spectrum-AlertBanner-host>
			<div.spectrum-AlertBanner.{store.variantClass} .is-open=store.open .spectrum-AlertBanner--onLight=store.onLight role=store.role>
				<div.spectrum-AlertBanner-body>
					<div.spectrum-AlertBanner-content>
						if store.icon
							<Icon.spectrum-AlertBanner-icon name=store.icon>
						<p.spectrum-AlertBanner-text>
							<slot> store.text
					if store.actionLabel
						<Button variant=store.buttonVariant treatment='outline' label=store.actionLabel @click=handleAction>
				if store.dismissable
					<div.spectrum-AlertBanner-end>
						<Divider vertical=yes size='S' static=store.closeStatic>
						<CloseButton static=store.closeStatic label=store.closeLabel @click=handleClose>

connectStore(AlertBanner, AlertBannerStore)
