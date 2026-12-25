# Spectrum typography
#
# Copied from @spectrum-css/typography@8.2.0 (dist/index.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/typography/dist/index.css

global css .spectrum-Typography
	font-family: var(--spectrum-font-family)
	font-style: var(--spectrum-font-style)
	font-size: var(--spectrum-font-size)

global css .spectrum-Typography@lang(ar)
	font-family: var(--spectrum-font-family-ar)

global css .spectrum-Typography@lang(he)
	font-family: var(--spectrum-font-family-he)

global css .spectrum-Typography .spectrum-Heading
	--spectrum-heading-margin-start: calc(var(--mod-heading-font-size, var(--spectrum-heading-font-size)) * var(--spectrum-heading-margin-top-multiplier))
	--spectrum-heading-margin-end: calc(var(--mod-heading-font-size, var(--spectrum-heading-font-size)) * var(--spectrum-heading-margin-bottom-multiplier))

global css .spectrum-Typography .spectrum-Body
	--spectrum-body-margin-end: calc(var(--mod-body-font-size, var(--spectrum-body-font-size)) * var(--spectrum-body-margin-multiplier))

global css .spectrum-Typography .spectrum-Detail
	--spectrum-detail-margin-start: calc(var(--mod-detail-font-size, var(--spectrum-detail-font-size)) * var(--spectrum-detail-margin-top-multiplier))
	--spectrum-detail-margin-end: calc(var(--mod-detail-font-size, var(--spectrum-detail-font-size)) * var(--spectrum-detail-margin-bottom-multiplier))

global css @media(forced-colors: active)
	.spectrum-Heading
		--highcontrast-heading-font-color: Text
	.spectrum-Body
		--highcontrast-body-font-color: Text
	.spectrum-Detail
		--highcontrast-detail-font-color: Text
	.spectrum-Code
		--highcontrast-code-font-color: Text

global css .spectrum-Heading, .spectrum-Heading--sizeM
	--spectrum-heading-font-size: var(--spectrum-heading-size-m)
	--spectrum-heading-cjk-font-size: var(--spectrum-heading-cjk-size-m)

global css .spectrum-Heading--sizeXXS
	--spectrum-heading-font-size: var(--spectrum-heading-size-xxs)
	--spectrum-heading-cjk-font-size: var(--spectrum-heading-cjk-size-xxs)

global css .spectrum-Heading--sizeXS
	--spectrum-heading-font-size: var(--spectrum-heading-size-xs)
	--spectrum-heading-cjk-font-size: var(--spectrum-heading-cjk-size-xs)

global css .spectrum-Heading--sizeS
	--spectrum-heading-font-size: var(--spectrum-heading-size-s)
	--spectrum-heading-cjk-font-size: var(--spectrum-heading-cjk-size-s)

global css .spectrum-Heading--sizeL
	--spectrum-heading-font-size: var(--spectrum-heading-size-l)
	--spectrum-heading-cjk-font-size: var(--spectrum-heading-cjk-size-l)

global css .spectrum-Heading--sizeXL
	--spectrum-heading-font-size: var(--spectrum-heading-size-xl)
	--spectrum-heading-cjk-font-size: var(--spectrum-heading-cjk-size-xl)

global css .spectrum-Heading--sizeXXL
	--spectrum-heading-font-size: var(--spectrum-heading-size-xxl)
	--spectrum-heading-cjk-font-size: var(--spectrum-heading-cjk-size-xxl)

global css .spectrum-Heading--sizeXXXL
	--spectrum-heading-font-size: var(--spectrum-heading-size-xxxl)
	--spectrum-heading-cjk-font-size: var(--spectrum-heading-cjk-size-xxxl)

global css .spectrum-Heading
	--spectrum-heading-sans-serif-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-heading-serif-font-family: var(--spectrum-serif-font-family-stack)
	--spectrum-heading-cjk-font-family: var(--spectrum-cjk-font-family-stack)
	--spectrum-heading-cjk-letter-spacing: var(--spectrum-cjk-letter-spacing)
	--spectrum-heading-font-color: var(--spectrum-heading-color)
	--spectrum-heading-margin-start: calc(var(--mod-heading-font-size, var(--spectrum-heading-font-size)) * var(--spectrum-heading-margin-top-multiplier))
	--spectrum-heading-margin-end: calc(var(--mod-heading-font-size, var(--spectrum-heading-font-size)) * var(--spectrum-heading-margin-bottom-multiplier))
	font-family: var(--mod-heading-sans-serif-font-family, var(--spectrum-heading-sans-serif-font-family))
	font-style: var(--mod-heading-sans-serif-font-style, var(--spectrum-heading-sans-serif-font-style))
	font-weight: var(--mod-heading-sans-serif-font-weight, var(--spectrum-heading-sans-serif-font-weight))
	font-size: var(--mod-heading-font-size, var(--spectrum-heading-font-size))
	color: var(--highcontrast-heading-font-color, var(--mod-heading-font-color, var(--spectrum-heading-font-color)))
	line-height: var(--mod-heading-line-height, var(--spectrum-heading-line-height))
	margin-block-start: var(--mod-heading-margin-start, var(--spectrum-heading-margin-start, 0))
	margin-block-end: var(--mod-heading-margin-end, var(--spectrum-heading-margin-end, 0))

global css .spectrum-Heading .spectrum-Heading-strong, .spectrum-Heading strong
	font-style: var(--mod-heading-sans-serif-strong-font-style, var(--spectrum-heading-sans-serif-strong-font-style))
	font-weight: var(--mod-heading-sans-serif-strong-font-weight, var(--spectrum-heading-sans-serif-strong-font-weight))

global css .spectrum-Heading .spectrum-Heading-emphasized, .spectrum-Heading em
	font-style: var(--mod-heading-sans-serif-emphasized-font-style, var(--spectrum-heading-sans-serif-emphasized-font-style))
	font-weight: var(--mod-heading-sans-serif-emphasized-font-weight, var(--spectrum-heading-sans-serif-emphasized-font-weight))

global css .spectrum-Heading .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading em strong, .spectrum-Heading strong em
	font-style: var(--mod-heading-sans-serif-strong-emphasized-font-style, var(--spectrum-heading-sans-serif-strong-emphasized-font-style))
	font-weight: var(--mod-heading-sans-serif-strong-emphasized-font-weight, var(--spectrum-heading-sans-serif-strong-emphasized-font-weight))

global css .spectrum-Heading@lang(ja), .spectrum-Heading@lang(ko), .spectrum-Heading@lang(zh)
	font-family: var(--mod-heading-cjk-font-family, var(--spectrum-heading-cjk-font-family))
	font-style: var(--mod-heading-cjk-font-style, var(--spectrum-heading-cjk-font-style))
	font-weight: var(--mod-heading-cjk-font-weight, var(--spectrum-heading-cjk-font-weight))
	font-size: var(--mod-heading-cjk-font-size, var(--spectrum-heading-cjk-font-size))
	line-height: var(--mod-heading-cjk-line-height, var(--spectrum-heading-cjk-line-height))
	letter-spacing: var(--mod-heading-cjk-letter-spacing, var(--spectrum-heading-cjk-letter-spacing))

global css .spectrum-Heading@lang(ja) .spectrum-Heading-emphasized, .spectrum-Heading@lang(ja) em, .spectrum-Heading@lang(ko) .spectrum-Heading-emphasized, .spectrum-Heading@lang(ko) em, .spectrum-Heading@lang(zh) .spectrum-Heading-emphasized, .spectrum-Heading@lang(zh) em
	font-style: var(--mod-heading-cjk-emphasized-font-style, var(--spectrum-heading-cjk-emphasized-font-style))
	font-weight: var(--mod-heading-cjk-emphasized-font-weight, var(--spectrum-heading-cjk-emphasized-font-weight))

global css .spectrum-Heading@lang(ja) .spectrum-Heading-strong, .spectrum-Heading@lang(ja) strong, .spectrum-Heading@lang(ko) .spectrum-Heading-strong, .spectrum-Heading@lang(ko) strong, .spectrum-Heading@lang(zh) .spectrum-Heading-strong, .spectrum-Heading@lang(zh) strong
	font-style: var(--mod-heading-cjk-strong-font-style, var(--spectrum-heading-cjk-strong-font-style))
	font-weight: var(--mod-heading-cjk-strong-font-weight, var(--spectrum-heading-cjk-strong-font-weight))

global css .spectrum-Heading@lang(ja) .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading@lang(ja) em strong, .spectrum-Heading@lang(ja) strong em, .spectrum-Heading@lang(ko) .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading@lang(ko) em strong, .spectrum-Heading@lang(ko) strong em, .spectrum-Heading@lang(zh) .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading@lang(zh) em strong, .spectrum-Heading@lang(zh) strong em
	font-style: var(--mod-heading-cjk-strong-emphasized-font-style, var(--spectrum-heading-cjk-strong-emphasized-font-style))
	font-weight: var(--mod-heading-cjk-strong-emphasized-font-weight, var(--spectrum-heading-cjk-strong-emphasized-font-weight))

global css .spectrum-Heading--heavy
	font-style: var(--mod-heading-sans-serif-heavy-font-style, var(--spectrum-heading-sans-serif-heavy-font-style))
	font-weight: var(--mod-heading-sans-serif-heavy-font-weight, var(--spectrum-heading-sans-serif-heavy-font-weight))

global css .spectrum-Heading--heavy .spectrum-Heading-strong, .spectrum-Heading--heavy strong
	font-style: var(--mod-heading-sans-serif-heavy-strong-font-style, var(--spectrum-heading-sans-serif-heavy-strong-font-style))
	font-weight: var(--mod-heading-sans-serif-heavy-strong-font-weight, var(--spectrum-heading-sans-serif-heavy-strong-font-weight))

global css .spectrum-Heading--heavy .spectrum-Heading-emphasized, .spectrum-Heading--heavy em
	font-style: var(--mod-heading-sans-serif-heavy-emphasized-font-style, var(--spectrum-heading-sans-serif-heavy-emphasized-font-style))
	font-weight: var(--mod-heading-sans-serif-heavy-emphasized-font-weight, var(--spectrum-heading-sans-serif-heavy-emphasized-font-weight))

global css .spectrum-Heading--heavy .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading--heavy em strong, .spectrum-Heading--heavy strong em
	font-style: var(--mod-heading-sans-serif-heavy-strong-emphasized-font-style, var(--spectrum-heading-sans-serif-heavy-strong-emphasized-font-style))
	font-weight: var(--mod-heading-sans-serif-heavy-strong-emphasized-font-weight, var(--spectrum-heading-sans-serif-heavy-strong-emphasized-font-weight))

global css .spectrum-Heading--heavy@lang(ja), .spectrum-Heading--heavy@lang(ko), .spectrum-Heading--heavy@lang(zh)
	font-style: var(--mod-heading-cjk-heavy-font-style, var(--spectrum-heading-cjk-heavy-font-style))
	font-weight: var(--mod-heading-cjk-heavy-font-weight, var(--spectrum-heading-cjk-heavy-font-weight))

global css .spectrum-Heading--heavy@lang(ja) .spectrum-Heading-emphasized, .spectrum-Heading--heavy@lang(ja) em, .spectrum-Heading--heavy@lang(ko) .spectrum-Heading-emphasized, .spectrum-Heading--heavy@lang(ko) em, .spectrum-Heading--heavy@lang(zh) .spectrum-Heading-emphasized, .spectrum-Heading--heavy@lang(zh) em
	font-style: var(--mod-heading-cjk-heavy-emphasized-font-style, var(--spectrum-heading-cjk-heavy-emphasized-font-style))
	font-weight: var(--mod-heading-cjk-heavy-emphasized-font-weight, var(--spectrum-heading-cjk-heavy-emphasized-font-weight))

global css .spectrum-Heading--heavy@lang(ja) .spectrum-Heading-strong, .spectrum-Heading--heavy@lang(ja) strong, .spectrum-Heading--heavy@lang(ko) .spectrum-Heading-strong, .spectrum-Heading--heavy@lang(ko) strong, .spectrum-Heading--heavy@lang(zh) .spectrum-Heading-strong, .spectrum-Heading--heavy@lang(zh) strong
	font-style: var(--mod-heading-cjk-heavy-strong-font-style, var(--spectrum-heading-cjk-heavy-strong-font-style))
	font-weight: var(--mod-heading-cjk-heavy-strong-font-weight, var(--spectrum-heading-cjk-heavy-strong-font-weight))

global css .spectrum-Heading--heavy@lang(ja) .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading--heavy@lang(ja) em strong, .spectrum-Heading--heavy@lang(ja) strong em, .spectrum-Heading--heavy@lang(ko) .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading--heavy@lang(ko) em strong, .spectrum-Heading--heavy@lang(ko) strong em, .spectrum-Heading--heavy@lang(zh) .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading--heavy@lang(zh) em strong, .spectrum-Heading--heavy@lang(zh) strong em
	font-style: var(--mod-heading-cjk-heavy-strong-emphasized-font-style, var(--spectrum-heading-cjk-heavy-strong-emphasized-font-style))
	font-weight: var(--mod-heading-cjk-heavy-strong-emphasized-font-weight, var(--spectrum-heading-cjk-heavy-strong-emphasized-font-weight))

global css .spectrum-Heading--light
	font-style: var(--mod-heading-sans-serif-light-font-style, var(--spectrum-heading-sans-serif-light-font-style))
	font-weight: var(--mod-heading-sans-serif-light-font-weight, var(--spectrum-heading-sans-serif-light-font-weight))

global css .spectrum-Heading--light .spectrum-Heading-emphasized, .spectrum-Heading--light em
	font-style: var(--mod-heading-sans-serif-light-emphasized-font-style, var(--spectrum-heading-sans-serif-light-emphasized-font-style))
	font-weight: var(--mod-heading-sans-serif-light-emphasized-font-weight, var(--spectrum-heading-sans-serif-light-emphasized-font-weight))

global css .spectrum-Heading--light .spectrum-Heading-strong, .spectrum-Heading--light strong
	font-style: var(--mod-heading-sans-serif-light-strong-font-style, var(--spectrum-heading-sans-serif-light-strong-font-style))
	font-weight: var(--mod-heading-sans-serif-light-strong-font-weight, var(--spectrum-heading-sans-serif-light-strong-font-weight))

global css .spectrum-Heading--light .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading--light em strong, .spectrum-Heading--light strong em
	font-style: var(--mod-heading-sans-serif-light-strong-emphasized-font-style, var(--spectrum-heading-sans-serif-light-strong-emphasized-font-style))
	font-weight: var(--mod-heading-sans-serif-light-strong-emphasized-font-weight, var(--spectrum-heading-sans-serif-light-strong-emphasized-font-weight))

global css .spectrum-Heading--light@lang(ja), .spectrum-Heading--light@lang(ko), .spectrum-Heading--light@lang(zh)
	font-style: var(--mod-heading-cjk-light-font-style, var(--spectrum-heading-cjk-light-font-style))
	font-weight: var(--mod-heading-cjk-light-font-weight, var(--spectrum-heading-cjk-light-font-weight))

global css .spectrum-Heading--light@lang(ja) .spectrum-Heading-strong, .spectrum-Heading--light@lang(ja) strong, .spectrum-Heading--light@lang(ko) .spectrum-Heading-strong, .spectrum-Heading--light@lang(ko) strong, .spectrum-Heading--light@lang(zh) .spectrum-Heading-strong, .spectrum-Heading--light@lang(zh) strong
	font-style: var(--mod-heading-cjk-light-strong-font-style, var(--spectrum-heading-cjk-light-strong-font-style))
	font-weight: var(--mod-heading-cjk-light-strong-font-weight, var(--spectrum-heading-cjk-light-strong-font-weight))

global css .spectrum-Heading--light@lang(ja) .spectrum-Heading-emphasized, .spectrum-Heading--light@lang(ja) em, .spectrum-Heading--light@lang(ko) .spectrum-Heading-emphasized, .spectrum-Heading--light@lang(ko) em, .spectrum-Heading--light@lang(zh) .spectrum-Heading-emphasized, .spectrum-Heading--light@lang(zh) em
	font-style: var(--mod-heading-cjk-light-emphasized-font-style, var(--spectrum-heading-cjk-light-emphasized-font-style))
	font-weight: var(--mod-heading-cjk-light-emphasized-font-weight, var(--spectrum-heading-cjk-light-emphasized-font-weight))

global css .spectrum-Heading--light@lang(ja) .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading--light@lang(ja) em strong, .spectrum-Heading--light@lang(ja) strong em, .spectrum-Heading--light@lang(ko) .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading--light@lang(ko) em strong, .spectrum-Heading--light@lang(ko) strong em, .spectrum-Heading--light@lang(zh) .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading--light@lang(zh) em strong, .spectrum-Heading--light@lang(zh) strong em
	font-style: var(--mod-heading-cjk-light-strong-emphasized-font-style, var(--spectrum-heading-cjk-light-strong-emphasized-font-style))
	font-weight: var(--mod-heading-cjk-light-strong-emphasized-font-weight, var(--spectrum-heading-cjk-light-strong-emphasized-font-weight))

global css .spectrum-Heading--serif
	font-family: var(--mod-heading-serif-font-family, var(--spectrum-heading-serif-font-family))
	font-style: var(--mod-heading-serif-font-style, var(--spectrum-heading-serif-font-style))
	font-weight: var(--mod-heading-serif-font-weight, var(--spectrum-heading-serif-font-weight))

global css .spectrum-Heading--serif .spectrum-Heading-emphasized, .spectrum-Heading--serif em
	font-style: var(--mod-heading-serif-emphasized-font-style, var(--spectrum-heading-serif-emphasized-font-style))
	font-weight: var(--mod-heading-serif-emphasized-font-weight, var(--spectrum-heading-serif-emphasized-font-weight))

global css .spectrum-Heading--serif .spectrum-Heading-strong, .spectrum-Heading--serif strong
	font-style: var(--mod-heading-serif-strong-font-style, var(--spectrum-heading-serif-strong-font-style))
	font-weight: var(--mod-heading-serif-strong-font-weight, var(--spectrum-heading-serif-strong-font-weight))

global css .spectrum-Heading--serif .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading--serif em strong, .spectrum-Heading--serif strong em
	font-style: var(--mod-heading-serif-strong-emphasized-font-style, var(--spectrum-heading-serif-strong-emphasized-font-style))
	font-weight: var(--mod-heading-serif-strong-emphasized-font-weight, var(--spectrum-heading-serif-strong-emphasized-font-weight))

global css .spectrum-Heading--serif.spectrum-Heading--heavy
	font-style: var(--mod-heading-serif-heavy-font-style, var(--spectrum-heading-serif-heavy-font-style))
	font-weight: var(--mod-heading-serif-heavy-font-weight, var(--spectrum-heading-serif-heavy-font-weight))

global css .spectrum-Heading--serif.spectrum-Heading--heavy .spectrum-Heading-strong, .spectrum-Heading--serif.spectrum-Heading--heavy strong
	font-style: var(--mod-heading-serif-heavy-strong-font-style, var(--spectrum-heading-serif-heavy-strong-font-style))
	font-weight: var(--mod-heading-serif-heavy-strong-font-weight, var(--spectrum-heading-serif-heavy-strong-font-weight))

global css .spectrum-Heading--serif.spectrum-Heading--heavy .spectrum-Heading-emphasized, .spectrum-Heading--serif.spectrum-Heading--heavy em
	font-style: var(--mod-heading-serif-heavy-emphasized-font-style, var(--spectrum-heading-serif-heavy-emphasized-font-style))
	font-weight: var(--mod-heading-serif-heavy-emphasized-font-weight, var(--spectrum-heading-serif-heavy-emphasized-font-weight))

global css .spectrum-Heading--serif.spectrum-Heading--heavy .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading--serif.spectrum-Heading--heavy em strong, .spectrum-Heading--serif.spectrum-Heading--heavy strong em
	font-style: var(--mod-heading-serif-heavy-strong-emphasized-font-style, var(--spectrum-heading-serif-heavy-strong-emphasized-font-style))
	font-weight: var(--mod-heading-serif-heavy-strong-emphasized-font-weight, var(--spectrum-heading-serif-heavy-strong-emphasized-font-weight))

global css .spectrum-Heading--serif.spectrum-Heading--light
	font-style: var(--mod-heading-serif-light-font-style, var(--spectrum-heading-serif-light-font-style))
	font-weight: var(--mod-heading-serif-light-font-weight, var(--spectrum-heading-serif-light-font-weight))

global css .spectrum-Heading--serif.spectrum-Heading--light .spectrum-Heading-emphasized, .spectrum-Heading--serif.spectrum-Heading--light em
	font-style: var(--mod-heading-serif-light-emphasized-font-style, var(--spectrum-heading-serif-light-emphasized-font-style))
	font-weight: var(--mod-heading-serif-light-emphasized-font-weight, var(--spectrum-heading-serif-light-emphasized-font-weight))

global css .spectrum-Heading--serif.spectrum-Heading--light .spectrum-Heading-strong, .spectrum-Heading--serif.spectrum-Heading--light strong
	font-style: var(--mod-heading-serif-light-strong-font-style, var(--spectrum-heading-serif-light-strong-font-style))
	font-weight: var(--mod-heading-serif-light-strong-font-weight, var(--spectrum-heading-serif-light-strong-font-weight))

global css .spectrum-Heading--serif.spectrum-Heading--light .spectrum-Heading-strong.spectrum-Heading-emphasized, .spectrum-Heading--serif.spectrum-Heading--light em strong, .spectrum-Heading--serif.spectrum-Heading--light strong em
	font-style: var(--mod-heading-serif-light-strong-emphasized-font-style, var(--spectrum-heading-serif-light-strong-emphasized-font-style))
	font-weight: var(--mod-heading-serif-light-strong-emphasized-font-weight, var(--spectrum-heading-serif-light-strong-emphasized-font-weight))

global css .spectrum-Body, .spectrum-Body--sizeM
	--spectrum-body-font-size: var(--spectrum-body-size-m)

global css .spectrum-Body--sizeXS
	--spectrum-body-font-size: var(--spectrum-body-size-xs)

global css .spectrum-Body--sizeS
	--spectrum-body-font-size: var(--spectrum-body-size-s)

global css .spectrum-Body--sizeL
	--spectrum-body-font-size: var(--spectrum-body-size-l)

global css .spectrum-Body--sizeXL
	--spectrum-body-font-size: var(--spectrum-body-size-xl)

global css .spectrum-Body--sizeXXL
	--spectrum-body-font-size: var(--spectrum-body-size-xxl)

global css .spectrum-Body--sizeXXXL
	--spectrum-body-font-size: var(--spectrum-body-size-xxxl)

global css .spectrum-Body
	--spectrum-body-sans-serif-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-body-serif-font-family: var(--spectrum-serif-font-family-stack)
	--spectrum-body-cjk-font-family: var(--spectrum-cjk-font-family-stack)
	--spectrum-body-cjk-letter-spacing: var(--spectrum-cjk-letter-spacing)
	--spectrum-body-font-color: var(--spectrum-body-color)
	font-family: var(--mod-body-sans-serif-font-family, var(--spectrum-body-sans-serif-font-family))
	font-style: var(--mod-body-sans-serif-font-style, var(--spectrum-body-sans-serif-font-style))
	font-weight: var(--mod-body-sans-serif-font-weight, var(--spectrum-body-sans-serif-font-weight))
	font-size: var(--mod-body-font-size, var(--spectrum-body-font-size))
	color: var(--highcontrast-body-font-color, var(--mod-body-font-color, var(--spectrum-body-font-color)))
	margin-block-start: var(--mod-body-margin-start, var(--mod-body-margin, 0))
	margin-block-end: var(--mod-body-margin-end, var(--mod-body-margin, var(--spectrum-body-margin-end, 0)))
	line-height: var(--mod-body-line-height, var(--spectrum-body-line-height))

global css .spectrum-Body .spectrum-Body-strong, .spectrum-Body strong
	font-style: var(--mod-body-sans-serif-strong-font-style, var(--spectrum-body-sans-serif-strong-font-style))
	font-weight: var(--mod-body-sans-serif-strong-font-weight, var(--spectrum-body-sans-serif-strong-font-weight))

global css .spectrum-Body .spectrum-Body-emphasized, .spectrum-Body em
	font-style: var(--mod-body-sans-serif-emphasized-font-style, var(--spectrum-body-sans-serif-emphasized-font-style))
	font-weight: var(--mod-body-sans-serif-emphasized-font-weight, var(--spectrum-body-sans-serif-emphasized-font-weight))

global css .spectrum-Body .spectrum-Body-strong.spectrum-Body-emphasized, .spectrum-Body em strong, .spectrum-Body strong em
	font-style: var(--mod-body-sans-serif-strong-emphasized-font-style, var(--spectrum-body-sans-serif-strong-emphasized-font-style))
	font-weight: var(--mod-body-sans-serif-strong-emphasized-font-weight, var(--spectrum-body-sans-serif-strong-emphasized-font-weight))

global css .spectrum-Body@lang(ja), .spectrum-Body@lang(ko), .spectrum-Body@lang(zh)
	font-family: var(--mod-body-cjk-font-family, var(--spectrum-body-cjk-font-family))
	font-style: var(--mod-body-cjk-font-style, var(--spectrum-body-cjk-font-style))
	font-weight: var(--mod-body-cjk-font-weight, var(--spectrum-body-cjk-font-weight))
	line-height: var(--mod-body-cjk-line-height, var(--spectrum-body-cjk-line-height))
	letter-spacing: var(--mod-body-cjk-letter-spacing, var(--spectrum-body-cjk-letter-spacing))

global css .spectrum-Body@lang(ja) .spectrum-Body-strong, .spectrum-Body@lang(ja) strong, .spectrum-Body@lang(ko) .spectrum-Body-strong, .spectrum-Body@lang(ko) strong, .spectrum-Body@lang(zh) .spectrum-Body-strong, .spectrum-Body@lang(zh) strong
	font-style: var(--mod-body-cjk-strong-font-style, var(--spectrum-body-cjk-strong-font-style))
	font-weight: var(--mod-body-cjk-strong-font-weight, var(--spectrum-body-cjk-strong-font-weight))

global css .spectrum-Body@lang(ja) .spectrum-Body-emphasized, .spectrum-Body@lang(ja) em, .spectrum-Body@lang(ko) .spectrum-Body-emphasized, .spectrum-Body@lang(ko) em, .spectrum-Body@lang(zh) .spectrum-Body-emphasized, .spectrum-Body@lang(zh) em
	font-style: var(--mod-body-cjk-emphasized-font-style, var(--spectrum-body-cjk-emphasized-font-style))
	font-weight: var(--mod-body-cjk-emphasized-font-weight, var(--spectrum-body-cjk-emphasized-font-weight))

global css .spectrum-Body@lang(ja) .spectrum-Body-strong.spectrum-Body-emphasized, .spectrum-Body@lang(ja) em strong, .spectrum-Body@lang(ja) strong em, .spectrum-Body@lang(ko) .spectrum-Body-strong.spectrum-Body-emphasized, .spectrum-Body@lang(ko) em strong, .spectrum-Body@lang(ko) strong em, .spectrum-Body@lang(zh) .spectrum-Body-strong.spectrum-Body-emphasized, .spectrum-Body@lang(zh) em strong, .spectrum-Body@lang(zh) strong em
	font-style: var(--mod-body-cjk-strong-emphasized-font-style, var(--spectrum-body-cjk-strong-emphasized-font-style))
	font-weight: var(--mod-body-cjk-strong-emphasized-font-weight, var(--spectrum-body-cjk-strong-emphasized-font-weight))

global css .spectrum-Body--serif
	font-family: var(--mod-body-serif-font-family, var(--spectrum-body-serif-font-family))
	font-weight: var(--mod-body-serif-font-weight, var(--spectrum-body-serif-font-weight))
	font-style: var(--mod-body-serif-font-style, var(--spectrum-body-serif-font-style))

global css .spectrum-Body--serif .spectrum-Body-strong, .spectrum-Body--serif strong
	font-style: var(--mod-body-serif-strong-font-style, var(--spectrum-body-serif-strong-font-style))
	font-weight: var(--mod-body-serif-strong-font-weight, var(--spectrum-body-serif-strong-font-weight))

global css .spectrum-Body--serif .spectrum-Body-emphasized, .spectrum-Body--serif em
	font-style: var(--mod-body-serif-emphasized-font-style, var(--spectrum-body-serif-emphasized-font-style))
	font-weight: var(--mod-body-serif-emphasized-font-weight, var(--spectrum-body-serif-emphasized-font-weight))

global css .spectrum-Body--serif .spectrum-Body-strong.spectrum-Body-emphasized, .spectrum-Body--serif em strong, .spectrum-Body--serif strong em
	font-style: var(--mod-body-serif-strong-emphasized-font-style, var(--spectrum-body-serif-strong-emphasized-font-style))
	font-weight: var(--mod-body-serif-strong-emphasized-font-weight, var(--spectrum-body-serif-strong-emphasized-font-weight))

global css .spectrum-Detail, .spectrum-Detail--sizeM
	--spectrum-detail-font-size: var(--spectrum-detail-size-m)

global css .spectrum-Detail--sizeS
	--spectrum-detail-font-size: var(--spectrum-detail-size-s)

global css .spectrum-Detail--sizeL
	--spectrum-detail-font-size: var(--spectrum-detail-size-l)

global css .spectrum-Detail--sizeXL
	--spectrum-detail-font-size: var(--spectrum-detail-size-xl)

global css .spectrum-Detail
	--spectrum-detail-sans-serif-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-detail-serif-font-family: var(--spectrum-serif-font-family-stack)
	--spectrum-detail-cjk-font-family: var(--spectrum-cjk-font-family-stack)
	--spectrum-detail-margin-start: calc(var(--mod-detail-font-size, var(--spectrum-detail-font-size)) * var(--spectrum-detail-margin-top-multiplier))
	--spectrum-detail-margin-end: calc(var(--mod-detail-font-size, var(--spectrum-detail-font-size)) * var(--spectrum-detail-margin-bottom-multiplier))
	--spectrum-detail-font-color: var(--spectrum-detail-color)
	font-family: var(--mod-detail-sans-serif-font-family, var(--spectrum-detail-sans-serif-font-family))
	font-style: var(--mod-detail-sans-serif-font-style, var(--spectrum-detail-sans-serif-font-style))
	font-weight: var(--mod-detail-sans-serif-font-weight, var(--spectrum-detail-sans-serif-font-weight))
	font-size: var(--mod-detail-font-size, var(--spectrum-detail-font-size))
	margin-block-start: var(--mod-detail-margin-start, var(--spectrum-detail-margin-start, 0))
	margin-block-end: var(--mod-detail-margin-end, var(--spectrum-detail-margin-end, 0))
	color: var(--highcontrast-detail-font-color, var(--mod-detail-font-color, var(--spectrum-detail-font-color)))
	line-height: var(--mod-detail-line-height, var(--spectrum-detail-line-height))
	letter-spacing: var(--mod-detail-letter-spacing, var(--spectrum-detail-letter-spacing))
	text-transform: uppercase

global css .spectrum-Detail .spectrum-Detail-strong, .spectrum-Detail strong
	font-style: var(--mod-detail-sans-serif-strong-font-style, var(--spectrum-detail-sans-serif-strong-font-style))
	font-weight: var(--mod-detail-sans-serif-strong-font-weight, var(--spectrum-detail-sans-serif-strong-font-weight))

global css .spectrum-Detail .spectrum-Detail-emphasized, .spectrum-Detail em
	font-style: var(--mod-detail-sans-serif-emphasized-font-style, var(--spectrum-detail-sans-serif-emphasized-font-style))
	font-weight: var(--mod-detail-sans-serif-emphasized-font-weight, var(--spectrum-detail-sans-serif-emphasized-font-weight))

global css .spectrum-Detail .spectrum-Detail-strong.spectrum-Detail-emphasized, .spectrum-Detail em strong, .spectrum-Detail strong em
	font-style: var(--mod-detail-sans-serif-strong-emphasized-font-style, var(--spectrum-detail-sans-serif-strong-emphasized-font-style))
	font-weight: var(--mod-detail-sans-serif-strong-emphasized-font-weight, var(--spectrum-detail-sans-serif-strong-emphasized-font-weight))

global css .spectrum-Detail@lang(ja), .spectrum-Detail@lang(ko), .spectrum-Detail@lang(zh)
	font-family: var(--mod-detail-cjk-font-family, var(--spectrum-detail-cjk-font-family))
	font-style: var(--mod-detail-cjk-font-style, var(--spectrum-detail-cjk-font-style))
	font-weight: var(--mod-detail-cjk-font-weight, var(--spectrum-detail-cjk-font-weight))
	line-height: var(--mod-detail-cjk-line-height, var(--spectrum-detail-cjk-line-height))

global css .spectrum-Detail@lang(ja) .spectrum-Detail-strong, .spectrum-Detail@lang(ja) strong, .spectrum-Detail@lang(ko) .spectrum-Detail-strong, .spectrum-Detail@lang(ko) strong, .spectrum-Detail@lang(zh) .spectrum-Detail-strong, .spectrum-Detail@lang(zh) strong
	font-style: var(--mod-detail-cjk-strong-font-style, var(--spectrum-detail-cjk-strong-font-style))
	font-weight: var(--mod-detail-cjk-strong-font-weight, var(--spectrum-detail-cjk-strong-font-weight))

global css .spectrum-Detail@lang(ja) .spectrum-Detail-emphasized, .spectrum-Detail@lang(ja) em, .spectrum-Detail@lang(ko) .spectrum-Detail-emphasized, .spectrum-Detail@lang(ko) em, .spectrum-Detail@lang(zh) .spectrum-Detail-emphasized, .spectrum-Detail@lang(zh) em
	font-style: var(--mod-detail-cjk-emphasized-font-style, var(--spectrum-detail-cjk-emphasized-font-style))
	font-weight: var(--mod-detail-cjk-emphasized-font-weight, var(--spectrum-detail-cjk-emphasized-font-weight))

global css .spectrum-Detail@lang(ja) .spectrum-Detail-strong.spectrum-Detail-emphasized, .spectrum-Detail@lang(ja) em strong, .spectrum-Detail@lang(ja) strong em, .spectrum-Detail@lang(ko) .spectrum-Detail-strong.spectrum-Detail-emphasized, .spectrum-Detail@lang(ko) em strong, .spectrum-Detail@lang(ko) strong em, .spectrum-Detail@lang(zh) .spectrum-Detail-strong.spectrum-Detail-emphasized, .spectrum-Detail@lang(zh) em strong, .spectrum-Detail@lang(zh) strong em
	font-style: var(--mod-detail-cjk-strong-emphasized-font-style, var(--spectrum-detail-cjk-strong-emphasized-font-style))
	font-weight: var(--mod-detail-cjk-strong-emphasized-font-weight, var(--spectrum-detail-cjk-strong-emphasized-font-weight))

global css .spectrum-Detail--serif
	font-family: var(--mod-detail-serif-font-family, var(--spectrum-detail-serif-font-family))
	font-style: var(--mod-detail-serif-font-style, var(--spectrum-detail-serif-font-style))
	font-weight: var(--mod-detail-serif-font-weight, var(--spectrum-detail-serif-font-weight))

global css .spectrum-Detail--serif .spectrum-Detail-strong, .spectrum-Detail--serif strong
	font-style: var(--mod-detail-serif-strong-font-style, var(--spectrum-detail-serif-strong-font-style))
	font-weight: var(--mod-detail-serif-strong-font-weight, var(--spectrum-detail-serif-strong-font-weight))

global css .spectrum-Detail--serif .spectrum-Detail-emphasized, .spectrum-Detail--serif em
	font-style: var(--mod-detail-serif-emphasized-font-style, var(--spectrum-detail-serif-emphasized-font-style))
	font-weight: var(--mod-detail-serif-emphasized-font-weight, var(--spectrum-detail-serif-emphasized-font-weight))

global css .spectrum-Detail--serif .spectrum-Detail-strong.spectrum-Detail-emphasized, .spectrum-Detail--serif em strong, .spectrum-Detail--serif strong em
	font-style: var(--mod-detail-serif-strong-emphasized-font-style, var(--spectrum-detail-serif-strong-emphasized-font-style))
	font-weight: var(--mod-detail-serif-strong-emphasized-font-weight, var(--spectrum-detail-serif-strong-emphasized-font-weight))

global css .spectrum-Detail--light
	font-style: var(--mod-detail-sans-serif-light-font-style, var(--spectrum-detail-sans-serif-light-font-style))
	font-weight: var(--spectrum-detail-sans-serif-light-font-weight, var(--spectrum-detail-sans-serif-light-font-weight))

global css .spectrum-Detail--light .spectrum-Detail-strong, .spectrum-Detail--light strong
	font-style: var(--mod-detail-sans-serif-light-strong-font-style, var(--spectrum-detail-sans-serif-light-strong-font-style))
	font-weight: var(--mod-detail-sans-serif-light-strong-font-weight, var(--spectrum-detail-sans-serif-light-strong-font-weight))

global css .spectrum-Detail--light .spectrum-Detail-emphasized, .spectrum-Detail--light em
	font-style: var(--mod-detail-sans-serif-light-emphasized-font-style, var(--spectrum-detail-sans-serif-light-emphasized-font-style))
	font-weight: var(--mod-detail-sans-serif-light-emphasized-font-weight, var(--spectrum-detail-sans-serif-light-emphasized-font-weight))

global css .spectrum-Detail--light .spectrum-Detail-strong.spectrum-Body-emphasized, .spectrum-Detail--light em strong, .spectrum-Detail--light strong em
	font-style: var(--mod-detail-sans-serif-light-strong-emphasized-font-style, var(--spectrum-detail-sans-serif-light-strong-emphasized-font-style))
	font-weight: var(--mod-detail-sans-serif-light-strong-emphasized-font-weight, var(--spectrum-detail-sans-serif-light-strong-emphasized-font-weight))

global css .spectrum-Detail--light@lang(ja), .spectrum-Detail--light@lang(ko), .spectrum-Detail--light@lang(zh)
	font-style: var(--mod-detail-cjk-light-font-style, var(--spectrum-detail-cjk-light-font-style))
	font-weight: var(--mod-detail-cjk-light-font-weight, var(--spectrum-detail-cjk-light-font-weight))

global css .spectrum-Detail--light@lang(ja) .spectrum-Detail-strong, .spectrum-Detail--light@lang(ja) strong, .spectrum-Detail--light@lang(ko) .spectrum-Detail-strong, .spectrum-Detail--light@lang(ko) strong, .spectrum-Detail--light@lang(zh) .spectrum-Detail-strong, .spectrum-Detail--light@lang(zh) strong
	font-style: var(--mod-detail-cjk-light-strong-font-style, var(--spectrum-detail-cjk-light-strong-font-style))
	font-weight: var(--mod-detail-cjk-light-strong-font-weight, var(--spectrum-detail-cjk-light-strong-font-weight))

global css .spectrum-Detail--light@lang(ja) .spectrum-Detail-emphasized, .spectrum-Detail--light@lang(ja) em, .spectrum-Detail--light@lang(ko) .spectrum-Detail-emphasized, .spectrum-Detail--light@lang(ko) em, .spectrum-Detail--light@lang(zh) .spectrum-Detail-emphasized, .spectrum-Detail--light@lang(zh) em
	font-style: var(--mod-detail-cjk-light-emphasized-font-style, var(--spectrum-detail-cjk-light-emphasized-font-style))
	font-weight: var(--mod-detail-cjk-light-emphasized-font-weight, var(--spectrum-detail-cjk-light-emphasized-font-weight))

global css .spectrum-Detail--light@lang(ja) .spectrum-Detail-strong.spectrum-Detail-emphasized, .spectrum-Detail--light@lang(ko) .spectrum-Detail-strong.spectrum-Detail-emphasized, .spectrum-Detail--light@lang(zh) .spectrum-Detail-strong.spectrum-Detail-emphasized
	font-style: var(--mod-detail-cjk-light-strong-emphasized-font-style, var(--spectrum-detail-cjk-light-strong-emphasized-font-style))
	font-weight: var(--mod-detail-cjk-light-strong-emphasized-font-weight, var(--spectrum-detail-cjk-light-strong-emphasized-font-weight))

global css .spectrum-Detail--serif.spectrum-Detail--light
	font-style: var(--mod-detail-serif-light-font-style, var(--spectrum-detail-serif-light-font-style))
	font-weight: var(--mod-detail-serif-light-font-weight, var(--spectrum-detail-serif-light-font-weight))

global css .spectrum-Detail--serif.spectrum-Detail--light .spectrum-Detail-strong, .spectrum-Detail--serif.spectrum-Detail--light strong
	font-style: var(--mod-detail-serif-light-strong-font-style, var(--spectrum-detail-serif-light-strong-font-style))
	font-weight: var(--mod-detail-serif-light-strong-font-weight, var(--spectrum-detail-serif-light-strong-font-weight))

global css .spectrum-Detail--serif.spectrum-Detail--light .spectrum-Detail-emphasized, .spectrum-Detail--serif.spectrum-Detail--light em
	font-style: var(--mod-detail-serif-light-emphasized-font-style, var(--spectrum-detail-serif-light-emphasized-font-style))
	font-weight: var(--mod-detail-serif-light-emphasized-font-weight, var(--spectrum-detail-serif-light-emphasized-font-weight))

global css .spectrum-Detail--serif.spectrum-Detail--light .spectrum-Detail-strong.spectrum-Body-emphasized, .spectrum-Detail--serif.spectrum-Detail--light em strong, .spectrum-Detail--serif.spectrum-Detail--light strong em
	font-style: var(--mod-detail-serif-light-strong-emphasized-font-style, var(--spectrum-detail-serif-light-strong-emphasized-font-style))
	font-weight: var(--mod-detail-serif-light-strong-emphasized-font-weight, var(--spectrum-detail-serif-light-strong-emphasized-font-weight))

global css .spectrum-Code, .spectrum-Code--sizeM
	--spectrum-code-font-size: var(--spectrum-code-size-m)

global css .spectrum-Code--sizeXS
	--spectrum-code-font-size: var(--spectrum-code-size-xs)

global css .spectrum-Code--sizeS
	--spectrum-code-font-size: var(--spectrum-code-size-s)

global css .spectrum-Code--sizeL
	--spectrum-code-font-size: var(--spectrum-code-size-l)

global css .spectrum-Code--sizeXL
	--spectrum-code-font-size: var(--spectrum-code-size-xl)

global css .spectrum-Code
	--spectrum-code-font-family: var(--spectrum-code-font-family-stack)
	--spectrum-code-cjk-letter-spacing: var(--spectrum-cjk-letter-spacing)
	--spectrum-code-font-color: var(--spectrum-code-color)
	font-family: var(--mod-code-font-family, var(--spectrum-code-font-family))
	font-style: var(--mod-code-font-style, var(--spectrum-code-font-style))
	font-weight: var(--mod-code-font-weight, var(--spectrum-code-font-weight))
	font-size: var(--mod-code-font-size, var(--spectrum-code-font-size))
	margin-block-start: var(--mod-code-margin-start, 0)
	margin-block-end: var(--mod-code-margin-end, 0)
	line-height: var(--mod-code-line-height, var(--spectrum-code-line-height))
	color: var(--highcontrast-code-font-color, var(--mod-code-font-color, var(--spectrum-code-font-color)))

global css .spectrum-Code .spectrum-Code-strong, .spectrum-Code strong
	font-style: var(--mod-code-strong-font-style, var(--spectrum-code-strong-font-style))
	font-weight: var(--mod-code-strong-font-weight, var(--spectrum-code-strong-font-weight))

global css .spectrum-Code .spectrum-Code-emphasized, .spectrum-Code em
	font-style: var(--mod-code-emphasized-font-style, var(--spectrum-code-emphasized-font-style))
	font-weight: var(--mod-code-emphasized-font-weight, var(--spectrum-code-emphasized-font-weight))

global css .spectrum-Code .spectrum-Code-strong.spectrum-Code-emphasized, .spectrum-Code em strong, .spectrum-Code strong em
	font-style: var(--mod-code-strong-emphasized-font-style, var(--spectrum-code-strong-emphasized-font-style))
	font-weight: var(--mod-code-strong-emphasized-font-weight, var(--spectrum-code-strong-emphasized-font-weight))

global css .spectrum-Code@lang(ja), .spectrum-Code@lang(ko), .spectrum-Code@lang(zh)
	font-family: var(--mod-code-cjk-font-family, var(--spectrum-code-cjk-font-family))
	font-style: var(--mod-code-cjk-font-style, var(--spectrum-code-cjk-font-style))
	font-weight: var(--mod-code-cjk-font-weight, var(--spectrum-code-cjk-font-weight))
	line-height: var(--mod-code-cjk-line-height, var(--spectrum-code-cjk-line-height))
	letter-spacing: var(--mod-code-cjk-letter-spacing, var(--spectrum-code-cjk-letter-spacing))

global css .spectrum-Code@lang(ja) .spectrum-Code-strong, .spectrum-Code@lang(ja) strong, .spectrum-Code@lang(ko) .spectrum-Code-strong, .spectrum-Code@lang(ko) strong, .spectrum-Code@lang(zh) .spectrum-Code-strong, .spectrum-Code@lang(zh) strong
	font-style: var(--mod-code-cjk-strong-font-style, var(--spectrum-code-cjk-strong-font-style))
	font-weight: var(--mod-code-cjk-strong-font-weight, var(--spectrum-code-cjk-strong-font-weight))

global css .spectrum-Code@lang(ja) .spectrum-Code-emphasized, .spectrum-Code@lang(ja) em, .spectrum-Code@lang(ko) .spectrum-Code-emphasized, .spectrum-Code@lang(ko) em, .spectrum-Code@lang(zh) .spectrum-Code-emphasized, .spectrum-Code@lang(zh) em
	font-style: var(--mod-code-cjk-emphasized-font-style, var(--spectrum-code-cjk-emphasized-font-style))
	font-weight: var(--mod-code-cjk-emphasized-font-weight, var(--spectrum-code-cjk-emphasized-font-weight))

global css .spectrum-Code@lang(ja) .spectrum-Code-strong.spectrum-Code-emphasized, .spectrum-Code@lang(ja) em strong, .spectrum-Code@lang(ja) strong em, .spectrum-Code@lang(ko) .spectrum-Code-strong.spectrum-Code-emphasized, .spectrum-Code@lang(ko) em strong, .spectrum-Code@lang(ko) strong em, .spectrum-Code@lang(zh) .spectrum-Code-strong.spectrum-Code-emphasized, .spectrum-Code@lang(zh) em strong, .spectrum-Code@lang(zh) strong em
	font-style: var(--mod-code-cjk-strong-emphasized-font-style, var(--spectrum-code-cjk-strong-emphasized-font-style))
	font-weight: var(--mod-code-cjk-strong-emphasized-font-weight, var(--spectrum-code-cjk-strong-emphasized-font-weight))

# ==== Local styles of the Typography tag (kept by `bun run styles`) ====
#
# Everything the Typography adds to Spectrum. Spectrum's own rules are above.

# A block of text, with Spectrum's spacing between the headings, paragraphs and details in it.
global css .spectrum-Typography
	display: block

# Code in Chinese, Japanese and Korean (`lang`) switches to `--spectrum-code-cjk-font-family`,
# which the theme sets once, at the root, to the bare family `source code pro`: no fallback,
# not even `monospace`, so without that font installed CJK code came out in the browser's
# serif. `.spectrum-Code` redefines the code family as the whole stack, but only for itself,
# after the CJK one has been worked out. Defined again here, on the element, it is the whole
# stack too; `--mod-code-cjk-font-family` still wins over it.
global css .spectrum-Code
	--spectrum-code-cjk-font-family: var(--spectrum-code-font-family-stack)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Another component's, read through this one:
#   --mod-body-cjk-emphasized-font-style
#   --mod-body-cjk-emphasized-font-weight
#   --mod-body-cjk-font-family
#   --mod-body-cjk-font-style
#   --mod-body-cjk-font-weight
#   --mod-body-cjk-letter-spacing
#   --mod-body-cjk-line-height
#   --mod-body-cjk-strong-emphasized-font-style
#   --mod-body-cjk-strong-emphasized-font-weight
#   --mod-body-cjk-strong-font-style
#   --mod-body-cjk-strong-font-weight
#   --mod-body-font-color
#   --mod-body-font-size
#   --mod-body-line-height
#   --mod-body-margin
#   --mod-body-margin-end
#   --mod-body-margin-start
#   --mod-body-sans-serif-emphasized-font-style
#   --mod-body-sans-serif-emphasized-font-weight
#   --mod-body-sans-serif-font-family
#   --mod-body-sans-serif-font-style
#   --mod-body-sans-serif-font-weight
#   --mod-body-sans-serif-strong-emphasized-font-style
#   --mod-body-sans-serif-strong-emphasized-font-weight
#   --mod-body-sans-serif-strong-font-style
#   --mod-body-sans-serif-strong-font-weight
#   --mod-body-serif-emphasized-font-style
#   --mod-body-serif-emphasized-font-weight
#   --mod-body-serif-font-family
#   --mod-body-serif-font-style
#   --mod-body-serif-font-weight
#   --mod-body-serif-strong-emphasized-font-style
#   --mod-body-serif-strong-emphasized-font-weight
#   --mod-body-serif-strong-font-style
#   --mod-body-serif-strong-font-weight
#   --mod-code-cjk-emphasized-font-style
#   --mod-code-cjk-emphasized-font-weight
#   --mod-code-cjk-font-family
#   --mod-code-cjk-font-style
#   --mod-code-cjk-font-weight
#   --mod-code-cjk-letter-spacing
#   --mod-code-cjk-line-height
#   --mod-code-cjk-strong-emphasized-font-style
#   --mod-code-cjk-strong-emphasized-font-weight
#   --mod-code-cjk-strong-font-style
#   --mod-code-cjk-strong-font-weight
#   --mod-code-emphasized-font-style
#   --mod-code-emphasized-font-weight
#   --mod-code-font-color
#   --mod-code-font-family
#   --mod-code-font-size
#   --mod-code-font-style
#   --mod-code-font-weight
#   --mod-code-line-height
#   --mod-code-margin-end
#   --mod-code-margin-start
#   --mod-code-strong-emphasized-font-style
#   --mod-code-strong-emphasized-font-weight
#   --mod-code-strong-font-style
#   --mod-code-strong-font-weight
#   --mod-detail-cjk-emphasized-font-style
#   --mod-detail-cjk-emphasized-font-weight
#   --mod-detail-cjk-font-family
#   --mod-detail-cjk-font-style
#   --mod-detail-cjk-font-weight
#   --mod-detail-cjk-light-emphasized-font-style
#   --mod-detail-cjk-light-emphasized-font-weight
#   --mod-detail-cjk-light-font-style
#   --mod-detail-cjk-light-font-weight
#   --mod-detail-cjk-light-strong-emphasized-font-style
#   --mod-detail-cjk-light-strong-emphasized-font-weight
#   --mod-detail-cjk-light-strong-font-style
#   --mod-detail-cjk-light-strong-font-weight
#   --mod-detail-cjk-line-height
#   --mod-detail-cjk-strong-emphasized-font-style
#   --mod-detail-cjk-strong-emphasized-font-weight
#   --mod-detail-cjk-strong-font-style
#   --mod-detail-cjk-strong-font-weight
#   --mod-detail-font-color
#   --mod-detail-font-size
#   --mod-detail-letter-spacing
#   --mod-detail-line-height
#   --mod-detail-margin-end
#   --mod-detail-margin-start
#   --mod-detail-sans-serif-emphasized-font-style
#   --mod-detail-sans-serif-emphasized-font-weight
#   --mod-detail-sans-serif-font-family
#   --mod-detail-sans-serif-font-style
#   --mod-detail-sans-serif-font-weight
#   --mod-detail-sans-serif-light-emphasized-font-style
#   --mod-detail-sans-serif-light-emphasized-font-weight
#   --mod-detail-sans-serif-light-font-style
#   --mod-detail-sans-serif-light-strong-emphasized-font-style
#   --mod-detail-sans-serif-light-strong-emphasized-font-weight
#   --mod-detail-sans-serif-light-strong-font-style
#   --mod-detail-sans-serif-light-strong-font-weight
#   --mod-detail-sans-serif-strong-emphasized-font-style
#   --mod-detail-sans-serif-strong-emphasized-font-weight
#   --mod-detail-sans-serif-strong-font-style
#   --mod-detail-sans-serif-strong-font-weight
#   --mod-detail-serif-emphasized-font-style
#   --mod-detail-serif-emphasized-font-weight
#   --mod-detail-serif-font-family
#   --mod-detail-serif-font-style
#   --mod-detail-serif-font-weight
#   --mod-detail-serif-light-emphasized-font-style
#   --mod-detail-serif-light-emphasized-font-weight
#   --mod-detail-serif-light-font-style
#   --mod-detail-serif-light-font-weight
#   --mod-detail-serif-light-strong-emphasized-font-style
#   --mod-detail-serif-light-strong-emphasized-font-weight
#   --mod-detail-serif-light-strong-font-style
#   --mod-detail-serif-light-strong-font-weight
#   --mod-detail-serif-strong-emphasized-font-style
#   --mod-detail-serif-strong-emphasized-font-weight
#   --mod-detail-serif-strong-font-style
#   --mod-detail-serif-strong-font-weight
#   --mod-heading-cjk-emphasized-font-style
#   --mod-heading-cjk-emphasized-font-weight
#   --mod-heading-cjk-font-family
#   --mod-heading-cjk-font-size
#   --mod-heading-cjk-font-style
#   --mod-heading-cjk-font-weight
#   --mod-heading-cjk-heavy-emphasized-font-style
#   --mod-heading-cjk-heavy-emphasized-font-weight
#   --mod-heading-cjk-heavy-font-style
#   --mod-heading-cjk-heavy-font-weight
#   --mod-heading-cjk-heavy-strong-emphasized-font-style
#   --mod-heading-cjk-heavy-strong-emphasized-font-weight
#   --mod-heading-cjk-heavy-strong-font-style
#   --mod-heading-cjk-heavy-strong-font-weight
#   --mod-heading-cjk-letter-spacing
#   --mod-heading-cjk-light-emphasized-font-style
#   --mod-heading-cjk-light-emphasized-font-weight
#   --mod-heading-cjk-light-font-style
#   --mod-heading-cjk-light-font-weight
#   --mod-heading-cjk-light-strong-emphasized-font-style
#   --mod-heading-cjk-light-strong-emphasized-font-weight
#   --mod-heading-cjk-light-strong-font-style
#   --mod-heading-cjk-light-strong-font-weight
#   --mod-heading-cjk-line-height
#   --mod-heading-cjk-strong-emphasized-font-style
#   --mod-heading-cjk-strong-emphasized-font-weight
#   --mod-heading-cjk-strong-font-style
#   --mod-heading-cjk-strong-font-weight
#   --mod-heading-font-color
#   --mod-heading-font-size
#   --mod-heading-line-height
#   --mod-heading-margin-end
#   --mod-heading-margin-start
#   --mod-heading-sans-serif-emphasized-font-style
#   --mod-heading-sans-serif-emphasized-font-weight
#   --mod-heading-sans-serif-font-family
#   --mod-heading-sans-serif-font-style
#   --mod-heading-sans-serif-font-weight
#   --mod-heading-sans-serif-heavy-emphasized-font-style
#   --mod-heading-sans-serif-heavy-emphasized-font-weight
#   --mod-heading-sans-serif-heavy-font-style
#   --mod-heading-sans-serif-heavy-font-weight
#   --mod-heading-sans-serif-heavy-strong-emphasized-font-style
#   --mod-heading-sans-serif-heavy-strong-emphasized-font-weight
#   --mod-heading-sans-serif-heavy-strong-font-style
#   --mod-heading-sans-serif-heavy-strong-font-weight
#   --mod-heading-sans-serif-light-emphasized-font-style
#   --mod-heading-sans-serif-light-emphasized-font-weight
#   --mod-heading-sans-serif-light-font-style
#   --mod-heading-sans-serif-light-font-weight
#   --mod-heading-sans-serif-light-strong-emphasized-font-style
#   --mod-heading-sans-serif-light-strong-emphasized-font-weight
#   --mod-heading-sans-serif-light-strong-font-style
#   --mod-heading-sans-serif-light-strong-font-weight
#   --mod-heading-sans-serif-strong-emphasized-font-style
#   --mod-heading-sans-serif-strong-emphasized-font-weight
#   --mod-heading-sans-serif-strong-font-style
#   --mod-heading-sans-serif-strong-font-weight
#   --mod-heading-serif-emphasized-font-style
#   --mod-heading-serif-emphasized-font-weight
#   --mod-heading-serif-font-family
#   --mod-heading-serif-font-style
#   --mod-heading-serif-font-weight
#   --mod-heading-serif-heavy-emphasized-font-style
#   --mod-heading-serif-heavy-emphasized-font-weight
#   --mod-heading-serif-heavy-font-style
#   --mod-heading-serif-heavy-font-weight
#   --mod-heading-serif-heavy-strong-emphasized-font-style
#   --mod-heading-serif-heavy-strong-emphasized-font-weight
#   --mod-heading-serif-heavy-strong-font-style
#   --mod-heading-serif-heavy-strong-font-weight
#   --mod-heading-serif-light-emphasized-font-style
#   --mod-heading-serif-light-emphasized-font-weight
#   --mod-heading-serif-light-font-style
#   --mod-heading-serif-light-font-weight
#   --mod-heading-serif-light-strong-emphasized-font-style
#   --mod-heading-serif-light-strong-emphasized-font-weight
#   --mod-heading-serif-light-strong-font-style
#   --mod-heading-serif-light-strong-font-weight
#   --mod-heading-serif-strong-emphasized-font-style
#   --mod-heading-serif-strong-emphasized-font-weight
#   --mod-heading-serif-strong-font-style
#   --mod-heading-serif-strong-font-weight
