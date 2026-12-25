# All of the Form's styles: Spectrum's form CSS, copied into Imba by `bun run styles`, and the
# tag's own rules in the file's "Local styles" section.
import './form.styles'
import { FormStore, formValues } from './form.store'
import { connectStore } from '../../lib/store-tag'
import { FieldLabel } from '../field-label/field-label'

export * from './form.store'

let items = 0

# Spectrum form: fields laid out with their labels, above them or in a column of their own
# beside them, and the buttons that send it. Its data lives in a FormStore (form.store.imba).
# Each field goes in a FormItem, which holds its label:
#
#   <Form labelPosition='side' @submit=(do(e) save(e.detail.values))>
#       <FormItem label='Name' required> <TextField name='name' required>
#       <FormItem label='Email'> <TextField name='email' type='email'>
#       <FormItem> <ButtonGroup> <Button type='submit' label='Save'>
#
# It is a real `<form>`: Enter in a field and a `type='submit'` button send it, the browser
# checks required and typed fields first (`noValidate` skips that), and `reset` puts every
# field back. `submit` fires with `values` (`formValues` below) and the form element; with no
# `action` the browser goes nowhere, so the page sends them. `disabled` turns off every field
# in it at once.
export tag Form
	def rendered
		# attributes, not `=`, so an absent one is absent rather than the word "null"
		const form = $form
		return unless form
		for pair in [['name', store.name], ['action', store.action], ['aria-label', store.label]]
			pair[1] ? form.setAttribute(pair[0], pair[1]) : form.removeAttribute(pair[0])
		form.noValidate = store.noValidate
		# a named <form> is a landmark by itself. The items take the layout from here, and are
		# drawn again when it changes: they are the page's children, which this render doesn't
		# reach.
		for item in form.querySelectorAll('.spectrum-Form-itemHost')
			continue if item.formSide == store.labelSide and item.formDisabled == store.disabled
			item.formSide = store.labelSide
			item.formDisabled = store.disabled
			item.render!

	def handleSubmit e
		e.preventDefault! unless store.action
		# the form's own `submit` would bubble on past this one, and a page listening for it
		# would get two, one without the values
		e.stopPropagation!
		emit('submit', { values: formValues($form), form: $form })

	def handleReset e
		e.stopPropagation!
		emit('reset')

	def render
		<self.spectrum-Form-host>
			<form$form.spectrum-Form
				.spectrum-Form--labelsAbove=store.labelsAbove
				method=store.method
				@submit=handleSubmit
				@reset=handleReset(e)
			>
				# display: contents, so the items stay the form grid's own rows
				<fieldset.spectrum-Form-fieldset disabled=store.disabled>
					<slot>

connectStore(Form, FormStore)

# One row of a Form: a label and the field it names. `<FormItem label='Name' required>` and
# the field as its child; with no label (the buttons), the child lines up under the fields. The label is a <label for> the first control in it (it gives one an
# id if it has none), and names it through `aria-labelledby` as well, since a field with no
# label of its own may carry an `aria-label` that would otherwise win. Where the label goes is
# the Form's to say.
export tag FormItem
	prop label = ''
	prop required = no
	# set by the Form round it
	prop formSide = 'none'
	prop formDisabled = no

	#id = "spectrum-FormItem-{++items}"

	get control
		$field and $field.querySelector('input:not([type=hidden]), textarea, select, button[role=combobox], [role=combobox], [role=slider], [role=switch]')

	def rendered
		const control = self.control
		return unless control
		control.id = "{#id}-control" unless control.id
		const own = (control.getAttribute('aria-labelledby') or '').split(' ').filter(do(x) x and x != "{#id}-label")
		if label
			control.setAttribute('aria-labelledby', ["{#id}-label", ...own].join(' '))
		elif own.length
			control.setAttribute('aria-labelledby', own.join(' '))
		else
			control.removeAttribute('aria-labelledby')
		# re-render the label with the control's id once it has one
		if #forId != control.id
			#forId = control.id
			imba.commit!

	def render
		<self.spectrum-Form-itemHost>
			<div.spectrum-Form-item>
				if label
					<FieldLabel.spectrum-Form-itemLabel
						.spectrum-Form-itemLabel--end=(formSide == 'right')
						id="{#id}-label"
						label=label
						forId=(#forId or '')
						required=required
						disabled=formDisabled
						side=formSide
					>
				<div$field.spectrum-Form-itemField>
					<slot>
