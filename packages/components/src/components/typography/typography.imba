# All of the Typography's styles: Spectrum's typography CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section. Heading, Body, Detail and Code
# are drawn with the same file.
import './typography.styles'
import { TypographyStore } from './typography.store'
import { connectStore } from '../../lib/store-tag'

export * from './typography.store'

# Spectrum typography: a block of Headings, Bodies, Details and Codes with Spectrum's own spacing
# between them — the margin above a heading, the gap between two paragraphs. On their own the
# four have none, so they can sit in a card or a cell without pushing it apart. Its data lives
# in a TypographyStore (typography.store.imba):
#
#   <Typography>
#       <Heading size='L'> "Billing"
#       <Body> "Your plan renews on the first of the month."
#       <Detail> "Last changed in March"
#
#   <Typography lang='ja'> …                  # Spectrum's CJK faces and sizes
export tag Typography
	# an attribute rather than `lang=`, which would write the word "null" for no language
	def rendered
		if store.lang
			self.setAttribute('lang', store.lang)
		else
			self.removeAttribute('lang')

	<self.spectrum-Typography>
		<slot>

connectStore(Typography, TypographyStore)
