import { Link } from 'simba/link'
# Locale text with inline markup, so a translation keeps code and links inside its sentence:
#   "Point the `@illogikal` scope at …"      `…` becomes <code>
#   "the [CSS variables](/variables) page"   [text](/path) becomes a route link
#   <p> <Rich text=t('getStarted.install.registry')>
export def richParts text
	const out = []
	const re = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g
	let last = 0
	let m = re.exec(text)
	while m
		out.push({ text: text.slice(last, m.index) }) if m.index > last
		out.push(m[1] ? { code: m[1] } : { link: m[2], to: m[3] })
		last = re.lastIndex
		m = re.exec(text)
	out.push({ text: text.slice(last) }) if last < text.length
	out

export tag Rich
	prop text = ''

	<self[d:contents]>
		for part in richParts(text)
			if part.code
				<code> part.code
			elif part.link
				<Link href=part.to> part.link
			else
				<span> part.text
