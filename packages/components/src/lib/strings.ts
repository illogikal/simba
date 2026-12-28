import { stringTranslations } from "./strings-translations";

/**
 * The words components use when an app doesn't give its own: the ProgressCircle's label and
 * the word a pending Button adds to its name ("Save pending"). They're English; an app in
 * another language sets them once, before it creates its stores:
 *
 *   import { setStrings } from 'simba'
 *   setStrings(loading: 'Wird geladen …', pending: 'läuft', selected: 'ausgewählt', ago: 'her')
 *
 * A store created afterwards starts with the new words; one created before keeps its own.
 * simba has its own translations of them (strings-translations.ts): `setStrings(stringsIn('de'))`.
 */
export const strings = {
	/** ProgressCircle's default `label` */
	loading: "Loading…",
	/** Button's default `pendingLabel` */
	pending: "pending",
	/** what a multiple-pick ComboBox's field reads once more than one row is picked */
	selected: "selected",
	/**
	 * what an AddressForm puts in front of the countries it takes, when it is asked to say so.
	 * The names follow it, so this is the lead-in alone and a colon is added after it.
	 */
	countriesAllowed: "Countries",
	/** the same, in front of the countries its narrowing took away */
	countriesExcluded: "Not available",
	/** what that note reads instead when nothing narrows the list at all */
	everyCountry: "Every country",
	/**
	 * the word a Countdown adds once it is past its moment and counting up. The numbers and
	 * their units are already on screen, so this is the pastness alone — English puts it after
	 * them ("3 days ago"), which is where the component draws it, so a language that marks the
	 * past with a preposition wants whichever of its words goes last ("her", "atrás", "前").
	 */
	ago: "ago",
	/**
	 * what a FontField says under itself when one of its parts holds something CSS cannot use.
	 * The part's own name goes in front of it — "Weight: not a weight" — so each of these is the
	 * trouble alone, and a language that puts it differently can say so.
	 */
	notALength: "not a length",
	/** a FontField's weight, which is a number from 100 to 900 or one of four words */
	notAWeight: "not a weight",
	/** a FontField's family, which is a font name or a stack of them */
	notAFamily: "not a font family",
	/** a FontField's style: `normal`, `italic`, or `oblique` with an angle after it */
	notAFontStyle: "not a font style",
	/** a FontField's line height, which is a number or a length */
	notALineHeight: "not a line height",
	/** a FontField part whose answers are a fixed set of words, such as capitalisation */
	notAChoice: "not one of the choices",
	/** what the cross in a Dialog's corner is called, for a reader who cannot see it */
	close: "Close",
	/** what a DropZone's button for taking the dropped file back out again is called */
	clear: "Remove",
	/** what a TextArea's cross for emptying the writing is called, for a reader who cannot see it */
	clearWriting: "Clear the writing",

	// AddressForm draws whichever of these the country asks for; the admin-area names are
	// the local word rather than a translation of "state", which is the point of having them.
	address_country: "Country",
	address_givenName: "First name",
	address_familyName: "Last name",
	address_firstFamilyName: "First surname",
	address_secondFamilyName: "Second surname",
	address_companyName: "Company",
	address_address1: "Address",
	address_address2: "Apartment, suite, etc.",
	address_addressNum: "Number",
	address_city: "City",
	address_postalCode: "Postal code",
	address_state: "State",
	address_region: "Region",
	address_province: "Province",
	address_prefecture: "Prefecture",
	address_republic: "Republic",
	address_do: "Province",
	address_si: "City",
	address_gu: "District",
	address_dong: "Neighbourhood",
	/**
	 * what a DropZone that takes multiple files calls the link for adding more of them. The
	 * message with its browse link is hidden once the zone is filled, so this stands in for it.
	 */
	addMore: "Add more",
	/**
	 * what a DropZone says when something was dropped on it that its `accept` list does not
	 * allow. It names no file type, because the zone already says which ones it takes.
	 */
	rejected: "That kind of file can't go here",
	/** what a DropZone says when what was dropped was turned away only because it is full */
	full: "That's as many files as this takes",
	/** the Calendar's button for putting the month back where today is */
	today: "Today",
	/** the Calendar's button for putting the month back where the picked day is */
	goToSelection: "Go to selection",
	/** what the Calendar's chevron back a month is called */
	previousMonth: "Previous month",
	/** what the Calendar's chevron on a month is called */
	nextMonth: "Next month",
	/** what the Calendar's chevron back a year is called */
	previousYear: "Previous year",
	/** what the Calendar's chevron on a year is called */
	nextYear: "Next year",
	/** the Tour's button for leaving before the end */
	skip: "Skip",
	/** the InLineAlert's button for taking the alert off the page once it has been read */
	dismiss: "OK",
	/** the LogicButton, when every rule around it has to match */
	and: "AND",
	/** the LogicButton, when any one of the rules around it is enough */
	or: "OR",
	/** Pagination's button to the page before this one */
	previous: "Previous",
	/** Pagination's button to the page after this one */
	next: "Next",
	/** Pagination's field for typing a page number into */
	page: "Page",
	/** Pagination's "of 20", between the page number and how many there are */
	of: "of",
	/** what a PickerButton on the end of a field is called, when it has no words of its own */
	showOptions: "Show options",
	/** what a Search's list says when nothing it can offer matches what has been typed */
	noResults: "No results",

	// ColorEditor, and the ColorField that opens one
	/** what a ColorEditor or ColorField is called when the page gives it no label */
	color: "Color",
	/** what a ColorEditor's own colors are called: "{label}: colors", or this alone */
	colors: "Colors",
	/** the heading over a ColorEditor's recent colors, and (with "colors") their group's name */
	recent: "Recent",
	recentColors: "Recent colors",
	/** the menu that picks the space a ColorEditor works in */
	colorSpace: "Color space",
	/** the button that picks a color from the screen, and its tooltip, which says what it does */
	eyedropper: "Eyedropper",
	eyedropperHint: "Pick a color from anywhere on the screen",
	/** what a ColorField's swatch is called; `{label}` is the field's own label, where it has one */
	chooseColor: "Choose a color",
	chooseColorFor: "{label}, choose a color",
	/** a ColorField's cross for emptying it */
	clearColor: "Clear the color",
	/** a ColorField's picker, when the field has no label to name it by */
	colorPicker: "Color picker",
	/** a ColorField's list of the page's CSS variables, and what it says when none match */
	cssVariables: "CSS variables",
	noVariable: "No variable of that name",

	// AudioPlayer
	/** what an AudioPlayer is called when the page gives it no label */
	audioPlayer: "Audio player",
	play: "Play",
	pause: "Pause",
	mute: "Mute",
	unmute: "Unmute",
	/** the scrubber; its value reads "1:12 of 3:40", with `of` from Pagination's words */
	seek: "Seek",
	volume: "Volume",
	/** the speed button's name, before the speed itself: "Playback speed, 1.5×" */
	playbackSpeed: "Playback speed",
	download: "Download",
	soundFailed: "This sound could not be loaded.",
	/** what a Dial is called when the page gives it no label */
	dial: "Dial",
	/** what folds away what does not fit: an ActionGroup's `overflow` menu, FontField's extra facets */
	more: "More",
	/** the list inside that FontField menu, of the typography properties it does not show by name */
	moreTypography: "More typography",
};

export type Strings = typeof strings;

/** The English words as shipped, untouched by setStrings (which changes `strings` itself). */
export const englishStrings: Readonly<Strings> = Object.freeze({ ...strings });

export { stringTranslations };

/** The languages simba has words in: "en" first, then each in strings-translations.ts. */
export const stringLocales: string[] = ["en", ...Object.keys(stringTranslations)];

/**
 * Every word in one language: its translations over the English ("de-AT" uses "de"). A
 * language simba doesn't have is all English.
 */
export function stringsIn(locale: string): Strings {
	const words = stringTranslations[locale] ?? stringTranslations[locale.split("-")[0] ?? ""] ?? {};
	return { ...englishStrings, ...words };
}

export function setStrings(next: Partial<Strings>): void {
	Object.assign(strings, next);
}
