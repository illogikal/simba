# All of the Button's styles: Spectrum's button CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './button.styles'
import '../../lib/press.styles'
import { ButtonStore, isExplainedError, isQuietError } from './button.store'
import { findByClass } from '../../lib/server-dom'
import { connectStore, storeWarnings } from '../../lib/store-tag'
import { Icon } from '../icon/icon'
import { ProgressCircle } from '../progress-circle/progress-circle'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './button.store'

# What every Button shows, whichever element it renders (<a> or <button>). The Button's own
# children arrive in its <slot>. `display: contents` (button.styles.imba) lays the children
# out as the Button element's own, which is what Spectrum's styles expect.
tag ButtonContent
	prop store

	<self.spectrum-Button-content>
		if store.pending
			# in place of the icon, before the label (button.styles.imba keeps the label visible)
			<ProgressCircle size='S' indeterminate=yes label=store.pendingLabel>
		if store.uiIcon
			<svg.spectrum-Button-uiIcon.spectrum-UIIcon.spectrum-UIIcon-{store.uiIcon}
				viewBox=uiIconBox(store.uiIcon)
				focusable='false'
				aria-hidden='true'
			>
				for part in uiIcon(store.uiIcon)
					<path d=part.d transform=part.transform
						.spectrum-UIIcon--medium=(part.scale == 'medium')
						.spectrum-UIIcon--large=(part.scale == 'large')
					>
		if store.showIconBefore
			<Icon name=store.shownIcon size=store.size>
		unless store.hideLabel
			if store.shownLabel
				<span.spectrum-Button-label> store.shownLabel
			else
				<span.spectrum-Button-label> <slot>
		if store.showIconAfter
			<Icon name=store.shownIcon size=store.size>

# Spectrum Button. All of its data lives in a ButtonStore (button.store.imba).
#
#   <Button> "Save"
#   <Button variant='danger' treatment='outline' size='L' icon='Delete'> "Delete"
#   <Button icon='Edit' hideLabel label='Edit'>
#   <Button href='/docs' variant='secondary'> "Read the docs"
#   <Button variant='success'> "Publish"            # also danger, warning, info, light, dark
#
#   const save = createButtonStore(label: 'Save')
#   <Button store=save @click=(save.setPending(yes))>     # change `save` anywhere; the button follows
#
#   # click → pending → outcome: `action` runs with the button pending, then it shows
#   # "Saved" with a checkmark for successDuration ms (2000 by default); if it throws or
#   # takes over `timeout` ms it shows "Failed" with an alert icon for errorDuration ms.
#   # See ButtonStore.run for retries, warnings, rate limits, cancel and offline.
#   <Button action=(do(signal) await api.save(doc, signal)) successLabel='Saved' errorLabel='Failed' timeout=10000> "Save"
#
# Every store attribute (variant, size, label, pending …) reads and writes `store`, so
# attributes and an external store can be mixed; put `store=` first. While pending,
# disabled or counting down a rate limit, clicks are swallowed before they reach your @click.
#
# These attributes go to the real <button>/<a> inside, where they count:
#   name, value, form, title, aria-expanded, aria-controls, aria-haspopup, aria-pressed,
#   aria-describedby, aria-current
# e.g. <Button aria-expanded=open aria-controls='menu-1'> "Menu" (or ariaExpanded=…; null
# removes it). `focus()`, `blur()` and `click()` reach the real button too.
#
# Screen readers hear the outcome ("Sent", "Failed"), "Still sending…" and a rate limit
# through a hidden live region, since a focused button's text change isn't announced.
#
# type='submit' with action=: one click both submits the form and runs the action, so the
# work runs twice. Use one: type='submit' with the form's @submit calling store.run, or
# action= on a type='button' (the default). In development the Button warns about it.

# attributes the Button passes to the real button: property name → attribute
const PASS = {
	name: 'name'
	value: 'value'
	form: 'form'
	title: 'title'
	ariaExpanded: 'aria-expanded'
	ariaControls: 'aria-controls'
	ariaHasPopup: 'aria-haspopup'
	ariaPressed: 'aria-pressed'
	ariaDescribedBy: 'aria-describedby'
	ariaCurrent: 'aria-current'
}

# attribute → property, for attributes written on the tag
const PASS_ATTRIBUTES = Object.fromEntries(Object.entries(PASS).map(do([key, attr]) [attr, key]))

export tag Button
	# optional function run on click with the button pending, then success (store.run)
	prop action = null
	# Passed to the real button (see PASS). Accessors, not props: a plain field would go
	# through the element's own ariaExpanded/title setters and land on this wrapper.
	get name
		passed('name')
	set name value
		pass('name', value)
	get value
		passed('value')
	set value value
		pass('value', value)
	get form
		passed('form')
	set form value
		pass('form', value)
	get title
		passed('title')
	set title value
		pass('title', value)
	get ariaExpanded
		passed('ariaExpanded')
	set ariaExpanded value
		pass('ariaExpanded', value)
	get ariaControls
		passed('ariaControls')
	set ariaControls value
		pass('ariaControls', value)
	get ariaHasPopup
		passed('ariaHasPopup')
	set ariaHasPopup value
		pass('ariaHasPopup', value)
	get ariaPressed
		passed('ariaPressed')
	set ariaPressed value
		pass('ariaPressed', value)
	get ariaDescribedBy
		passed('ariaDescribedBy')
	set ariaDescribedBy value
		pass('ariaDescribedBy', value)
	get ariaCurrent
		passed('ariaCurrent')
	set ariaCurrent value
		pass('ariaCurrent', value)

	def passed key
		(#passValues or {})[key] ?? null

	def pass key, value
		#passValues ||= {}
		#passValues[key] = (value == 'null' or value == 'undefined') ? null : value
		passThrough!

	# the real <button> or <a> (on a server, Imba's DOM has no querySelector: walk the tree)
	get control
		self.querySelector ? self.querySelector('.spectrum-Button') : findByClass(self, 'spectrum-Button')

	def focus options
		control..focus(options)

	def blur
		control..blur!

	def click
		control..click!

	# Dashed attributes written on the tag (aria-expanded=…) would land on this wrapper,
	# where they mean nothing (or worse, to an accessibility checker): they're kept as the
	# matching property instead and written onto the real button.
	def setAttribute name, value
		const key = PASS_ATTRIBUTES[name]
		return super unless key
		pass(key, value)

	# what Imba's templates call for a dashed attribute (aria-expanded=…)
	def set$ name, value
		const key = PASS_ATTRIBUTES[name]
		return super unless key
		pass(key, value)

	def removeAttribute name
		const key = PASS_ATTRIBUTES[name]
		return super unless key
		pass(key, null)

	# the pass-through values onto the real button
	def passThrough
		const el = control
		return unless el
		for own key, attr of PASS
			const value = passed(key)
			if value == null
				el.removeAttribute(attr) if el.getAttribute(attr) != null
			elif el.getAttribute(attr) != String(value)
				el.setAttribute(attr, String(value))

	def rendered
		passThrough!

	def guard e
		if store.inert
			e.preventDefault!
			e.stopImmediatePropagation!

	#running = no

	# runs `action` (store.run); a cancel or a "fix the form" error ends quietly, and an error the
	# page has explained (`explained: true`) is only shown; others still reach the console after
	# the button has shown them
	def runAction
		return unless action and !store.inert
		if store.type == 'submit' and storeWarnings.enabled and !#warnedSubmit
			#warnedSubmit = yes
			console.warn("[simba] <Button type='submit' action=…>: the click submits the form and runs the action, so the work runs twice. Use type='submit' with the form's @submit calling store.run, or action= without type='submit'.")
		#running = yes
		try
			await store.run(action)
		catch error
			throw error unless isQuietError(error) or isExplainedError(error)
		finally
			#running = no

	# leaving the page mid-action stops it (its signal aborts)
	def unmount
		store.cancel! if #running

	<self.spectrum-Button-host .spectrum-Button-host--fullWidth=store.fullWidth @click.capture=guard @click=runAction>
		if store.isRoute
			# a link into this app: the router navigates without reloading the page
			<a.spectrum-Button.spectrum-Pressable
				.spectrum-Button--{store.shownVariant}
				.spectrum-Button--{store.treatment}
				.spectrum-Button--size{store.size}
				.spectrum-Button--iconOnly=store.hideLabel
				.spectrum-Button--noWrap=store.noWrap
				.is-pending=store.pending
				route-to=store.routePath
				ariaDisabled=(store.inert ? 'true' : null)
				ariaBusy=(store.pending ? 'true' : null)
				ariaLabel=store.accessibleLabel
			>
				<ButtonContent store=store> <slot> store.label
		elif store.isLink
			# any other link; `.external` stops the router from catching mailto:, tel: and similar
			<a.spectrum-Button.external.spectrum-Pressable
				.spectrum-Button--{store.shownVariant}
				.spectrum-Button--{store.treatment}
				.spectrum-Button--size{store.size}
				.spectrum-Button--iconOnly=store.hideLabel
				.spectrum-Button--noWrap=store.noWrap
				.is-pending=store.pending
				href=store.href
				target=(store.linkTarget or '')
				rel=(store.linkRel or '')
				ariaDisabled=(store.inert ? 'true' : null)
				ariaBusy=(store.pending ? 'true' : null)
				ariaLabel=store.accessibleLabel
			>
				<ButtonContent store=store> <slot> store.label
		elif store.href
			# a disabled link: no href, so it can't be followed or focused
			<a.spectrum-Button.is-disabled.spectrum-Pressable
				.spectrum-Button--{store.shownVariant}
				.spectrum-Button--{store.treatment}
				.spectrum-Button--size{store.size}
				.spectrum-Button--iconOnly=store.hideLabel
				.spectrum-Button--noWrap=store.noWrap
				role='link'
				ariaDisabled='true'
				ariaLabel=store.accessibleLabel
			>
				<ButtonContent store=store> <slot> store.label
		else
			<button.spectrum-Button.spectrum-Pressable
				.spectrum-Alarmed=(store.outcome == 'error' or store.outcome == 'warning')
				.spectrum-Button--{store.shownVariant}
				.spectrum-Button--{store.treatment}
				.spectrum-Button--size{store.size}
				.spectrum-Button--iconOnly=store.hideLabel
				.spectrum-Button--noWrap=store.noWrap
				.is-pending=store.pending
				.is-disabled=store.waiting
				type=store.type
				disabled=store.disabled
				# pending or counting down: aria-disabled, not disabled, so focus stays put
				ariaDisabled=(store.pending or store.waiting ? 'true' : null)
				ariaBusy=(store.pending ? 'true' : null)
				ariaLabel=store.accessibleLabel
			>
				<ButtonContent store=store> <slot> store.label
		# visually hidden; outside the real button so it isn't part of its name
		<span.spectrum-Button-status role='status'> store.announcement

connectStore(Button, ButtonStore)
