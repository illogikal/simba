# All of the Heading's styles are Spectrum's typography CSS (typography/typography.styles.imba),
# shared by Heading, Body, Detail and Code, and the tag's own rules in its "Local styles".
import '../typography/typography.styles'
import './heading.styles'
import { HeadingStore } from './heading.store'
import { connectStore } from '../../lib/store-tag'

export * from './heading.store'

# Spectrum heading: the title of a page or a section, in Spectrum's type scale. All of its data lives in a HeadingStore (heading.store.imba):
#
#   <Heading size='XL'> "Billing"
#   <Heading size='M' level=2 serif> "Your plan"
#   <Heading size='S' weight='heavy'> "Invoices"
#
# The tag itself is a wrapper that takes no room (`display: contents`); the element inside it
# carries Spectrum's classes, so the spacing a <Typography> puts between its children, which
# Spectrum writes against those classes, still finds it. Put several in a <Typography> for
# Spectrum's margins between them.
export tag Heading
	<self.spectrum-Heading-host>
		# the element follows the outline, the classes the look: an h3 can be drawn XL
		<{"h{store.shownLevel}"}.spectrum-Heading.{store.classes} .spectrum-Heading--inline=store.inline style=store.hookStyle>
			# Spectrum puts its variants inside the element, as <strong>, <em>, or a span for both.
			if store.strong and store.emphasized
				<span.spectrum-Heading-strong.spectrum-Heading-emphasized>
					<slot> store.text
			elif store.strong
				<strong.spectrum-Heading-strong>
					<slot> store.text
			elif store.emphasized
				<em.spectrum-Heading-emphasized>
					<slot> store.text
			else
				<slot> store.text

connectStore(Heading, HeadingStore)
