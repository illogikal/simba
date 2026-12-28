import { IconPicker } from './icon-picker'
import { ColorField } from 'simba/color-field'
import { ColorFieldGroup } from 'simba/color-field-group'
import { TagGroup } from 'simba/tag-group'
import { ContextualHelp } from 'simba/contextual-help'
import { ComboBox } from 'simba/combo-box'
import { Checkbox } from 'simba/checkbox'
import { TextField } from 'simba/text-field'
import { Stepper } from 'simba/stepper'
import { Picker } from 'simba/picker'
import { DropZone } from 'simba/drop-zone'
import { t } from '../i18n/index'

# One control for one prop, by the prop's type, and every one of them a simba component: a
# Checkbox, a TextField, a Stepper, a Picker, a TagGroup, a ColorField, a ComboBox.
#
# Each of those lets its own input's native event (`input`, `change`) bubble past it after its
# own, with no detail. The handlers here go by the component's event and pass the native one by:
# taken for the component's, it would set the prop to nothing.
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
	# what a component's event says, or nothing for the native event that bubbles after it
	def detailOf e
		e and e.detail and typeof e.detail == 'object' ? e.detail : null

	def setFrom e, field
		const detail = detailOf(e)
		playground.set(name, detail[field]) if detail and Object.hasOwn(detail, field)

	# The prop moved off the dropped file — Reset, a preset, or something typed in the field — so
	# the zone lets go of it too, rather than still naming a file nothing is playing.
	def letGoOfFile
		return unless #blob and String(playground.value(name) ?? '') != #blob
		window.URL.revokeObjectURL(#blob)
		#blob = ''
		$drop.store.clear! if $drop and $drop.store
		imba.commit!

	# A file dropped on a `file` prop's zone: played from a `blob:` address made for it here, which
	# lasts as long as the page. The one it replaces is let go, so a reader trying several files
	# doesn't keep them all in memory.
	#blob = ''
	def takeFile e
		# the zone's own `change` carries its files; the file input's native one bubbles up too,
		# with none, and is passed over
		const files = e.detail and e.detail.files
		return unless files and typeof files.length == 'number'
		const file = files[files.length - 1]
		window.URL.revokeObjectURL(#blob) if #blob
		# taken back out with the zone's cross: back to the prop's own value
		#blob = file ? window.URL.createObjectURL(file) : ''
		playground.set(name, #blob)

	# An enum's choices as a Picker reads them: one `value=label` a line, so a label with a comma
	# in it ("Labels beside, at the end") stays one choice.
	get pickerOptions
		(specProp.options or []).map(do "{$1.value}={$1.label}").join('\n')

	# A number prop's range for the Stepper, which clamps to one: the prop's own bounds, or wide
	# ones for a prop with none (finite, as `aria-valuemin` has to be). With no step of its own it
	# is not rounded to one, so 0.5 stays 0.5; the arrows still move it by 1.
	get numberMin
		specProp.min ?? -1000000000

	get numberMax
		specProp.max ?? 1000000000

	get numberStep
		specProp.step ?? 0

	def rendered
		letGoOfFile!
		# Every label, whether or not it already has a `for`: a TextField's or a Stepper's input
		# calls itself "Text field" or "Stepper" through `aria-label`, which outranks a <label
		# for>, so each control is named through `aria-labelledby` as well, which outranks that.
		for label in querySelectorAll('label.docs-Field-label')
			const field = label.closest('.docs-Field')
			# a Picker's control is a button, which a <label for> doesn't name: it is named by
			# the label and by what it shows, the way a select is read out
			const button = field and field.querySelector('button.spectrum-Picker')
			# the icon field's library menu is a Picker with a label of its own; the field's label
			# names the name's input, below
			if button and !button.closest('.docs-IconPicker-library')
				label.id ||= "prop-{playground.spec.id}-{name}-label"
				button.id ||= "prop-{playground.spec.id}-{name}-control"
				button.setAttribute('aria-labelledby', "{label.id} {button.id}")
				continue
			const input = field and field.querySelector('input')
			continue unless input
			label.htmlFor = input.id if input.id and !label.htmlFor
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
					<Checkbox.docs-PropCheck id=id label=key checked=!!value @change=setFrom(e, 'checked')>
					<span.docs-Changed> (playground.isDefault(key) ? '' : '•')
					<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
			elif p.type == 'icon'
				<div.docs-Field>
					<div.docs-Field-head>
						<label.docs-Field-label for=''>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
					<IconPicker
						value=value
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
						label=key
						@change=pickTag
					>
			elif p.type == 'enum'
				<div.docs-Field>
					<div.docs-Field-head>
						<label.docs-Field-label for=''>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
					<Picker.docs-Picker
						options=pickerOptions
						value=String(value ?? '')
						fullWidth=yes
						@change=setFrom(e, 'value')
					>
			elif p.type == 'number' and p.default != null
				# a number: the Stepper, with its arrows and the arrow keys. A number that may be
				# empty (a progress bar's `value`, where empty is indeterminate) is a TextField
				# instead, below: a stepper always holds a number.
				<div.docs-Field>
					<div.docs-Field-head>
						<label.docs-Field-label for=''>
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
					<Stepper.docs-Stepper
						value=(Number(value) or 0)
						min=numberMin
						max=numberMax
						step=numberStep
						@change=setFrom(e, 'value')
					>
			else
				# words: the TextField. Its input's id is `{id}-input`, as the label says.
				<div.docs-Field>
					<div.docs-Field-head>
						<label.docs-Field-label for="{id}-input">
							key
							<span.docs-Changed> (playground.isDefault(key) ? '' : ' •')
						<ContextualHelp.docs-Field-help heading=key body=p.description label=t('docs.aboutProp', { name: key }) placement='bottom' alignment='start'>
					<TextField.docs-TextField
						id=id
						value=String(value ?? '')
						placeholder=(p.placeholder or '')
						fullWidth=yes
						@input=setFrom(e, 'value')
					>
					if p.file
						<DropZone$drop.docs-FileDrop
							illustration='none'
							accept=p.file
							heading=t('docs.dropFile.heading')
							description=t('docs.dropFile.description')
							@change=takeFile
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
