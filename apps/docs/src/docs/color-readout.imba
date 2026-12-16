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
		# OKLCH counts its two axes in its own units; HSV counts them in percentages
		const axes = detail.colorSpace == 'oklch' ? [['chroma', detail.chroma], ['lightness', detail.lightness]] : [['saturation', "{detail.saturation}%"], ['value', "{detail.value}%"]]
		[['hue', "{detail.hue}°"], ...axes, ['alpha', detail.alpha]]

	<self.isn-ColorReadout>
		<div.isn-ColorReadout-colour>
			<span.isn-ColorReadout-swatch style="background-color: {detail.hex}">
			<code.isn-ColorReadout-text> detail.color
		<dl.isn-ColorReadout-numbers>
			for [key, value] in rows
				<div.isn-ColorReadout-pair>
					<dt> t("colorReadout.{key}")
					<dd> <code> String(value)
		# a definition list, like the numbers above: `dt`/`dd` pairs need one around them
		<dl.isn-ColorReadout-formats>
			for key in ['hex', 'rgb', 'hsl', 'oklch']
				<div.isn-ColorReadout-pair>
					<dt.isn-ColorReadout-formatName> key
					<dd> <code> detail[key]
