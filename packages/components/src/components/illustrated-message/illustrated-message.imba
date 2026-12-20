# All of the IllustratedMessage's styles: Spectrum's illustrated message CSS, copied into Imba
# by `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './illustrated-message.styles'
import { IllustratedMessageStore } from './illustrated-message.store'
import { connectStore } from '../../lib/store-tag'
import { illustration } from './illustrations.generated'

export * from './illustrated-message.store'
export { ILLUSTRATION_ART, illustration } from './illustrations.generated'

# The drawing over the words. They are Adobe's own Spectrum illustrations, read out of
# @spectrum-icons/illustrations by `bun run illustrations` and kept as markup
# (illustrations.generated.ts) — nothing in this library is drawn by hand.
#
# A drawing is decoration: the heading and the description say what has happened, so it is
# hidden from a screen reader.
export tag Illustration
	prop name = 'upload'

	get art
		illustration(name)

	def render
		# The class goes on the <svg> itself, not on this wrapper: Spectrum's rules for an
		# illustration set its colour and the space under it, and it carries its own size the
		# way Spectrum's own illustrations do — an <svg> with a viewBox and nothing else is
		# drawn at nothing by nothing inside a flex column.
		#
		# The shapes are drawn as real elements rather than set as markup: markup handed to
		# `innerHTML` never reaches a page rendered on a server.
		<self.isn-Illustration role='presentation' ariaHidden='true'>
			<svg.spectrum-IllustratedMessage-illustration
				viewBox="0 0 {art.width} {art.height}"
				width=art.width
				height=art.height
				focusable='false'
				aria-hidden='true'
			>
				for part in art.parts
					if part.tag == 'circle'
						<circle
							cx=part.cx
							cy=part.cy
							r=part.r
							fill=part.fill
							stroke=part.stroke
							stroke-width=part.strokeWidth
							stroke-linecap=part.strokeLinecap
							stroke-linejoin=part.strokeLinejoin
							stroke-miterlimit=part.strokeMiterlimit
							transform=part.transform
						>
					else
						<path
							d=part.d
							fill=part.fill
							stroke=part.stroke
							stroke-width=part.strokeWidth
							stroke-linecap=part.strokeLinecap
							stroke-linejoin=part.strokeLinejoin
							stroke-miterlimit=part.strokeMiterlimit
							transform=part.transform
						>

# Spectrum illustrated message: a drawing, a line that says what has happened, and a line that
# says what to do about it. For an empty list, a search with no hits, a page that is not there,
# or the middle of a drop zone. Its own data lives in an IllustratedMessageStore
# (illustrated-message.store.imba).
#
#   <IllustratedMessage illustration='notFound' heading='No results' description='Try another word'>
#   <IllustratedMessage illustration='error' heading='That page has gone' cta>
#     <Button slot='cta' variant='accent'> "Take me home"
#   <IllustratedMessage heading='Nothing yet'>
#     <svg slot='illustration'>…                  # a drawing of your own
#   <IllustratedMessage store=myStore>
export tag IllustratedMessage
	<self.isn-IllustratedMessage.spectrum-IllustratedMessage
		.spectrum-IllustratedMessage--cta=store.cta
	>
		<slot name='illustration'>
			if store.showsIllustration
				<Illustration name=store.illustration>
		<h2.spectrum-IllustratedMessage-heading>
			<slot name='heading'> store.heading
		<p.spectrum-IllustratedMessage-description>
			<slot> store.description
		if store.cta
			<div.spectrum-IllustratedMessage-accent>
				<slot name='cta'>

connectStore(IllustratedMessage, IllustratedMessageStore)
