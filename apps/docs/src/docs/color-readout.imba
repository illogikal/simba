import { t } from '../i18n/index'

# What a colour control is picking, shown under it on its docs page: the colour as the
# component would hand it over, and the numbers behind it.
#
# The point is not decoration — a square or a ring says nothing about where it has landed — and
# it mirrors what a page gets on every `input` and `change`, so what is on the screen here is
# exactly what `$1.detail` holds. The page's code sample shows how to take it out.
export tag ColorReadout
	prop detail = {}

	get rows
		# Each space's own two axes, in its own units: OKLCH's chroma and lightness as the
		# numbers an `oklch()` colour is written with, and a saturation and a value as
		# percentages for the other two. okhsv's are its own rather than HSV's — `detail.x` and
		# `detail.y` are already exactly that — so the numbers always say where the handle is
		# on the square above them rather than what another space would have called it.
		let axes
		if detail.colorSpace == 'oklch'
			axes = [['chroma', detail.chroma], ['lightness', detail.lightness]]
		elif detail.colorSpace == 'okhsv'
			axes = [['saturation', "{Math.round(detail.x * 100)}%"], ['value', "{Math.round(detail.y * 100)}%"]]
		else
			axes = [['saturation', "{detail.saturation}%"], ['value', "{detail.value}%"]]
		[['hue', "{detail.hue}°"], ...axes, ['alpha', detail.alpha]]

	<self.docs-ColorReadout>
		<div.docs-ColorReadout-colour>
			<span.docs-ColorReadout-swatch style="background-color: {detail.hex}">
			<code.docs-ColorReadout-text> detail.color
		<dl.docs-ColorReadout-numbers>
			for [key, value] in rows
				<div.docs-ColorReadout-pair>
					<dt> t("colorReadout.{key}")
					<dd> <code> String(value)
		# a definition list, like the numbers above: `dt`/`dd` pairs need one around them
		<dl.docs-ColorReadout-formats>
			for key in ['hex', 'rgb', 'hsl', 'oklch']
				<div.docs-ColorReadout-pair>
					<dt.docs-ColorReadout-formatName> key
					<dd> <code> detail[key]
