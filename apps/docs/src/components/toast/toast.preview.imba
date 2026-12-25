import { Toast, ToastStore, ToastRegion, toast } from 'simba/toast'
import { Button } from 'simba/button'
import { t } from '../../i18n/index'

# Renders a Toast for the docs from the playground's values (see toast.docs.ts), carried into the
# tag by one ToastStore; closing it writes `open` back. Under it, a button sends a toast with the
# same values (and its real timeout, 5 seconds by default) through the app's own `toast()` to a
# ToastRegion at the foot of the window.
#
# Both hand the toast two functions, `onAction` and `onClose`, as a page would, and a log under
# them shows each call as it happens: press Undo, close one, or let one run out.
export tag ToastPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = ToastStore.create!
	# the last few calls, newest first
	#calls = []

	def called line
		#calls = [line, ...#calls].slice(0, 4)
		imba.commit!

	def ranAction
		called('onAction()')

	def ranClose reason
		called("onClose('{reason}')")

	def closed
		change('open', no) if change

	def launch
		const { open, id, ...rest } = values
		toast({ ...rest, timeout: rest.timeout or 5000, onAction: (do ranAction!), onClose: (do(reason) ranClose(reason)) })

	def render
		store.update(values)
		<self.docs-ToastDemo>
			<Toast store=store style=styleText @close=closed onAction=(do ranAction!) onClose=(do(reason) ranClose(reason))>
			# only on the playground: the preset grid passes no `change`, and wants no button
			if change
				<Button variant='secondary' treatment='outline' label=t("components.toast.demo.show") @click=launch>
				<div.docs-ToastDemo-log aria-live='polite'>
					<span.docs-ToastDemo-logTitle> t("components.toast.demo.calls")
					if #calls.length
						for line in #calls
							<code.docs-ToastDemo-call> line
					else
						<span.docs-ToastDemo-empty> t("components.toast.demo.none")
				<ToastRegion label=t("components.toast.demo.region")>

global css .docs-ToastDemo
	display: flex
	flex-direction: column
	align-items: center
	gap: 24px

# what the two functions were called with, as code
global css .docs-ToastDemo-log
	display: flex
	flex-direction: column
	align-items: center
	gap: 4px
	min-block-size: 64px
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-neutral-subdued-content-color-default)

global css .docs-ToastDemo-logTitle
	font-weight: var(--spectrum-bold-font-weight)

global css .docs-ToastDemo-call
	font-family: var(--spectrum-code-font-family-stack)
	color: var(--spectrum-neutral-content-color-default)
