# Renders components to HTML the way Imba does on a server (no DOM), for server-render.test.ts.
import { Button, createButtonStore } from '../src/components/button/button'
import { Icon } from '../src/components/icon/icon'
import { ProgressCircle } from '../src/components/progress-circle/progress-circle'

export def renderAll
	const save = createButtonStore(label: 'Save', icon: 'Edit', pending: yes)
	String(<div>
		<Button store=save aria-expanded='true'>
		<Icon name='Edit'>
		<ProgressCircle value=40>
	)
