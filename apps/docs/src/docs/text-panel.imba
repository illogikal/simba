import { Search } from 'simba/search'
import { Picker } from 'simba/picker'
import { Button } from 'simba/button'
import { TextField } from 'simba/text-field'
import { Icon } from 'simba/icon'
import { VisuallyHidden } from 'simba/visually-hidden'
import { reactive } from 'simba/store-tag'
import { app } from '../app.store'
import { t, LOCALES, DEFAULT_LOCALE, sourceOf, editText, forgetText, staleEdits, i18n } from '../i18n/index'
import { seenAnywhere, seenOn, routesSeen } from '../i18n/seen'
import { editsAsFragment, editsAsJson } from '../i18n/export'

# How many rows are drawn at once. A locale file holds getting on for four thousand keys, and a
# table of four thousand editable fields is a page that takes a second to answer a keystroke. The
# filter is how you get to the rest, and the count below the table says how many it is hiding.
const SHOWN = 60

# The text studio: edit any of the site's own words in the page's language, see which edits have
# gone stale, and take them back out as something to paste into a locale file.
#
# This leans on three things built before it:
#
# - **The i18n slice** (`app.i18n`) holds the edits, keyed by locale and key, each with a hash of
#   the English it was written against. The hash is what makes staleness findable: if someone
#   translates a string and the English later changes, the translation is quietly wrong, and only
#   a per-string hash can say *which* ones. A per-locale hash answers "has anything moved", which
#   is not an answer anyone can act on.
# - **`note()` in i18n/seen.ts**, which records every key `t()` was actually asked for, with the
#   page it was asked on. That is what makes the default list useful rather than four thousand
#   rows long: the keys you have actually seen, with the page you saw them on.
# - **`editText`** which writes the edit into the store *and* into i18n-js, so the page redraws in
#   the new words immediately rather than after a reload.
#
# What this deliberately does not do is rewrite `locales/<code>.ts`. See i18n/export.ts.
export tag TextPanel
	# The language being edited. English included, on purpose: English is the source text, so
	# editing it is editing the copy, which is the point if this is where copy gets written.
	locale = ''
	search = ''
	# Which keys to offer: the ones seen on this page, seen anywhere this session, or every key
	# the English file has.
	scope = 'session'
	showStaleOnly = no
	showEditedOnly = no
	format = 'fragment'
	copied = no
	#copyTimer = null

	def mount
		locale ||= i18n.locale

	def unmount
		globalThis.clearTimeout(#copyTimer) if #copyTimer

	# Every key the site has, from the English messages — the source of truth for what exists.
	# Worked out once per render pass rather than held, since a language loading adds keys.
	get everyKey
		const found = []
		const walk = do(node, at)
			for own name, value of node
				const path = at ? "{at}.{name}" : name
				if typeof value == 'string'
					found.push(path)
				elif value and typeof value == 'object'
					walk(value, path)
		walk(i18n.translations[DEFAULT_LOCALE] or {}, '')
		found.sort!

	# Whether `t()` is recording which keys get asked for. It does that in development only — it is
	# a write on every call, and a production page should not pay for a tool nobody has opened. So
	# in a production build the two "seen" scopes have nothing to offer, and the studio says so
	# rather than showing an empty table that looks like a bug.
	get recording
		routesSeen!.length > 0

	get scopeKeys
		return everyKey unless recording
		if scope == 'page'
			seenOn(app.route.path)
		elif scope == 'session'
			seenAnywhere!
		else
			everyKey

	get staleKeys
		const found = new Set
		for made in staleEdits(locale)
			found.add(made.override.key)
		found

	# One row per key: what it says in English, what it says now, and whether it has been edited
	# or has gone stale.
	get rows
		const stale = staleKeys
		const list = []
		const needle = search.trim!.toLowerCase!
		for key in scopeKeys
			const source = sourceOf(key)
			const edit = app.i18n.at(locale, key)
			const now = edit ? edit.value : textOf(key)
			continue if showStaleOnly and !stale.has(key)
			continue if showEditedOnly and !edit
			if needle
				continue unless "{key} {source} {now}".toLowerCase!.indexOf(needle) >= 0
			list.push(key: key, source: source, now: now, edited: !!edit, stale: stale.has(key))
		list

	# What a key says in `locale` before any edit: the shipped translation, or the English it
	# falls back to.
	def textOf key
		i18n.t(key, locale: locale, defaultValue: '')

	get localeOptions
		Object.keys(LOCALES).map(do(code) "{code}={LOCALES[code].name}").join('\n')

	get scopeOptions
		['page', 'session', 'all'].map(do(id) "{id}={t("textStudio.scopes.{id}")}").join('\n')

	get edits
		app.i18n.forLocale(locale)

	get staleList
		staleEdits(locale).map(do $1.override.key)

	get exported
		if format == 'json'
			editsAsJson(edits, locale)
		else
			editsAsFragment(edits, locale: locale, stale: staleList)

	def change key, value
		editText(locale, key, value)
		imba.commit!

	#  rather than the store's own `forget`: taking the record out is only half of it,
	# and the half that does not show. The edit was merged into i18n-js's messages too, so without
	# putting the shipped word back the page goes on showing an edit nothing remembers making.
	# `forgetText` rather than the store's own `forget`: taking the record out is only half of it,
	# and the half that does not show. The edit was merged into i18n-js's messages too, so without
	# putting the shipped word back the page goes on showing an edit nothing remembers making.
	def revert key
		forgetText(locale, key).then do imba.commit!

	def copy
		globalThis.navigator..clipboard..writeText(exported)
		copied = yes
		globalThis.clearTimeout(#copyTimer) if #copyTimer
		#copyTimer = globalThis.setTimeout(&, 1600) do
			copied = no
			imba.commit!

	def download
		const name = format == 'json' ? "{locale}-edits.json" : "{locale}-edits.ts"
		const blob = new globalThis.Blob([exported], type: 'text/plain')
		const url = globalThis.URL.createObjectURL(blob)
		const link = globalThis.document.createElement('a')
		link.href = url
		link.download = name
		link.click!
		globalThis.URL.revokeObjectURL(url)

	def render
		const list = rows
		const shown = list.slice(0, SHOWN)
		<self.docs-TextStudio>
			<div.docs-TextStudio-filters>
				<Picker.docs-TextStudio-locale
					label=t('textStudio.language')
					options=localeOptions
					value=locale
					@change=(self.locale = e.detail.value if e.detail and e.detail.value)
				>
				if recording
					<Picker.docs-TextStudio-scope
						label=t('textStudio.scope')
						options=scopeOptions
						value=scope
						@change=(self.scope = e.detail.value if e.detail and e.detail.value)
					>
				<Search.docs-TextStudio-search
					label=t('textStudio.searchLabel')
					placeholder=t('textStudio.search')
					value=search
					@input=(self.search = e.detail.value if e.detail)
					@clear=(self.search = '')
				>
				<div.docs-TextStudio-toggles>
					<label.docs-Check>
						<input type='checkbox' checked=showEditedOnly @change=(self.showEditedOnly = e.target.checked)>
						<span> t('textStudio.editedOnly', count: edits.length)
					<label.docs-Check>
						<input type='checkbox' checked=showStaleOnly @change=(self.showStaleOnly = e.target.checked)>
						<span> t('textStudio.staleOnly', count: staleList.length)

			if locale == DEFAULT_LOCALE
				<p.docs-Help> t('textStudio.editingSource')

			unless recording
				<p.docs-Help> t('textStudio.notRecording')

			if !list.length
				<p.docs-Help> t('textStudio.nothing')
			else
				<table.docs-Table.docs-TextStudio-table>
					<thead>
						<tr>
							<th> t('textStudio.key')
							<th> t('textStudio.source')
							<th> t('textStudio.text')
							<th><VisuallyHidden> t('textStudio.actions')
					<tbody>
						for row in shown
							<tr.docs-TextRow .is-edited=row.edited .is-stale=row.stale key=row.key>
								<td.docs-TextRow-key><code> row.key
								<td.docs-TextRow-source> row.source
								<td.docs-TextRow-text>
									# A TextField rather than a plain input: it is the component this
									# library ships for exactly this, and the page should be made of
									# the things it documents.
									<TextField.docs-TextRow-field
										label=row.key
										labelHidden=yes
										value=row.now
										clearable=no
										fullWidth=yes
										@input=(change(row.key, e.detail.value) if e.detail)
									>
								<td.docs-TextRow-actions>
									if row.stale
										<span.docs-TextRow-flag title=t('textStudio.staleHelp')>
											<Icon name='AlertTriangle' size='S'>
									if row.edited
										<button.docs-TextRow-revert
											type='button'
											title=t('textStudio.revert')
											@click=revert(row.key)
										>
											<Icon name='Undo' size='S'>

				if list.length > shown.length
					<p.docs-Help> t('textStudio.more', shown: shown.length, total: list.length)

			<section.docs-TextStudio-export aria-label=t('textStudio.export')>
				<div.docs-TextStudio-exportHead>
					<h3.docs-H4> t('textStudio.export')
					<Picker.docs-TextStudio-format
						label=t('textStudio.format')
						options="fragment={t('textStudio.formatFragment')}\njson={t('textStudio.formatJson')}"
						value=format
						@change=(self.format = e.detail.value if e.detail and e.detail.value)
					>
					<Button size='S' icon='Download' disabled=(not edits.length) @click=download!> t('textStudio.download')
					<Button size='S' variant='secondary' treatment='outline' icon='Copy' disabled=(not edits.length) @click=copy>
						copied ? t('colorStudio.copied') : t('colorStudio.copy')
				<pre.docs-Pre.docs-TextStudio-out> exported

reactive(TextPanel)
