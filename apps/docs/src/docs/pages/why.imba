import { Button, createButtonStore, BUTTON_VARIANTS, BUTTON_TREATMENTS } from 'simba/button'
import { theme } from 'simba/theme'
import { CodeBlock } from '../code-block'
import { Rich } from '../rich'
import { Picker } from 'simba/picker'
import { Link } from 'simba/link'
import { Table, TableRow, TableCell } from 'simba/table'
import { t } from '../../i18n/index'
import NUMBERS from './why.numbers.json'

# The "Why simba" page: why build with simba and Imba instead of React, Vue, Svelte or Solid.
# Every number comes from `bun run why:numbers --write` (why.numbers.json), and so does the
# side-by-side code: the measured files in tools/why (test/why.test.ts checks they match).

# titles: t("why.sections.<id>")
const SECTIONS = ['reasons', 'compare', 'setup', 'demo', 'included', 'table', 'tradeoffs', 'start', 'sources']
const REASONS = ['less', 'spectrum', 'light']
const INCLUDED = ['stores', 'states', 'a11y', 'i18n', 'playground', 'types', 'tests']
const FRAMEWORKS = ['imba', 'react', 'vue', 'svelte', 'solid']
const TABLE_ROWS = ['files', 'lines', 'size', 'rendering', 'styling', 'state', 'learning', 'ecosystem']
const TRADEOFFS = ['ecosystem', 'alpha', 'hiring', 'libraries', 'react']
const OUTCOMES = ['success', 'error', 'timeout']
# the setups the Imba one is compared with
const OTHERS = ['react', 'vue', 'svelte', 'solid']
const SOURCES = [
	{ key: 'imbaRendering', url: 'https://imba.io/guides/rendering' }
	{ key: 'imbaCss', url: 'https://imba.io/docs/css' }
	{ key: 'imbaVersions', url: 'https://www.npmjs.com/package/imba?activeTab=versions' }
	{ key: 'imbaFullStack', url: 'https://imba.io/guides/deployment/full_stack' }
	{ key: 'vite', url: 'https://vite.dev/guide/' }
	{ key: 'express', url: 'https://expressjs.com' }
	{ key: 'react', url: 'https://react.dev/learn/render-and-commit' }
	{ key: 'vue', url: 'https://vuejs.org/guide/extras/rendering-mechanism.html' }
	{ key: 'svelte', url: 'https://svelte.dev/docs/svelte/overview' }
	{ key: 'solid', url: 'https://docs.solidjs.com/concepts/intro-to-reactivity' }
	{ key: 'spectrum', url: 'https://spectrum.adobe.com' }
	{ key: 'npmtrends', url: 'https://npmtrends.com/imba-vs-react-vs-solid-js-vs-svelte-vs-vue' }
]
const IMBA_VERSION = '2.0.0-alpha.254'
const COMPONENT_COUNT = 3
const TIMEOUT = 5000

const INSTALL = "bun add simba@npm:@illogikal/simba"
const FIRST_BUTTON = """
import \{ theme \} from 'simba/theme'
import \{ Button \} from 'simba/button'

theme.apply!
imba.mount <Button action=save successLabel='Saved'> "Save"
"""

# kilobytes with one decimal, in the page language's number format
def kb bytes
	t("why.kb", size: (bytes / 1000).toLocaleString(globalThis.document..documentElement..lang or 'en', maximumFractionDigits: 1, minimumFractionDigits: 1))

def wait ms, signal
	new Promise do(resolve, reject)
		const timer = setTimeout(resolve, ms)
		signal..addEventListener('abort', do
			clearTimeout(timer)
			reject(signal.reason)
		)

export tag WhyPage
	outcome = 'success'
	other = 'react'
	demo = createButtonStore(variant: 'accent', timeout: TIMEOUT)

	get simbaTotal
		NUMBERS.sendButton.simba.js + NUMBERS.sendButton.simba.css

	get reactTotal
		NUMBERS.sendButton.reactSpectrum.js + NUMBERS.sendButton.reactSpectrum.css

	# the numbers the three reasons quote
	get proofNumbers
		{
			imbaFiles: NUMBERS.setups.imba.files.length
			imbaLines: NUMBERS.setups.imba.lines
			reactFiles: NUMBERS.setups.react.files.length
			reactLines: NUMBERS.setups.react.lines
			imbaSize: kb(NUMBERS.setups.imba.js)
			reactSize: kb(NUMBERS.setups.react.js)
			simba: lines.simba
			rs: lines.react
			simbaSize: kb(simbaTotal)
			rsSize: kb(reactTotal)
			saved: Math.round((1 - simbaTotal / reactTotal) * 100)
		}

	get lines
		{ simba: NUMBERS.sendButton.simba.lines, react: NUMBERS.sendButton.reactSpectrum.lines }

	# the pretend server behind the demo button
	def send signal
		if outcome == 'timeout'
			await wait(TIMEOUT * 2, signal)
		await wait(1200, signal)
		throw new Error('pretend failure') if outcome == 'error'

	# the demo button's own code, as you'd write it
	get demoCode
		const attrs = []
		attrs.push("variant='{demo.variant}'") if demo.variant != 'accent'
		attrs.push("treatment='{demo.treatment}'") if demo.treatment != 'fill'
		attrs.push("action=send successLabel='Sent' errorLabel='Failed' timeout={TIMEOUT}")
		"<Button {attrs.join(' ')}> \"Send\""

	def unmount
		demo.cancel!

	# The table's columns, in the reader's language: 'what=What, imba=Imba + simba, …'
	get whyColumns
		['what=' + t("why.table.what")].concat(FRAMEWORKS.map(do(f) "{f}=" + t("why.table.frameworks.{f}"))).join(', ')

	def render
		# the demo button's words follow the page language
		demo.update(
			label: t("why.demo.send")
			pendingLabel: t("why.demo.sending")
			successLabel: t("why.demo.sent")
			errorLabel: t("why.demo.failed")
		)
		<self.docs-Guide.docs-Why>
			<header.docs-Why-hero>
				<p.docs-Why-eyebrow> t("why.hero.eyebrow")
				<h1.docs-Why-title> t("why.hero.title")
				<p.docs-Why-sub> t("why.hero.sub")
				<div.docs-Why-ctas>
					<Button variant='accent' size='L' href='/get-started'> t("why.hero.start")
					<Button variant='secondary' treatment='outline' size='L' href='/preview'> t("why.hero.components")
				<p.docs-Why-note> <Rich text=t("why.hero.note", date: NUMBERS.measured)>

			<nav.docs-Guide-toc aria-label=t('why.toc')>
				for id in SECTIONS
					<Link href="#{id}" quiet> t("why.sections.{id}")

			<section id='reasons'>
				<h2.docs-H2> t("why.sections.reasons")
				<div.docs-Why-reasons>
					for id in REASONS
						<article.docs-Why-reason>
							<h3.docs-Why-reasonTitle> t("why.reasons.{id}.title")
							<p> <Rich text=t("why.reasons.{id}.body")>
							<p.docs-Why-proof> t("why.reasons.{id}.proof", proofNumbers)

			<section id='compare'>
				<h2.docs-H2> t("why.sections.compare")
				<p> t("why.compare.intro", seconds: TIMEOUT / 1000)
				<div.docs-Why-sideBySide>
					<figure.docs-Why-code>
						<figcaption.docs-Why-codeCaption>
							<span> t("why.compare.simba")
							<strong.docs-Why-count> t("why.compare.lines", count: lines.simba)
						<CodeBlock title='send-button.imba' code=NUMBERS.code.simba>
					<figure.docs-Why-code>
						<figcaption.docs-Why-codeCaption>
							<span> t("why.compare.react")
							<strong.docs-Why-count> t("why.compare.lines", count: lines.react)
						<CodeBlock title='send-button.jsx' code=NUMBERS.code.react>
				<p> t("why.compare.note")

			<section id='setup'>
				<h2.docs-H2> t("why.sections.setup")
				<p> t("why.setup.intro")
				<div.docs-Field role='group' aria-labelledby='why-compare-with'>
					<span#why-compare-with.docs-Field-label> t("why.setup.compareWith")
					<div.docs-Why-themeButtons>
						for f in OTHERS
							<Button size='S' variant=(other == f ? 'accent' : 'secondary') treatment=(other == f ? 'fill' : 'outline') aria-pressed=(other == f ? 'true' : 'false') @click=(other = f)> t("why.table.frameworks.{f}")
				<div.docs-Why-sideBySide>
					for f in ['imba', other]
						<figure.docs-Why-code>
							<figcaption.docs-Why-codeCaption>
								<span> t("why.table.frameworks.{f}")
								<strong.docs-Why-count> t("why.setup.summary", files: NUMBERS.setups[f].files.length, lines: NUMBERS.setups[f].lines, size: kb(NUMBERS.setups[f].js))
							<div.docs-Why-files>
								for file in NUMBERS.setups[f].files
									<CodeBlock title=file.path code=file.code>
				<p> <Rich text=t("why.setup.dev")>

			<section id='demo'>
				<h2.docs-H2> t("why.sections.demo")
				<p> t("why.demo.intro")
				<div.docs-Why-demo>
					<div.docs-Why-demoControls>
						# simba Pickers; `change` carries a detail, and the native events inside them,
						# which bubble up after it without one, are passed over
						<Picker
							label=t("why.demo.outcome") size='M'
							options=OUTCOMES.map(do(id) "{id}={t("why.demo.outcomes.{id}", seconds: TIMEOUT / 1000)}\n").join('')
							value=outcome
							disabled=demo.pending
							@change=(outcome = e.detail.value if e.detail and e.detail.value)
						>
						<Picker
							label=t("why.demo.variant") size='M'
							options=BUTTON_VARIANTS.map(do "{$1}\n").join('')
							value=demo.variant
							@change=(demo.set('variant', e.detail.value) if e.detail and e.detail.value)
						>
						<Picker
							label=t("why.demo.treatment") size='M'
							options=BUTTON_TREATMENTS.map(do "{$1}\n").join('')
							value=demo.treatment
							@change=(demo.set('treatment', e.detail.value) if e.detail and e.detail.value)
						>
						<div.docs-Field role='group' aria-labelledby='why-theme'>
							<span#why-theme.docs-Field-label> t("why.demo.theme")
							<div.docs-Why-themeButtons>
								for color in ['light', 'dark']
									<Button variant=(theme.state.color == color ? 'accent' : 'secondary') treatment=(theme.state.color == color ? 'fill' : 'outline') aria-pressed=(theme.state.color == color ? 'true' : 'false') @click=theme.set('color', color)> t("theme.color.{color}")
					<div.docs-Why-stage>
						<Button store=demo action=send.bind(self)>
					<CodeBlock title=t('why.demo.code') language='imba' code=demoCode>

			<section id='included'>
				<h2.docs-H2> t("why.sections.included")
				<ul.docs-Why-included>
					for id in INCLUDED
						<li.docs-Why-item>
							<h3.docs-Why-itemTitle> t("why.included.{id}.title")
							<p> <Rich text=t("why.included.{id}.body")>

			<section id='table'>
				<h2.docs-H2> t("why.sections.table")
				# A table to read, not a grid to work in (`plain`): its cells hold links and rich text,
				# so the page writes the rows. The caption is a note under the table, and names it.
				<div.docs-Why-tableWrap tabindex='0' role='region' aria-labelledby='why-table-caption'>
					<Table.docs-Why-table plain=yes columns=whyColumns aria-labelledby='why-table-caption'>
						for row in TABLE_ROWS
							<TableRow>
								<TableCell rowHeader=yes> t("why.table.rows.{row}")
								for f in FRAMEWORKS
									<TableCell .is-us=(f == 'imba')>
										if row == 'size'
											kb(NUMBERS.setups[f].js)
										elif row == 'lines'
											String(NUMBERS.setups[f].lines)
										elif row == 'files'
											String(NUMBERS.setups[f].files.length)
										else
											<Rich text=t("why.table.cells.{f}.{row}")>
				<p#why-table-caption.docs-Why-caption> <Rich text=t("why.table.caption")>

			<section id='tradeoffs'>
				<h2.docs-H2> t("why.sections.tradeoffs")
				<p> t("why.tradeoffs.intro")
				<dl.docs-Why-tradeoffs>
					for id in TRADEOFFS
						<div.docs-Why-tradeoff>
							<dt.docs-Why-itemTitle> t("why.tradeoffs.{id}.title")
							<dd>
								<p> <Rich text=t("why.tradeoffs.{id}.body", version: IMBA_VERSION, count: COMPONENT_COUNT)>
								if id != 'react'
									<p.docs-Why-fix> <Rich text=t("why.tradeoffs.{id}.fix")>

			<section id='start'>
				<h2.docs-H2> t("why.sections.start")
				<p> t("why.start.intro")
				<CodeBlock title=t('getStarted.terminal') language='shell' code=INSTALL>
				<CodeBlock title='main.imba' code=FIRST_BUTTON>
				<p> <Rich text=t("why.start.more")>
				<div.docs-Why-ctas>
					<Button variant='accent' size='L' href='/get-started'> t("why.hero.start")

			<section id='sources'>
				<h2.docs-H2> t("why.sections.sources")
				<p> <Rich text=t("why.sources.measured", date: NUMBERS.measured)>
				<p> t("why.sources.docs", js: kb(NUMBERS.docs.js), css: kb(NUMBERS.docs.css))
				<ul.docs-Why-sources>
					for s in SOURCES
						<li> <Link href=s.url target='_blank'> t("why.sources.links.{s.key}")
