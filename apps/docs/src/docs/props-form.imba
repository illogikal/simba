import { IconPicker } from './icon-picker'
import { ColorField } from 'simba/color-field'
import { ColorFieldGroup } from 'simba/color-field-group'
import { TagGroup } from 'simba/tag-group'
import { ContextualHelp } from 'simba/contextual-help'
import { ComboBox } from 'simba/combo-box'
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

	# Several at once (`multiple`): the tags are the labels, the value the chosen values in the
	# options' order, comma separated.
	get manySelected
		const chosen = String(playground.value(name) or '').split(',').map(do $1.trim!)
		(specProp.options or []).filter(do chosen.includes($1.value)).map(do $1.label).join(',')

	def pickMany e
		const labels = (e.detail and e.detail.selected) or []
		const values = (specProp.options or []).filter(do labels.includes($1.label)).map(do $1.value)
		playground.set(name, values.join(','))

	# A field that suggests (`suggestions`): the choices as `value=label` for the combo box, and
	# a value it doesn't list still shown as typed.
	get suggested
		const list = specProp.suggestions
		typeof list == 'function' ? list() : (list or [])

	get suggestionOptions
		suggested.map(do "{$1.value}={$1.label}").join(',')

	# Several of a long list (`suggestions` with `multiple`): a combo box that ticks rather than a
	# row of tags, because 250 countries are not tags. Written out one per line, since a country
	# called "Bonaire, Sint Eustatius and Saba" would otherwise parse as three.
	get suggestionLines
		const lines = []
		let section = ''
		for entry in suggested
			const next = entry.section or ''
			if next != section
				section = next
				lines.push("[{section}]") if section
			lines.push("{entry.value}={entry.label}")
		lines.join('\n')

	get suggestionValues
		String(playground.value(name) or '').split(',').map(do $1.trim!).filter(Boolean).join(',')

	def pickManySuggested e
		const detail = e.detail
		return unless detail and Array.isArray(detail.values)
		playground.set(name, detail.values.join(','))

	get suggestionText
		const value = String(playground.value(name) or '')
		const found = suggested.find(do $1.value == value)
		found ? found.label : value

	# a row picked sets its value; typing sets what is typed only when it already reads as one
	# (a language code, say), so a half-typed label isn't handed to the component
	def suggestTyped e
		# the combo box's own `input`, with the text; the input element's native one bubbles past
		# after it with none, and would empty the field
		return unless e.detail and typeof e.detail.text == 'string'
		const text = e.detail.text.trim!
		return unless text == '' or /^[A-Za-z0-9_-]+$/.test(text)
		playground.set(name, text) unless suggested.find(do $1.label == text)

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

	# A color field's input is the ColorField's own, with an id it gives itself: its label is
	# pointed at it once it is there.
	# (A combo box's input has no id at all: the label gets one, and names the input through
	# `aria-labelledby`, which outranks the "Combo box" it calls itself otherwise.)
	def rendered
		for label in querySelectorAll('label.docs-Field-label[for=""]')
			const field = label.closest('.docs-Field')
			const input = field and field.querySelector('input')
			continue unless input
			if input.id
				label.htmlFor = input.id
			else
				label.id ||= "prop-{playground.spec.id}-{name}-label"
				input.setAttribute('aria-labelledby', label.id)

	def render
		const key = name
		const p = specProp
		const value = playground.value(key)
		const id = "prop-{playground.spec.id}-{key}"
		# Each field has its label and, beside it, a small info button whose card says exactly
		# what the prop does, in the prop's own words from the locale files (the same as the API
		# tab). The button sits beside the label, not inside it, so its words aren't read out as
		# part of the field's name.
		<self[d:contents]>
			if p.type == 'boolean'
				<div.docs-CheckRow>
					<label.docs-Check>
						<input id=id type='checkbox' checked=value @change=playground.set(key, e.target.checked)>
						<span> key
						<span.docs-Changed> (playground.isDefault(key) ? '' : '•')
					<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
			elif p.type == 'icon'
				<div.docs-Field>
					<div.docs-Field-head>
						<label.docs-Field-label for=id>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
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
				<div.docs-Field>
					<div.docs-Field-head>
						<label.docs-Field-label for=''>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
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
				<div.docs-Field>
					<div.docs-Field-head>
						<label.docs-Field-label for=''>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
					<ColorField
						value=String(value ?? '')
						mode=(p.type == 'hue' ? 'hue' : 'opacity')
						placeholderColor=(p.type == 'opacity' ? (playground.value('color') or '') : '')
						@change=playground.set(key, e.detail.number ?? value)
					>
			elif p.type == 'colorList'
				# A row per color, which is what the value is: a list. Typing a comma-separated
				# list into one box works until there are six of them and one is wrong.
				<div.docs-Field>
					<div.docs-Field-head>
						<span.docs-Field-label>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
					<ColorFieldGroup
						colors=(value or '')
						compact=yes
						variables=yes
						@change=playground.set(key, e.detail.colors)
					>
			elif p.type == 'string' and p.multiple and p.options
				# several of a few choices: on/off tags, any combination
				<div.docs-Field>
					<div.docs-Field-head>
						<span.docs-Field-label>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
					<TagGroup.docs-TagChoice
						tags=(p.options.map(do $1.label).join(','))
						selected=manySelected
						selection='multiple'
						size='S'
						label=key
						@change=pickMany
					>
			elif p.type == 'string' and p.suggestions and p.multiple
				# several of a long list: tick as many as apply, the value their codes in order
				<div.docs-Field>
					<div.docs-Field-head>
						<span.docs-Field-label>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
					<ComboBox
						options=suggestionLines
						values=suggestionValues
						multiple=yes
						placeholder=(p.placeholder or '')
						label=key
						@change=pickManySuggested
					>
			elif p.type == 'string' and p.suggestions
				# a value to type, with the likely ones offered as it is typed
				<div.docs-Field>
					<div.docs-Field-head>
						<label.docs-Field-label for=''>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
					<ComboBox
						options=suggestionOptions
						value=String(value or '')
						text=suggestionText
						placeholder=(p.placeholder or '')
						@change=playground.set(key, e.detail.value)
						@input=suggestTyped
					>
			elif asTags
				<div.docs-Field>
					<div.docs-Field-head>
						<span.docs-Field-label>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
					<TagGroup$tags.docs-TagChoice
						tags=tagLabels
						selected=tagForValue
						selection='single'
						size='S'
						label=key
						@change=pickTag
					>
			elif p.type == 'enum'
				<div.docs-Field>
					<div.docs-Field-head>
						<label.docs-Field-label for=id>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
					<select.docs-Select id=id value=value @change=playground.set(key, e.target.value)>
						for o in p.options
							<option value=o.value selected=(o.value == value)> o.label
			else
				<div.docs-Field>
					<div.docs-Field-head>
						<label.docs-Field-label for=id>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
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
