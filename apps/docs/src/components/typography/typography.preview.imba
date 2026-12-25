import { Typography, TypographyStore } from 'simba/typography'
import { Heading, createHeadingStore } from 'simba/heading'
import { Body, createBodyStore } from 'simba/body'
import { Detail, createDetailStore } from 'simba/detail'
import { Code, createCodeStore } from 'simba/code'
import { propsFor, shownKinds } from './typography.docs'
import { t } from '../../i18n/index'

# Renders a Typography block for the docs from the playground's values (see typography.docs.ts),
# carried into the tag by one TypographyStore.
#
# The block holds the four text tags, and the playground's shared controls set them all at
# once (`propsFor` gives each only what it has: its nearest size, a Heading's light weight, no
# serif on Code). The Type control narrows it to one. With the Text field empty each shows its
# own words, so the spacing between a detail, a heading, a paragraph and some code reads as it
# would on a page.
export tag TypographyPreview
	prop values = {}
	prop styleText = ''

	store = TypographyStore.create!
	# one store per tag, set whole from the shared controls on each render
	stores = {
		detail: createDetailStore({})
		heading: createHeadingStore({})
		body: createBodyStore({})
		code: createCodeStore({})
	}

	# every field the shared controls can reach, at its default, so turning one off undoes it
	get cleared
		{ size: 'M', serif: no, emphasized: no, strong: no, inline: no, noMargin: no, color: '' }

	def setUp kind
		const extra = {
			heading: { weight: 'default', level: 0 }
			detail: { light: no }
			code: { pre: no }
		}[kind] or {}
		const own = { ...cleared, ...extra, ...propsFor(kind, values), text: values.text or t("components.typography.demo.{kind}") }
		delete own.serif if kind == 'code'
		stores[kind].update(own)
		stores[kind]

	def render
		store.update({ lang: values.lang or '' })
		const kinds = shownKinds(values.type)
		<self.docs-TypographyDemo>
			<Typography store=store style=styleText>
				# inline, they are words in one line, so a space keeps them apart
				const gap = values.inline ? ' ' : ''
				if kinds.includes('detail')
					<Detail store=setUp('detail')>
					gap
				if kinds.includes('heading')
					<Heading store=setUp('heading')>
					gap
				if kinds.includes('body')
					<Body store=setUp('body')>
					gap
				if kinds.includes('code')
					<Code store=setUp('code')>

# the measure of a column of text, so the lines break as they would on a page
global css .docs-TypographyDemo
	display: block
	max-inline-size: 480px
