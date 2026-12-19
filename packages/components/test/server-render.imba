# Renders components to HTML the way Imba does on a server (no DOM), for server-render.test.ts.
import { Button, createButtonStore } from '../src/components/button/button'
import { Icon } from '../src/components/icon/icon'
import { ProgressCircle } from '../src/components/progress-circle/progress-circle'
import { DropZone } from '../src/components/drop-zone/drop-zone'
import { IllustratedMessage } from '../src/components/illustrated-message/illustrated-message'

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
