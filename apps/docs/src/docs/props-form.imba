import { IconPicker } from './icon-picker'
import { ColorField } from 'simba/color-field'
import { ColorFieldGroup } from 'simba/color-field-group'
import { TagGroup } from 'simba/tag-group'
import { t } from '../i18n/index'

# One control for one prop: checkbox, select or text field, by the prop's type.
tag PropControl
	prop playground
	prop name
	prop specProp

	# A short list of choices reads better as the choices themselves than as a dropdown that
	# hides two of the three. Longer lists stay a select: a row of nine tags is a wall.
	get asTags
		specProp.type == 'enum' and (specProp.options or []).length <= 3

	# The tags are the option labels, because that is what a reader is choosing between. The
	# values live beside them and the two are matched back up on the way out.
	get tagLabels
		(specProp.options or []).map(do $1.label).join('\n')

	get tagForValue
		const found = (specProp.options or []).find(do $1.value == playground.value(name))
		found ? found.label : ''

	def pickTag e
		const chosen = (e.detail and e.detail.selected) or []
		# Pressing the chosen one again would unpick it, and a prop that must have one of three
		# values has no state for none of them. The group is put back the way it was.
		if chosen.length == 0
			$tags.store.set('selected', tagForValue) if $tags
			return
		const label = chosen[0]
		const found = (specProp.options or []).find(do $1.label == label)
		playground.set(name, found.value) if found

	def render
		const key = name
		const p = specProp
		const value = playground.value(key)
		const id = "prop-{playground.spec.id}-{key}"
		<self[d:contents]>
			if p.type == 'boolean'
				<label.docs-Check title=p.description>
					<input id=id type='checkbox' checked=value @change=playground.set(key, e.target.checked)>
					<span> key
					<span.docs-Changed> (playground.isDefault(key) ? '' : '•')
			elif p.type == 'icon'
				<label.docs-Field for=id title=p.description>
					<span.docs-Field-label>
						key
						<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
					<IconPicker
						inputId=id
						value=value
						iconSet=(p.iconSetFrom ? (playground.value(p.iconSetFrom) or 'workflow') : 'workflow')
						placeholder=(p.placeholder or '')
						@pick=playground.set(key, e.detail)
					>
			elif p.type == 'color'
				# The component's own color field, rather than a box to type a hex into. Variables
				# are on here because a docs page is exactly where someone wants to try a color
				# against the theme it will live in.
				<label.docs-Field title=p.description>
					<span.docs-Field-label>
						key
						<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
					<ColorField
						value=(value or '')
						variables=yes
						placeholder=(p.placeholder or '')
						@change=playground.set(key, e.detail.value)
					>
			elif p.type == 'hue' or p.type == 'opacity'
				# The number, with the color it means behind it. An opacity is shown over whatever
				# color the same component is holding, when it has one, so what the number does is
				# visible rather than imagined.
				<label.docs-Field title=p.description>
					<span.docs-Field-label>
						key
						<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
					<ColorField
						value=String(value ?? '')
						mode=(p.type == 'hue' ? 'hue' : 'opacity')
						placeholderColor=(p.type == 'opacity' ? (playground.value('color') or '') : '')
						@change=playground.set(key, e.detail.number ?? value)
					>
			elif p.type == 'colorList'
				# A row per color, which is what the value is: a list. Typing a comma-separated
				# list into one box works until there are six of them and one is wrong.
				<div.docs-Field title=p.description>
					<span.docs-Field-label>
						key
						<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
					<ColorFieldGroup
						colors=(value or '')
						compact=yes
						variables=yes
						@change=playground.set(key, e.detail.colors)
					>
			elif asTags
				<div.docs-Field title=p.description>
					<span.docs-Field-label>
						key
						<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
					<TagGroup$tags.docs-TagChoice
						tags=tagLabels
						selected=tagForValue
						selection='single'
						size='S'
						label=key
						@change=pickTag
					>
			elif p.type == 'enum'
				<label.docs-Field for=id title=p.description>
					<span.docs-Field-label>
						key
						<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
					<select.docs-Select id=id value=value @change=playground.set(key, e.target.value)>
						for o in p.options
							<option value=o.value selected=(o.value == value)> o.label
			else
				<label.docs-Field for=id title=p.description>
					<span.docs-Field-label>
						key
						<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
					<input.docs-Input
						id=id
						type=(p.type == 'number' ? 'number' : 'text')
						value=value
						placeholder=(p.placeholder or '')
						# `?? null` would write the word: Imba assigns these as properties, and a
						# number input turns `null` into "null" — which makes the box invalid.
						min=(p.min ?? '')
						max=(p.max ?? '')
						step=(p.step ?? '')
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

	<self.docs-PropsForm>
		for [name, entries] in groups
			<fieldset.docs-PropsForm-group>
				<legend.docs-PropsForm-legend> t("docs.groups.{name}")
				for [key, p] in entries
					<PropControl playground=playground name=key specProp=p>
