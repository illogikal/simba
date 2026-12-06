# Preview tag per documented component id. Each takes `values` (the playground's
# prop values) and `style_text` (the --mod-* overrides as inline CSS).
import { ButtonPreview } from '../components/button/button.preview'
import { IconPreview } from '../components/icon/icon.preview'
import { ProgressCirclePreview } from '../components/progress-circle/progress-circle.preview'

export const previews = {
	button: ButtonPreview
	icon: IconPreview
	'progress-circle': ProgressCirclePreview
}
