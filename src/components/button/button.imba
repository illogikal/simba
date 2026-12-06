# All of the Button's styles: Spectrum's button CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './button.styles'
import { ButtonStore } from './button.store'
import { connectStore, watchStore, unwatchStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'
import { ProgressCircle } from '../progress-circle/progress-circle'

export { ButtonStore, createButtonStore, BUTTON_VARIANTS, BUTTON_TREATMENTS, BUTTON_SIZES, BUTTON_STATIC_COLORS, BUTTON_TYPES } from './button.store'

# Spectrum Button. All of its data lives in a ButtonStore (button.store.imba).
#
#   <Button> "Save"
#   <Button variant='negative' treatment='outline' size='L' icon='Delete'> "Delete"
#   <Button icon='Edit' hide_label label='Edit'>
#   <Button href='/docs' variant='secondary'> "Read the docs"
#
#   const save = createButtonStore(label: 'Save')
#   <Button store=save @click=(save.setPending(yes))>     # change `save` anywhere; the button follows
#
# Optional ARIA attributes are set through their DOM properties (ariaLabel=…): this Imba
# version writes `aria-label=null` as the text "null", the property removes the attribute.
#
# Every attribute (variant, size, label, pending …) reads and writes `store`, so attributes
# and an external store can be mixed; put `store=` first. While pending or disabled, clicks
# are swallowed before they reach your @click.
export tag Button
	def createStore
		ButtonStore.create!

	def mount
		watchStore(self, do imba.commit!)

	def unmount
		unwatchStore(self)

	def guard e
		if store.inert
			e.preventDefault!
			e.stopImmediatePropagation!

	<self.isn-Button @click.capture=guard>
		if store.is_route
			# a link into this app: the router navigates without reloading the page
			<a.spectrum-Button
				.spectrum-Button--{store.variant}
				.spectrum-Button--{store.treatment}
				.spectrum-Button--size{store.size}
				.{store.static_class}=store.static_class
				.spectrum-Button--iconOnly=store.hide_label
				.spectrum-Button--noWrap=store.no_wrap
				.is-pending=store.pending
				route-to=store.route_path
				ariaDisabled=(store.inert ? 'true' : null)
				ariaBusy=(store.pending ? 'true' : null)
				ariaLabel=store.accessible_label
			>
				if store.show_icon_before
					<Icon name=store.icon size=store.size>
				unless store.hide_label
					<span.spectrum-Button-label> <slot> store.label
				if store.show_icon_after
					<Icon name=store.icon size=store.size>
				if store.pending
					<ProgressCircle size='S' indeterminate static_white=(store.static_color == 'white') label='Pending'>
		elif store.is_link
			# any other link; `.external` stops the router from catching mailto:, tel: and similar
			<a.spectrum-Button.external
				.spectrum-Button--{store.variant}
				.spectrum-Button--{store.treatment}
				.spectrum-Button--size{store.size}
				.{store.static_class}=store.static_class
				.spectrum-Button--iconOnly=store.hide_label
				.spectrum-Button--noWrap=store.no_wrap
				.is-pending=store.pending
				href=store.href
				target=(store.link_target or '')
				rel=(store.link_rel or '')
				ariaDisabled=(store.inert ? 'true' : null)
				ariaBusy=(store.pending ? 'true' : null)
				ariaLabel=store.accessible_label
			>
				if store.show_icon_before
					<Icon name=store.icon size=store.size>
				unless store.hide_label
					<span.spectrum-Button-label> <slot> store.label
				if store.show_icon_after
					<Icon name=store.icon size=store.size>
				if store.pending
					<ProgressCircle size='S' indeterminate static_white=(store.static_color == 'white') label='Pending'>
		elif store.href
			# a disabled link: no href, so it can't be followed or focused
			<a.spectrum-Button.is-disabled
				.spectrum-Button--{store.variant}
				.spectrum-Button--{store.treatment}
				.spectrum-Button--size{store.size}
				.{store.static_class}=store.static_class
				.spectrum-Button--iconOnly=store.hide_label
				.spectrum-Button--noWrap=store.no_wrap
				role='link'
				ariaDisabled='true'
				ariaLabel=store.accessible_label
			>
				if store.show_icon_before
					<Icon name=store.icon size=store.size>
				unless store.hide_label
					<span.spectrum-Button-label> <slot> store.label
				if store.show_icon_after
					<Icon name=store.icon size=store.size>
				if store.pending
					<ProgressCircle size='S' indeterminate static_white=(store.static_color == 'white') label='Pending'>
		else
			<button.spectrum-Button
				.spectrum-Button--{store.variant}
				.spectrum-Button--{store.treatment}
				.spectrum-Button--size{store.size}
				.{store.static_class}=store.static_class
				.spectrum-Button--iconOnly=store.hide_label
				.spectrum-Button--noWrap=store.no_wrap
				.is-pending=store.pending
				type=store.type
				disabled=store.disabled
				ariaDisabled=(store.pending ? 'true' : null)
				ariaBusy=(store.pending ? 'true' : null)
				ariaLabel=store.accessible_label
			>
				if store.show_icon_before
					<Icon name=store.icon size=store.size>
				unless store.hide_label
					<span.spectrum-Button-label> <slot> store.label
				if store.show_icon_after
					<Icon name=store.icon size=store.size>
				if store.pending
					<ProgressCircle size='S' indeterminate static_white=(store.static_color == 'white') label='Pending'>

connectStore(Button, ButtonStore)
