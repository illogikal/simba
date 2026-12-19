# All of the IllustratedMessage's styles: Spectrum's illustrated message CSS, copied into Imba
# by `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './illustrated-message.styles'
import { IllustratedMessageStore } from './illustrated-message.store'
import { connectStore } from '../../lib/store-tag'

export * from './illustrated-message.store'

# The drawings, as one tag each so the message's markup stays readable. They are decoration:
# the heading and the description say what has happened, so each is hidden from a reader.
export tag Illustration
	prop name = 'upload'

	def render
		# The class goes on the <svg> itself, not on this wrapper: Spectrum's rules for an
		# illustration set its colour and the space under it, and it carries its own size the
		# way Spectrum's own illustrations do — an <svg> with a viewBox and nothing else is
		# drawn at nothing by nothing inside a flex column.
		<self.isn-Illustration role='presentation' ariaHidden='true'>
			<svg.spectrum-IllustratedMessage-illustration
				viewBox='0 0 200 100'
				width='200'
				height='100'
				focusable='false'
				aria-hidden='true'
				fill='none'
				stroke='currentColor'
				stroke-linecap='round'
				stroke-linejoin='round'
			>
				if name == 'upload'
					# a tray, with a page coming up out of it
					<path stroke-width='3' d='M40 62v22a4 4 0 0 0 4 4h112a4 4 0 0 0 4-4V62'>
					<path stroke-width='3' d='M100 72V16'>
					<path stroke-width='3' d='M78 38l22-22 22 22'>
					<path stroke-width='2' d='M40 62h34l8 12h36l8-12h34'>
				elif name == 'notFound'
					# an empty frame, and a glass held over it
					<rect stroke-width='3' x='34' y='22' width='92' height='64' rx='4'>
					<path stroke-width='2' d='M34 68l24-22 18 16 14-12 20 18'>
					<circle stroke-width='3' cx='136' cy='44' r='22'>
					<path stroke-width='3' d='M152 60l16 16'>
					<path stroke-width='2' d='M128 36l16 16M144 36l-16 16'>
				elif name == 'error'
					# a page with a corner turned, and the mark that says to stop
					<path stroke-width='3' d='M56 10h52l28 28v36'>
					<path stroke-width='3' d='M136 88H60a4 4 0 0 1-4-4V10'>
					<path stroke-width='2' d='M108 10v24a4 4 0 0 0 4 4h24'>
					<circle stroke-width='3' cx='150' cy='70' r='22'>
					<path stroke-width='3' d='M150 60v12'>
					<path stroke-width='3' d='M150 80v1'>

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
