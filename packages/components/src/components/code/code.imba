# All of the Code's styles are Spectrum's typography CSS (typography/typography.styles.imba),
# shared by Heading, Body, Detail and Code, and the tag's own rules in its "Local styles".
import '../typography/typography.styles'
import './code.styles'
import { CodeStore } from './code.store'
import { connectStore } from '../../lib/store-tag'

export * from './code.store'

# Spectrum code: a name, a value or a line of code, in Spectrum's code face. All of its data lives in a CodeStore (code.store.imba):
#
#   <Code> "bun run check"
#   <Code size='L'> "--spectrum-gray-100"
#
# The tag itself is a wrapper that takes no room (`display: contents`); the element inside it
# carries Spectrum's classes, so the spacing a <Typography> puts between its children, which
# Spectrum writes against those classes, still finds it. Put several in a <Typography> for
# Spectrum's margins between them.
export tag Code
	<self.spectrum-Code-host>
		# a <pre> round it for a block that keeps its line breaks; a span that stays out of the
		# layout otherwise (an element chosen at render time: a method with a <slot> in it
		# doesn't compile)
		<{store.pre ? 'pre' : 'span'}.spectrum-Code-wrap .spectrum-Code-pre=store.pre>
			<code.spectrum-Code.{store.classes} .spectrum-Code--inline=store.inline style=store.hookStyle>
				# Spectrum puts its variants inside the element, as <strong>, <em>, or a span for both.
				if store.strong and store.emphasized
					<span.spectrum-Code-strong.spectrum-Code-emphasized>
						<slot> store.text
				elif store.strong
					<strong.spectrum-Code-strong>
						<slot> store.text
				elif store.emphasized
					<em.spectrum-Code-emphasized>
						<slot> store.text
				else
					<slot> store.text

connectStore(Code, CodeStore)
