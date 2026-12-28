# Renders components to HTML the way Imba does on a server (no DOM), for server-render.test.ts.
import { Button, createButtonStore } from '../src/components/button/button'
import { Icon } from '../src/components/icon/icon'
import { ProgressCircle } from '../src/components/progress-circle/progress-circle'
import { DropZone } from '../src/components/drop-zone/drop-zone'
import { IllustratedMessage } from '../src/components/illustrated-message/illustrated-message'
import { TextField } from '../src/components/text-field/text-field'
import { Picker } from '../src/components/picker/picker'
import { FieldLabel } from '../src/components/field-label/field-label'

export def renderAll
	const save = createButtonStore(label: 'Save', icon: 'Edit', pending: yes)
	String(<div>
		<Button store=save aria-expanded='true'>
		<Icon name='Edit'>
		<ProgressCircle value=40>
	)

# A drop zone whose drawing comes from the app rather than from the component: the zone passes
# the slot on to the IllustratedMessage it draws, so the app's drawing has to come out inside
# `.spectrum-IllustratedMessage`, in place of the built-in one.
export def renderSlotted
	String(<div>
		<DropZone heading='Drop it here' description='or pick one'>
			<svg.app-drawing slot='illustration'>
		<IllustratedMessage illustration='notFound' heading='No results'>
	)

# Fields with an ⓘ in their `contextualHelp` slot: it has to come out after the label, outside the
# <label> (a button inside it would join the field's name), and the label keeps its text.
export def renderFieldHelp
	String(<div>
		<TextField id='mail' label='Email'>
			<span.app-help-field slot='contextualHelp'> 'i'
		<Picker id='land' label='Country' options='gb=United Kingdom'>
			<span.app-help-picker slot='contextualHelp'> 'i'
		<FieldLabel label='Plain' forId='plain'>
	)
