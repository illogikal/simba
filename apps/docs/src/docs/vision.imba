# Color-vision simulation for the preview (carried over from imba-spectrum's VisionProblemColors).
# The stage applies `filter: url(#isn-vision-<mode>)`.
export const VISION_MODES = [
	{ value: 'none', label: 'Normal' }
	{ value: 'protanopia', label: 'Protanopia' }
	{ value: 'protanomaly', label: 'Protanomaly' }
	{ value: 'deuteranopia', label: 'Deuteranopia' }
	{ value: 'deuteranomaly', label: 'Deuteranomaly' }
	{ value: 'tritanopia', label: 'Tritanopia' }
	{ value: 'tritanomaly', label: 'Tritanomaly' }
	{ value: 'achromatopsia', label: 'Achromatopsia' }
]

const MATRICES = {
	protanopia: '0.567 0.433 0 0 0 0.558 0.442 0 0 0 0 0.242 0.758 0 0 0 0 0 1 0'
	protanomaly: '0.817 0.183 0 0 0 0.333 0.667 0 0 0 0 0.125 0.875 0 0 0 0 0 1 0'
	deuteranopia: '0.625 0.375 0 0 0 0.7 0.3 0 0 0 0 0.3 0.7 0 0 0 0 0 1 0'
	deuteranomaly: '0.8 0.2 0 0 0 0.258 0.742 0 0 0 0 0.142 0.858 0 0 0 0 0 1 0'
	tritanopia: '0.95 0.05 0 0 0 0 0.433 0.567 0 0 0 0.475 0.525 0 0 0 0 0 1 0'
	tritanomaly: '0.967 0.033 0 0 0 0 0.733 0.267 0 0 0 0.183 0.817 0 0 0 0 0 1 0'
	achromatopsia: '0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 0 0 0 1 0'
}

export tag VisionFilters
	<self.isn-VisionFilters aria-hidden='true'>
		<svg width=0 height=0>
			<defs>
				for own name, values of MATRICES
					<filter id="isn-vision-{name}">
						<feColorMatrix in='SourceGraphic' type='matrix' values=values>
