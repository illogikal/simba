import { IconPicker } from './icon-picker'
import { t } from '../i18n/index'

# One control for one prop: checkbox, select or text field, by the prop's type.
tag PropControl
	prop playground
	prop name
	prop specProp

	def render
		const key = name
		const p = specProp
		const value = playground.value(key)
		const id = "prop-{playground.spec.id}-{key}"
		<self[d:contents]>
			if p.type == 'boolean'
				<label.isn-Check title=p.description>
					<input id=id type='checkbox' checked=value @change=playground.set(key, e.target.checked)>
					<span> key
					<span.isn-Changed> (playground.isDefault(key) ? '' : '•')
			elif p.type == 'icon'
				<label.isn-Field for=id title=p.description>
					<span.isn-Field-label>
						key
						<span.isn-Changed> (playground.isDefault(key) ? '' : ' •')
					<IconPicker inputId=id value=value placeholder=(p.placeholder or '') @pick=playground.set(key, e.detail)>
			elif p.type == 'enum'
				<label.isn-Field for=id title=p.description>
					<span.isn-Field-label>
						key
						<span.isn-Changed> (playground.isDefault(key) ? '' : ' •')
					<select.isn-Select id=id value=value @change=playground.set(key, e.target.value)>
						for o in p.options
							<option value=o.value selected=(o.value == value)> o.label
			else
				<label.isn-Field for=id title=p.description>
					<span.isn-Field-label>
						key
						<span.isn-Changed> (playground.isDefault(key) ? '' : ' •')
					<input.isn-Input
						id=id
						type=(p.type == 'number' ? 'number' : 'text')
						value=value
						placeholder=(p.placeholder or '')
						min=(p.min ?? null)
						max=(p.max ?? null)
						step=(p.step ?? null)
						@input=playground.set(key, e.target.value)
					>

# The Options tab: one control per prop of the doc spec, grouped by `group` (a key of docs.groups).
# Writes go through the playground store, so the preview, code and URL follow.
export tag PropsForm
	prop playground

	get groups
		const out = {}
		for own key, p of playground.spec.props
			continue if p.hidden
			const name = p.group or 'props'
			(out[name] ||= []).push([key, p])
		Object.entries(out)

	<self.isn-PropsForm>
		for [name, entries] in groups
			<fieldset.isn-PropsForm-group>
				<legend.isn-PropsForm-legend> t("docs.groups.{name}")
				for [key, p] in entries
					<PropControl playground=playground name=key specProp=p>
