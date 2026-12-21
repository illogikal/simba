import { Button } from 'simba/button'
import { highlight, languageFor } from './highlight'
import { t } from '../i18n/index'

# A code sample with a Copy button, highlighted by highlight.ts. The language comes from the
# title (a file name, or 'Terminal' for shell), or `language` when the title says nothing
# (always pass it with a translated title like t('getStarted.terminal')).
#   <CodeBlock code="bun add …" title='Terminal'>
#   <CodeBlock code=snippet title='Use a component' language='imba'>
export tag CodeBlock
	prop code = ''
	prop title = ''
	prop language = null
	copied = no
	#timer = null

	def copy
		try
			await globalThis.navigator.clipboard.writeText(code)
			copied = yes
		catch
			copied = no
		globalThis.clearTimeout(#timer)
		#timer = globalThis.setTimeout((do
			copied = no
			imba.commit!
		), 1500)
		imba.commit!

	<self.docs-CodeBlock>
		<div.docs-CodeBlock-bar>
			<span.docs-CodeBlock-title> title
			<Button size='S' variant='secondary' treatment='outline' icon='Copy' @click=copy>
				copied ? t('codeBlock.copied') : t('codeBlock.copy')
		# the tokens join back into exactly `code`, so what is copied is what is shown;
		# focusable, so long lines can be scrolled from the keyboard
		<pre.docs-Pre tabindex='0'> <code.docs-Code>
			for token in highlight(code, language or languageFor(title))
				<span className=(token.kind ? "docs-Code-{token.kind}" : '')> token.text
