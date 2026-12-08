import { loadDoc, loadedDoc } from './registry'
import { previewLoaders } from '../components/previews.generated'

# A component's spec and preview tag, loaded once, when a page first needs them.
const previews = {}

# { spec, preview }, or { spec: undefined } for an id that isn't a component
export def loadComponent id
	const loadPreview = previewLoaders[id]
	const [spec, preview] = await Promise.all([loadDoc(id), previews[id] or (loadPreview ? loadPreview! : null)])
	previews[id] = preview if preview
	{ spec, preview }

# { spec, preview } when both have loaded, else null
export def loadedComponent id
	const spec = loadedDoc(id)
	const preview = previews[id]
	spec and preview ? { spec, preview } : null
