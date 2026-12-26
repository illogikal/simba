import { connectStore } from 'simba/store-tag'
import { ActionButton } from 'simba/action-button'
import { ActionGroup } from 'simba/action-group'
import { ActionMenu, ActionMenuItem } from 'simba/action-menu'
import { Button } from 'simba/button'
import { ContextualHelp } from 'simba/contextual-help'
import { Heading } from 'simba/heading'
import { Picker } from 'simba/picker'
import { Slider } from 'simba/slider'
import { TextArea } from 'simba/text-area'
import { TextField } from 'simba/text-field'
import { Flex } from 'simba/flex'
import { Grid } from 'simba/grid'
import { t } from '../../i18n/index'
import { lookup, pause } from '../pretend'
import { PlaygroundStore, MODES, MODELS, PRESETS } from './playground.store'

const MODE_ICONS = lookup('complete=TextAlignLeft, insert=TextAdd, edit=Edit')

def say key, options = {}
	t("showcase.playground.{key}", options)

def choices group, ids
	ids.map(do(id) id + '=' + say(group + '.' + id)).join(',')

# One setting beside the editor: a slider with a short explanation of what it does.
tag PlaygroundSetting
	prop name = ''
	prop value = 0
	prop min = 0
	prop max = 1
	prop step = 0.01

	<self.showcase-Row.showcase-Playground-setting>
		<Slider.showcase-Grow label=say("settings.{name}.label") value=value min=min max=max step=step showValue=yes
			@input.self=emit('setting', { name: name, value: $1.detail.value })>
		<ContextualHelp heading=say("settings.{name}.label") body=say("settings.{name}.help")>

# A writing playground in the style of a language-model console: a preset, a mode, a model,
# three settings, and a Submit that writes into the text a word at a time — and can be stopped.
export tag PlaygroundTemplate
	def run signal
		const words = say("reply.{store.preset or 'default'}").split(' ')
		store.begin!
		let i = 0
		while i < Math.min(words.length, store.wordBudget)
			await pause(70, signal)
			store.append((store.text and !store.text.endsWith(' ') and !store.text.endsWith('\n') ? ' ' : '') + words[i])
			i += 1

	def setPreset e
		const id = e.detail.value
		store.usePreset(id, say("presets.{id}.text"), say("presets.{id}.instruction"))

	def setting e
		store.set(e.detail.name, e.detail.value)

	<self.showcase-Window.showcase-Playground>
		<Flex.showcase-Playground-bar align='center'>
			<Heading.showcase-Grow level=2 size='M' noMargin=yes> say('title')
			<Picker label=say('preset') placeholder=say('presetPlaceholder') value=store.preset options=choices('presetNames', PRESETS) @change.self=setPreset>
			<Button variant='secondary'> say('save')
			<Button variant='secondary' treatment='outline' icon='Code'> say('viewCode')
			<ActionButton icon='Share' label=say('share') hideLabel=yes>
			<ActionMenu label=say('more') quiet=yes>
				<ActionMenuItem label=say('menu.filters')>
				<ActionMenuItem label=say('menu.delete')>
		<Grid.showcase-Playground-body.showcase-Fill columns='1fr 18rem' gap='0' stackBelow='640'>
			<Flex direction='column' padding='300'>
				if store.mode != 'complete'
					<TextField fullWidth=yes label=say('instruction') placeholder=say("instructionPlaceholder.{store.mode}")
						value=store.instruction @input.self=(store.set('instruction', $1.detail.value))>
				<TextArea.showcase-Playground-text fullWidth=yes rows=16 label=say('text') placeholder=say('textPlaceholder')
					value=store.text @input.self=(store.set('text', $1.detail.value))>
				<Flex align='center'>
					<Button variant='accent' action=run.bind(self) timeout=60000 successLabel=say('done')> say('submit')
					<ActionButton icon='History' label=say('undo') hideLabel=yes disabled=!store.canUndo @click=store.undo!>
			<aside.showcase-Panel.showcase-Stack.showcase-Playground-side>
				<div>
					<p.showcase-Muted> say('mode')
					<ActionGroup compact=yes label=say('mode')>
						for mode in MODES
							<ActionButton item=yes icon=MODE_ICONS[mode] label=say("modes.{mode}") hideLabel=yes
								selected=(store.mode == mode) @click=store.set('mode', mode)>
				<Picker fullWidth=yes label=say('model') value=store.model options=choices('models', MODELS) @change.self=(store.set('model', $1.detail.value))>
				<PlaygroundSetting name='temperature' value=store.temperature @setting=setting>
				<PlaygroundSetting name='maxLength' value=store.maxLength min=1 max=4000 step=1 @setting=setting>
				<PlaygroundSetting name='topP' value=store.topP @setting=setting>

connectStore(PlaygroundTemplate, PlaygroundStore)

global css .showcase-Playground-bar
	flex-wrap: wrap
	padding: var(--spectrum-spacing-300)
	border-block-end: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)

global css .showcase-Playground-side
	border-inline-start: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)
	gap: var(--spectrum-spacing-300)

global css .showcase-Playground-side p
	margin-block: 0 var(--spectrum-spacing-75)

global css .showcase-Playground-setting
	align-items: flex-end

# once the Grid has stacked (its own width, not the window's), the side panel is under the page
global css .showcase-Playground-body.is-stacked .showcase-Playground-side
	border-inline-start: none
	border-block-start: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)
