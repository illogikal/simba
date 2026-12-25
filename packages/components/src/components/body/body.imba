# All of the Body's styles are Spectrum's typography CSS (typography/typography.styles.imba),
# shared by Heading, Body, Detail and Code, and the tag's own rules in its "Local styles".
import '../typography/typography.styles'
import './body.styles'
import { BodyStore } from './body.store'
import { connectStore } from '../../lib/store-tag'

export * from './body.store'

# Spectrum body: running text, in Spectrum's type scale. All of its data lives in a BodyStore (body.store.imba):
#
#   <Body> "Anything that reads as a paragraph."
#   <Body size='L' serif> "A longer read, set in the serif."
#   <Body strong> "Read this first."
#
# The tag itself is a wrapper that takes no room (`display: contents`); the element inside it
# carries Spectrum's classes, so the spacing a <Typography> puts between its children, which
# Spectrum writes against those classes, still finds it. Put several in a <Typography> for
# Spectrum's margins between them.
export tag Body
	<self.spectrum-Body-host>
		<p.spectrum-Body.{store.classes} .spectrum-Body--inline=store.inline style=store.hookStyle>
			# Spectrum puts its variants inside the element, as <strong>, <em>, or a span for both.
			if store.strong and store.emphasized
				<span.spectrum-Body-strong.spectrum-Body-emphasized>
					<slot> store.text
			elif store.strong
				<strong.spectrum-Body-strong>
					<slot> store.text
			elif store.emphasized
				<em.spectrum-Body-emphasized>
					<slot> store.text
			else
				<slot> store.text

connectStore(Body, BodyStore)
