# All of the Card's styles: Spectrum's card CSS, copied into Imba by `bun run styles`, and the
# tag's own rules in the file's "Local styles" section.
import './card.styles'
import { CardStore } from './card.store'
import { connectStore } from '../../lib/store-tag'

export * from './card.store'

# Spectrum card: a thing on a page — a file, a project, a person — with its picture, its name
# and a line or two about it. Its own data lives in a CardStore (card.store.imba).
#
#   <Card title='Quarterly report' subtitle='PDF · 2.4 MB'>
#   <Card title='Lisbon' description='Two weeks in May' coverPhoto=url>
#   <Card title='Draft' quiet orientation='horizontal'>
#   <Card title='Pick me' selectable @select=(do console.log($1.detail.selected))>
#
# The words come from the store; anything richer goes in as children. A `preview` slot takes
# the place of the cover photo (a video still, a stack of thumbnails, a drawing of your own),
# and an `actions` slot is for the buttons that sit on the card.
#
# A selectable card is a real `<button>`-like control: it answers a click, Enter and Space, and
# reports itself as pressed. Its name comes from its own words rather than an `aria-label`: a
# label that does not repeat the visible title is a name a person cannot say out loud, which
# is what `label-content-name-mismatch` is about. A card with nothing but a picture needs a
# title, or a name from whatever it sits in.
#
# A card that is not selectable is a panel, and whatever is inside it — a link, a button — is
# what a person interacts with.
#
# A card with an `href` is a link, drawn the way a block link usually is: the title is the
# `<a>`, and the link's box is stretched over the whole card, so a click anywhere follows it
# while the link's name stays the title alone. Buttons in the `actions` slot sit above the
# stretched box and keep their own clicks. The card wears the focus ring when the link has it.
#
#   <Card title='Get started' description='Install and render a button' href='/get-started'>
export tag Card
	def pick e
		return unless store.selectable
		store.toggle!
		emit('select', { selected: store.selected })

	# `tabindex` is set on the element rather than written into the markup: Imba puts a value of
	# ours through the `tabIndex` property, and a property set to null reads back as 0 — which
	# would put every card in the tab order, selectable or not.
	def rendered
		if store.selectable
			$card.setAttribute('tabindex', '0')
		else
			$card.removeAttribute('tabindex')

	# the ring goes on the card, which is what a person sees as the link
	def linkFocus e
		$card.classList.toggle('is-linkFocused', e.type == 'focusin' and e.target.matches(':focus-visible'))

	def handleKeydown e
		return unless store.selectable
		return unless e.key == 'Enter' or e.key == ' '
		e.preventDefault!
		pick(e)

	<self.spectrum-Card-host>
		<div$card.spectrum-Card
			.{store.variantClass}
			.{store.orientationClass}
			.is-selected=store.selected
			.is-drop-target=store.dropTarget
			.spectrum-Card-pickable=store.selectable
			.spectrum-Card--link=store.isLink
			role=(store.selectable ? 'button' : null)
			ariaPressed=(store.selectable ? (store.selected ? 'true' : 'false') : null)
			@click=pick
			@keydown=handleKeydown
			@focusin=linkFocus
			@focusout=linkFocus
		>
			# the preview takes the place of the cover photo: a card has one picture, however
			# it is drawn
			<div.spectrum-Card-preview>
				<slot name='preview'>
					if store.coverPhoto
						<div.spectrum-Card-coverPhoto style=store.coverPhotoStyle role='presentation'>
			if store.hasBody
				<div.spectrum-Card-body>
					<div.spectrum-Card-header>
						if store.title
							<{store.titleTag}.spectrum-Card-title>
								if store.isLink
									<a.spectrum-Card-link href=store.href> store.title
								else
									store.title
						<div.spectrum-Card-actionButton>
							<slot name='actions'>
					if store.subtitle
						<div.spectrum-Card-subtitle> store.subtitle
					if store.description
						<div.spectrum-Card-content>
							<div.spectrum-Card-description> store.description
			if store.footer and !store.horizontal
				<div.spectrum-Card-footer> store.footer
			<slot>

connectStore(Card, CardStore)
