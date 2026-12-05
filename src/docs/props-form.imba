import { loadIconNames } from '../components/icon/icon-loader'

# One control for one prop: checkbox, select or text field, by the prop's type.
tag PropControl
	prop playground
	prop name
	prop spec_prop

	def render
		const key = name
		const p = spec_prop
		const value = playground.value(key)
		const id = "prop-{playground.spec.id}-{key}"
		<self[d:contents]>
			if p.type == 'boolean'
				<label.isn-Check title=p.description>
					<input id=id type='checkbox' checked=value @change=playground.set(key, e.target.checked)>
					<span> key
					<span.isn-Changed> (playground.isDefault(key) ? '' : '•')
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
						data-icon-list=(p.type == 'icon' ? 'yes' : null)
						@input=playground.set(key, e.target.value)
					>

# The Options tab: one control per prop of the doc spec, grouped by `group`.
# Writes go through the playground store, so the preview, code and URL follow.
export tag PropsForm
	prop playground
	icon_names = []

	def mount
		icon_names = await loadIconNames!
		imba.commit!

	get groups
		const out = {}
		for own key, p of playground.spec.props
			continue if p.hidden
			const name = p.group or 'Props'
			(out[name] ||= []).push([key, p])
		Object.entries(out)

	# `list` is read-only as a DOM property, so it is set as an attribute here.
	def rendered
		for input in self.querySelectorAll('input[data-icon-list]')
			input.setAttribute('list', 'isn-icon-names') unless input.getAttribute('list')

	<self.isn-PropsForm>
		<datalist#isn-icon-names>
			for name in icon_names
				<option value=name>
		for [name, entries] in groups
			<fieldset.isn-PropsForm-group>
				<legend.isn-PropsForm-legend> name
				for [key, p] in entries
					<PropControl playground=playground name=key spec_prop=p>
