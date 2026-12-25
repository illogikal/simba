# All of the Detail's styles are Spectrum's typography CSS (typography/typography.styles.imba),
# shared by Heading, Body, Detail and Code, and the tag's own rules in its "Local styles".
import '../typography/typography.styles'
import './detail.styles'
import { DetailStore } from './detail.store'
import { connectStore } from '../../lib/store-tag'

export * from './detail.store'

# Spectrum detail: the small capitals that label a group or say when something happened. All of its data lives in a DetailStore (detail.store.imba):
#
#   <Detail> "Last edited"
#   <Detail size='L' light> "Section"
#
# The tag itself is a wrapper that takes no room (`display: contents`); the element inside it
# carries Spectrum's classes, so the spacing a <Typography> puts between its children, which
# Spectrum writes against those classes, still finds it. Put several in a <Typography> for
# Spectrum's margins between them.
export tag Detail
	<self.spectrum-Detail-host>
		<span.spectrum-Detail.{store.classes} .spectrum-Detail--inline=store.inline style=store.hookStyle>
			# Spectrum puts its variants inside the element, as <strong>, <em>, or a span for both.
			if store.strong and store.emphasized
				<span.spectrum-Detail-strong.spectrum-Detail-emphasized>
					<slot> store.text
			elif store.strong
				<strong.spectrum-Detail-strong>
					<slot> store.text
			elif store.emphasized
				<em.spectrum-Detail-emphasized>
					<slot> store.text
			else
				<slot> store.text

connectStore(Detail, DetailStore)
