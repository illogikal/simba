import { Form, FormItem, FormStore } from 'simba/form'
import { TextField } from 'simba/text-field'
import { Checkbox } from 'simba/checkbox'
import { Button } from 'simba/button'
import { ButtonGroup } from 'simba/button-group'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a Form for the docs from the playground's values (see form.docs.ts), carried into the
# tag by one FormStore, round three fields and the buttons that send and clear it. Sending it
# shows what `submit` carried.
export tag FormPreview
	prop values = {}
	prop styleText = ''

	store = FormStore.create!
	#applied = {}
	#sent = ''

	def submitted e
		#sent = JSON.stringify(e.detail.values)
		imba.commit!

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.docs-FormDemo>
			<Form store=store style=styleText @submit=submitted @reset=(#sent = '')>
				<FormItem label=t('components.form.demo.name') required=yes>
					<TextField name='name' required=yes>
				<FormItem label=t('components.form.demo.email')>
					<TextField name='email' type='email'>
				<FormItem>
					<Checkbox name='updates' value='yes' label=t('components.form.demo.updates')>
				<FormItem>
					<ButtonGroup>
						<Button type='reset' variant='secondary' treatment='outline' label=t('components.form.demo.reset')>
						<Button type='submit' variant='accent' label=t('components.form.demo.send')>
			if #sent
				<output.docs-FormDemo-sent> #sent

global css .docs-FormDemo
	display: flex
	flex-direction: column
	align-items: center
	gap: var(--spectrum-spacing-300)

global css .docs-FormDemo-sent
	font-family: var(--spectrum-code-font-family-stack)
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-neutral-subdued-content-color-default)
