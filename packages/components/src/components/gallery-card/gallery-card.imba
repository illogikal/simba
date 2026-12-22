# Spectrum draws the gallery card in the same CSS as the card, under `.spectrum-Card--gallery`,
# so that file is what this one reads; gallery-card.styles.imba holds what the tag adds.
import '../card/card.styles'
import './gallery-card.styles'
import { GalleryCardStore } from './gallery-card.store'
import { connectStore } from '../../lib/store-tag'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './gallery-card.store'

# Spectrum gallery card: a card that is mostly its picture, for a wall of them — photographs,
# templates, covers. Its own data lives in a GalleryCardStore (gallery-card.store.imba).
#
#   <GalleryCard coverPhoto=url title='Sunset over the bridge'>
#   <GalleryCard coverPhoto=url title='Wide' ratio='16 / 9'>
#   <GalleryCard coverPhoto=url title='Pick me' selection='checkbox'>
#   <GalleryCard coverPhoto=url selection='ordered' order=2 selected>
#   <GalleryCard coverPhoto=url selection='highlight' selected>
#
# The difference from a Card is where the weight sits: the picture keeps its shape and the
# words sit under it in a band, so a row of these lines up however long the titles are. The
# picture can be a `preview` child instead of a `coverPhoto`, for anything that is not a
# single image.
#
# Picking works as it does on an asset card, with the same four `selection` values: a mark in
# the corner, a number for the order it was picked in, a tint over the whole card, or nothing
# at all. A card that can be picked is a control — click, Enter and Space — and says whether
# it is pressed.
export tag GalleryCard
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

	def handleKeydown e
		return unless store.selectable
		return unless e.key == 'Enter' or e.key == ' '
		e.preventDefault!
		pick(e)

	<self.spectrum-GalleryCard>
		<div$card.spectrum-Card.spectrum-Card--gallery
			.is-selected=store.selected
			.spectrum-GalleryCard-pickable=store.selectable
			role=(store.selectable ? 'checkbox' : null)
			ariaChecked=(store.selectable ? (store.selected ? 'true' : 'false') : null)
			ariaLabel=(store.selectable ? (store.title or 'Picture') : null)
			@click=pick
			@keydown=handleKeydown
		>
			<div.spectrum-Card-preview.spectrum-GalleryCard-preview style=store.coverPhotoStyle>
				<slot name='preview'>
				if store.selectable
					# the wash that says a card is picked sits over the picture, not under the
					# words, so a picked card reads as picked at a glance across a wall of them
					<div.spectrum-GalleryCard-selectionOverlay>
				if store.showsIndicator
					<div.spectrum-GalleryCard-selectionIndicator>
						if store.selection == 'ordered'
							<span.spectrum-GalleryCard-selectionOrder> store.shownOrder
						else
							<svg.spectrum-GalleryCard-checkmark.spectrum-UIIcon.spectrum-UIIcon-Checkmark100
								viewBox=uiIconBox('Checkmark100')
								focusable='false'
								aria-hidden='true'
							>
								for part in uiIcon('Checkmark100')
									<path d=part.d transform=part.transform
										.spectrum-UIIcon--medium=(part.scale == 'medium')
										.spectrum-UIIcon--large=(part.scale == 'large')
									>
			if store.hasBody
				<div.spectrum-Card-body.spectrum-GalleryCard-body>
					<div.spectrum-Card-header>
						if store.title
							<div.spectrum-Card-title> store.title
						<div.spectrum-GalleryCard-actions>
							<slot name='actions'>
					if store.subtitle
						<div.spectrum-Card-subtitle> store.subtitle
					if store.description
						<div.spectrum-Card-content>
							<div.spectrum-Card-description> store.description
			<slot>

connectStore(GalleryCard, GalleryCardStore)
