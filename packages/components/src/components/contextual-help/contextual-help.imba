# All of the ContextualHelp's styles: Spectrum's contextual help CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './contextual-help.styles'
import { ContextualHelpStore } from './contextual-help.store'
import { connectStore } from '../../lib/store-tag'
import { ActionButton } from '../action-button/action-button'
import { Popover } from '../popover/popover'
import { Link } from '../link/link'

export * from './contextual-help.store'

let helps = 0

# Spectrum contextual help: a small quiet button beside a field or a heading that opens a few
# words about it, and perhaps a link to the rest. Its data lives in a ContextualHelpStore
# (contextual-help.store.imba):
#
#   <ContextualHelp heading='Permissions' body='Editors can change anything but who else edits.'>
#   <ContextualHelp icon='help' heading='Formats' linkLabel='All formats' linkHref='/formats'>
#       <p> "PNG, JPEG and WebP, up to 20 MB."
#
# The words open in a Popover (Spectrum's card, with no tip, as Spectrum draws it) that is a
# non-modal dialog named by its heading. Escape or a press outside shuts it and gives the button
# back. It is for a sentence or two and a link: a form, or anything to fill in, wants a Popover
# of its own.
export tag ContextualHelp
	#id = "spectrum-ContextualHelp-{++helps}"
	# The card is drawn the first time it opens, not before: a page of forms can carry dozens of
	# these, nearly all of them never opened, and each card is a popover with a store of its own.
	# Once drawn it stays, so it can animate shut and open again like any popover.
	#drawn = no

	def toggle
		store.setOpen(!store.open)
		emit('open', store.open)

	def handlePopover e
		const open = !!e.detail
		return if open == store.open
		store.setOpen(open)
		emit('open', open)

	def handleDismiss
		const button = $button and $button.querySelector('button')
		button.focus! if button

	# The dialog is named by its heading when it has one, and by the button's words otherwise.
	# Attributes, not `=`, so an absent one is absent rather than the word "null".
	def rendered
		const card = $card
		if card
			if store.heading
				card.setAttribute('aria-labelledby', "{#id}-heading")
				card.removeAttribute('aria-label')
			else
				card.removeAttribute('aria-labelledby')
				card.setAttribute('aria-label', store.buttonLabel)
		# the button says it opens a dialog, and whether it is open
		const button = $button and $button.querySelector('button')
		if button
			button.setAttribute('aria-haspopup', 'dialog')
			button.setAttribute('aria-expanded', store.open ? 'true' : 'false')

	def render
		<self.spectrum-ContextualHelp>
			<span$trigger.spectrum-ContextualHelp-trigger @click=toggle>
				<ActionButton$button.spectrum-ContextualHelp-button
					icon=store.workflowIcon
					label=store.buttonLabel
					hideLabel=yes
					quiet=yes
					size='XS'
					toggles=no
				>
			#drawn ||= store.open
			if #drawn
				# `card=no`: the card is Spectrum's contextual help card, drawn here
				<Popover$popup
					anchor=$trigger
					placement=store.placement
					alignment=store.alignment
					card=no
					open=store.open
					@open.stop=handlePopover
					@dismiss.stop=handleDismiss
				>
					<section$card.spectrum-Popover.is-open.spectrum-ContextualHelp-popover role='dialog'>
						if store.heading
							<h2.spectrum-ContextualHelp-heading id="{#id}-heading"> store.heading
						<div.spectrum-ContextualHelp-body>
							<slot> store.body
						if store.showsLink
							<Link.spectrum-ContextualHelp-link label=store.linkLabel href=store.linkHref>

connectStore(ContextualHelp, ContextualHelpStore)
