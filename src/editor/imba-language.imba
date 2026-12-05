# Imba language for Monaco: the Monarch grammar (imba-grammar.imba, carried over from
# imba-spectrum) and the editing rules (brackets, comments, auto-indent).
export { grammar } from './imba-grammar'

export const configuration = {
	wordPattern: /(-?\d*\.\d\w*)|([^\`\~\!\@\#%\^\&\*\(\)\=\$\-\+\[\{\]\}\\\|\;\:\'\"\,\.\<\>\/\?\s]+)/g
	comments: {
		blockComment: ['###', '###']
		lineComment: '#'
	}
	brackets: [
		['{', '}']
		['[', ']']
		['(', ')']
		['<', '>']
	]
	autoClosingPairs: [
		{ open: '"', close: '"', notIn: ['string', 'comment'] }
		{ open: "'", close: "'", notIn: ['string', 'comment'] }
		{ open: '{', close: '}', notIn: ['comment'] }
		{ open: '[', close: ']', notIn: ['string', 'comment'] }
		{ open: '(', close: ')', notIn: ['string', 'comment'] }
	]
	onEnterRules: [
		{
			beforeText: /^\s*(?:def|get \w|set \w|class|tag|for|if|elif|else|while|try|catch|finally).*?$/
			action: { indentAction: 1 }
		}
		{
			beforeText: /\s*(?:do)\s*(\|.*\|\s*)?$/
			action: { indentAction: 1 }
		}
	]
}
