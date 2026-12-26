import { PACKS } from 'simba/data'
import { CodeBlock } from '../code-block'
import { Rich } from '../rich'
import { Link } from 'simba/link'
import { Table, TableRow, TableCell } from 'simba/table'
import { t } from '../../i18n/index'
import {
	BloodTypePicker
	ColorNamePicker
	ContinentPicker
	CalendarSystemPicker
	CollationPicker
	CountryPicker
	CurrencyPicker
	DialingCodePicker
	DataPicker
	KeyboardKeyPicker
	LanguagePicker
	MeasurePicker
	NatoPicker
	NumberingSystemPicker
	PrefixPicker
	ProvincePicker
	RegionPicker
	StatePicker
	SuffixPicker
	TimeZonePicker
	UnitPicker
	createDataPickerStore
} from 'simba/data-picker'

# titles: t("data.sections.<id>")
const SECTIONS = ['try', 'pickers', 'packs', 'filtering', 'staleness']

# One live example per pack, in the order the packs are registered. The tag name is the caption:
# it is code, so it stays as it is written in every language, and it saves thirteen labels in five
# locales for a row whose point is the component rather than the words around it.
#
# `sections` is on where the pack has headings, `first` where one value is picked far more often
# than the rest, and off everywhere else — the aim is to show each pack as a form would use it,
# not to show every prop thirteen times.
#
# Each carries a `value` as well. Thirteen empty boxes look identical and say nothing about what
# is inside them; a filled one shows the pack's own words, and shows them resolved — the country
# and time zone rows are named by the browser, so they read in the page's language.

const USE = '''import { DataPicker } from 'simba/data-picker'

<DataPicker kind='countries' label='Country' bind=value>

# or narrow it, and lift the ones most people pick
<DataPicker kind='countries' only='GB,IE,FR,DE' first='GB'>

# or reach the data without a component
import { countryOptions } from 'simba/data/countries'
const text = countryOptions(only: ['GB', 'IE'])'''

const PICKERS = '''<CountryPicker label='Country' first='US,GB'>
<StatePicker label='State' sections>
<BloodTypePicker label='Blood type'>

# each one is DataPicker with kind= filled in, so every combo box prop still works
<TimeZonePicker label='Time zone' sections quiet size='L'>

# and kind= still works on any of them, if a page wants to point one somewhere else
<CountryPicker kind='ca-provinces' label='Province'>'''

const CHECK = '''$ bun run data:check

Data packs

    countries      0d old, yearly              ISO 3166-1 alpha-2
    us-states      fixed, nothing to check     USPS state and territory abbreviations
    ...

Nothing overdue. 13 packs.'''

# The authority is a proper noun — "ISO 3166-1", "IANA time zone database" — so it stays as it is
# written in the pack rather than going through the locale files.
export tag DataPage
	store = createDataPickerStore(kind: 'countries')

	# The date each pack was last brought in line, read the way the page's language writes dates.
	def when date
		try
			new Intl.DateTimeFormat(t.locale, dateStyle: 'medium').format(new Date("{date}T00:00:00Z"))
		catch
			date

	def cadence name
		t("data.cadence.{name}")

	# The packs table's columns, in the reader's language.
	get packColumns
		['kind', 'rows', 'source', 'checked'].map(do(k) "{k}=" + t("data.packs.columns.{k}")).join(', ')

	<self.docs-DocPage>
		<header>
			<h1.docs-DocPage-title> t("data.title")
			<p.docs-DocPage-description> t("data.description")

		<nav.docs-DocPage-toc ariaLabel=t("data.onThisPage")>
			<ul>
				for id in SECTIONS
					<li> <Link href="#{id}" quiet> t("data.sections.{id}")

		<section id='try'>
			<h2.docs-H2> t("data.sections.try")
			<p> <Rich text=t("data.try.body")>
			<div.docs-Data-demo>
				<DataPicker store=store label=t("data.try.label")>
			<CodeBlock title='main.imba' code=USE>

		<section id='pickers'>
			<h2.docs-H2> t("data.sections.pickers")
			<p> <Rich text=t("data.pickers.body")>
			<ul.docs-Data-pickers>
				<li>
					<code.docs-Data-tag> '<CountryPicker>'
					<CountryPicker first='US,GB' ariaLabel='Country' value='US'>
				<li>
					<code.docs-Data-tag> '<StatePicker>'
					<StatePicker sections ariaLabel='State' value='CA'>
				<li>
					<code.docs-Data-tag> '<ProvincePicker>'
					<ProvincePicker sections ariaLabel='Province' value='ON'>
				<li>
					<code.docs-Data-tag> '<TimeZonePicker>'
					<TimeZonePicker sections ariaLabel='Time zone' value='America/New_York'>
				<li>
					<code.docs-Data-tag> '<ContinentPicker>'
					<ContinentPicker ariaLabel='Continent' value='EU'>
				<li>
					<code.docs-Data-tag> '<RegionPicker>'
					<RegionPicker sections ariaLabel='World region' value='154'>
				<li>
					<code.docs-Data-tag> '<ColorNamePicker>'
					<ColorNamePicker sections ariaLabel='Named colour' value='#4682b4'>
				<li>
					<code.docs-Data-tag> '<UnitPicker>'
					<UnitPicker sections ariaLabel='CSS unit' value='rem'>
				<li>
					<code.docs-Data-tag> '<MeasurePicker>'
					<MeasurePicker sections ariaLabel='Unit of measure' value='kilometer'>
				<li>
					<code.docs-Data-tag> '<NatoPicker>'
					<NatoPicker ariaLabel='Phonetic letter' value='S'>
				<li>
					<code.docs-Data-tag> '<BloodTypePicker>'
					<BloodTypePicker ariaLabel='Blood type' value='O+'>
				<li>
					<code.docs-Data-tag> '<PrefixPicker>'
					<PrefixPicker ariaLabel='Name prefix' value='dr'>
				<li>
					<code.docs-Data-tag> '<SuffixPicker>'
					<SuffixPicker ariaLabel='Name suffix' value='phd'>
				<li>
					<code.docs-Data-tag> '<CurrencyPicker>'
					<CurrencyPicker value='EUR' ariaLabel='Currency'>
				<li>
					<code.docs-Data-tag> '<LanguagePicker>'
					<LanguagePicker value='ja' ariaLabel='Language'>
				<li>
					<code.docs-Data-tag> '<CalendarSystemPicker>'
					<CalendarSystemPicker value='buddhist' ariaLabel='Calendar System'>
				<li>
					<code.docs-Data-tag> '<NumberingSystemPicker>'
					<NumberingSystemPicker value='arab' ariaLabel='Numbering System'>
				<li>
					<code.docs-Data-tag> '<CollationPicker>'
					<CollationPicker value='pinyin' ariaLabel='Collation'>
				<li>
					<code.docs-Data-tag> '<KeyboardKeyPicker>'
					<KeyboardKeyPicker sections value='ArrowUp' ariaLabel='Keyboard Key'>
				<li>
					<code.docs-Data-tag> '<DialingCodePicker>'
					<DialingCodePicker value='GB' ariaLabel='Dialing code'>
			<CodeBlock title='main.imba' code=PICKERS>

		<section id='packs'>
			<h2.docs-H2> t("data.sections.packs")
			<p> t("data.packs.body", count: PACKS.length)
			# A table to read (`plain`): the page writes the rows, since a source is a link. The
			# caption is a note under the table, and names it.
			<Table.docs-Data-table plain=yes columns=packColumns aria-labelledby='data-packs-caption'>
				for pack in PACKS
					<TableRow>
						<TableCell.docs-Data-kind rowHeader=yes> <code> pack.id
						# a pack that builds its rows from the engine has no count to give
						<TableCell> (pack.count ?? t("data.packs.fromEngine"))
						<TableCell>
							if pack.source.url
								<Link href=pack.source.url target='_blank'> pack.source.authority
							else
								pack.source.authority
						<TableCell>
							<span.docs-Data-when> when(pack.source.retrieved)
							<span.docs-Data-cadence> cadence(pack.source.cadence)
			<p#data-packs-caption.docs-Data-caption> t("data.packs.caption")

		<section id='filtering'>
			<h2.docs-H2> t("data.sections.filtering")
			<p> <Rich text=t("data.filtering.body")>
			<dl.docs-Data-props>
				for id in ['only', 'except', 'first', 'sections', 'locale']
					<div>
						<dt> <code> id
						<dd> t("data.filtering.props.{id}")

		<section id='staleness'>
			<h2.docs-H2> t("data.sections.staleness")
			<p> <Rich text=t("data.staleness.body")>
			<CodeBlock title=t('getStarted.terminal') language='shell' code=CHECK>
			<p> <Rich text=t("data.staleness.drift")>
