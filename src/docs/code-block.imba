import { Button } from '../components/button/button'

# A code sample with a Copy button.
#   <CodeBlock code="bun add …" title='Terminal'>
export tag CodeBlock
	prop code = ''
	prop title = ''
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

	<self.isn-CodeBlock>
		<div.isn-CodeBlock-bar>
			<span.isn-CodeBlock-title> title
			<Button size='S' variant='secondary' treatment='outline' icon='Copy' @click=copy>
				copied ? 'Copied' : 'Copy'
		<pre.isn-Pre> <code> code
