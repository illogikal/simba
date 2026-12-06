import { onSnapshot } from 'mobx-state-tree'
import { docs } from '../registry'
import { previews } from '../../components/previews.generated'
import { createPlayground } from '../playground'
import { CodeBlock } from '../code-block'
import { Button } from 'imba-spectrum-next/button'

# One component: its preview, its presets as one-click chips, and its code.
tag PreviewCard
	prop spec
	playground = null
	show_code = no
	#off = null

	def init_playground
		playground = createPlayground(spec)
		playground.applyPreset(spec.presets[0].name) if spec.presets and spec.presets.length

	def mount
		init_playground! unless playground
		#off = onSnapshot(playground) do imba.commit!

	def unmount
		#off..call!

	def render
		init_playground! unless playground
		const Preview = previews[spec.id]
		<self.isn-PreviewCard>
			<header.isn-PreviewCard-head>
				<h2.isn-H3> <a route-to="/components/{spec.id}"> spec.name
				<Button size='S' variant='secondary' treatment=(show_code ? 'fill' : 'outline') icon='Code'
					@click=(show_code = !show_code)
				> show_code ? 'Hide code' : 'Code'
			<p.isn-Help> spec.description
			<div.isn-Stage-canvas.isn-Stage-canvas--{playground.stage}.isn-PreviewCard-stage>
				if Preview
					<{Preview} values=playground.valueMap style_text=''>
			if spec.presets and spec.presets.length > 1
				<div.isn-Chips role='group' aria-label="{spec.name} presets">
					for p in spec.presets
						<button.isn-Chip
							type='button'
							aria-pressed=(playground.preset == p.name ? 'true' : 'false')
							.is-selected=(playground.preset == p.name)
							@click=playground.applyPreset(p.name)
						> p.name
			if show_code
				<CodeBlock title="{spec.name}.imba" code=playground.code>

# Every documented component on one page.
export tag PreviewPage
	<self.isn-PreviewPage>
		<h1.isn-H1> "Preview components"
		<p.isn-DocPage-description>
			"Every component in imba-spectrum-next. Switch presets to see its variants, open the code to copy it, "
			"or go to a component's page for every option. The theme switcher at the top applies here too."
		<div.isn-PreviewGrid>
			for spec in docs
				<PreviewCard key=spec.id spec=spec>
