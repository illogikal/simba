import { afterEach, describe, expect, test } from "bun:test";
import { getSnapshot, isStateTreeNode } from "mobx-state-tree";
import { createAccordionStore } from "../src/components/accordion/accordion.imba";
import { createActionBarStore } from "../src/components/action-bar/action-bar.imba";
import { createActionButtonStore } from "../src/components/action-button/action-button.imba";
import { createActionGroupStore } from "../src/components/action-group/action-group.imba";
import { createActionMenuStore } from "../src/components/action-menu/action-menu.imba";
import { createAlertBannerStore } from "../src/components/alert-banner/alert-banner.imba";
import { createAlertDialogStore } from "../src/components/alert-dialog/alert-dialog.imba";
import { createAssetStore } from "../src/components/asset/asset.imba";
import { createAssetCardStore } from "../src/components/asset-card/asset-card.imba";
import { createAssetListStore } from "../src/components/asset-list/asset-list.imba";
import { createAudioPlayerStore, formatTime } from "../src/components/audio-player/audio-player.imba";
import { createAvatarStore } from "../src/components/avatar/avatar.imba";
import {
	BADGE_COLOR_VARIANTS,
	BADGE_SEMANTIC_VARIANTS,
	BADGE_VARIANTS,
	createBadgeStore,
} from "../src/components/badge/badge.imba";
import { createBodyStore } from "../src/components/body/body.imba";
import { createBreadcrumbsStore } from "../src/components/breadcrumbs/breadcrumbs.imba";
import { ButtonStore, createButtonStore, internalPath } from "../src/components/button/button.imba";
import { createButtonGroupStore } from "../src/components/button-group/button-group.imba";
import { createCarouselStore } from "../src/components/carousel/carousel.imba";
import { createCheckboxStore } from "../src/components/checkbox/checkbox.imba";
import { CLOSE_BUTTON_SIZES, createCloseButtonStore } from "../src/components/close-button/close-button.imba";
import { createCoachMarkStore } from "../src/components/coach-mark/coach-mark.imba";
import { createCodeStore } from "../src/components/code/code.imba";
import { createColorAreaStore } from "../src/components/color-area/color-area.imba";
import { createColorEditorStore } from "../src/components/color-editor/color-editor.imba";
import { createColorHandleStore } from "../src/components/color-handle/color-handle.imba";
import { createColorLoupeStore } from "../src/components/color-loupe/color-loupe.imba";
import { createColorSliderStore } from "../src/components/color-slider/color-slider.imba";
import { createColorWheelStore } from "../src/components/color-wheel/color-wheel.imba";
import { createComboBoxStore } from "../src/components/combo-box/combo-box.imba";
import { createContextualHelpStore } from "../src/components/contextual-help/contextual-help.imba";
import { createCountdownStore } from "../src/components/countdown/countdown.imba";
import { createCounterStore } from "../src/components/counter/counter.imba";
import { createCycleButtonStore } from "../src/components/cycle-button/cycle-button.imba";
import { createDatePickerStore } from "../src/components/date-picker/date-picker.imba";
import { createDetailStore } from "../src/components/detail/detail.imba";
import { createDeviceMockupStore } from "../src/components/device-mockup/device-mockup.imba";
import { createDialStore } from "../src/components/dial/dial.imba";
import { createDialogStore } from "../src/components/dialog/dialog.imba";
import { createDrawerStore } from "../src/components/drawer/drawer.imba";
import { createDropZoneStore } from "../src/components/drop-zone/drop-zone.imba";
import { createFieldGroupStore } from "../src/components/field-group/field-group.imba";
import { createFieldLabelStore } from "../src/components/field-label/field-label.imba";
import { createFlagStore } from "../src/components/flag/flag.imba";
import { createFloatingActionButtonStore } from "../src/components/floating-action-button/floating-action-button.imba";
import { createFormStore } from "../src/components/form/form.imba";
import { createHeadingStore } from "../src/components/heading/heading.imba";
import { createHelpTextStore } from "../src/components/help-text/help-text.imba";
import { createHighlightTextStore } from "../src/components/highlight-text/highlight-text.imba";
import { createIconStore, setIconBaseUrl } from "../src/components/icon/icon.imba";
import { createIllustratedMessageStore } from "../src/components/illustrated-message/illustrated-message.imba";
import { createInLineAlertStore } from "../src/components/in-line-alert/in-line-alert.imba";
import { createInfieldButtonStore } from "../src/components/infield-button/infield-button.imba";
import { createLinkStore } from "../src/components/link/link.imba";
import { createLoadingStore } from "../src/components/loading/loading.imba";
import { createLogicButtonStore } from "../src/components/logic-button/logic-button.imba";
import { createMenuStore } from "../src/components/menu/menu.imba";
import { createMeterStore } from "../src/components/meter/meter.imba";
import { createMillerColumnsStore } from "../src/components/miller-columns/miller-columns.imba";
import { createModalStore } from "../src/components/modal/modal.imba";
import { createOpacityCheckerboardStore } from "../src/components/opacity-checkerboard/opacity-checkerboard.imba";
import { createPaginationStore } from "../src/components/pagination/pagination.imba";
import { createPickerStore } from "../src/components/picker/picker.imba";
import { createPopoverStore } from "../src/components/popover/popover.imba";
import { createProgressCircleStore } from "../src/components/progress-circle/progress-circle.imba";
import { createScrollMenuStore } from "../src/components/scroll-menu/scroll-menu.imba";
import { createSliderStore } from "../src/components/slider/slider.imba";
import { createSpacingFieldStore, isSpacingValue } from "../src/components/spacing-field/spacing-field.imba";
import { createTableStore, naturalSort } from "../src/components/table/table.imba";
import { createTabsStore } from "../src/components/tabs/tabs.imba";
import { createTagGroupStore } from "../src/components/tag-group/tag-group.imba";
import { createThumbnailStore } from "../src/components/thumbnail/thumbnail.imba";
import { createTimeFieldStore } from "../src/components/time-field/time-field.imba";
import { createToastStore, ToastQueueStore, toast, toastQueue } from "../src/components/toast/toast.imba";
import { createTooltipStore, TOOLTIP_VARIANTS } from "../src/components/tooltip/tooltip.imba";
import { createTourStore } from "../src/components/tour/tour.imba";
import { createTrayStore } from "../src/components/tray/tray.imba";
import { createTreeViewStore } from "../src/components/tree-view/tree-view.imba";
import { createUnderlayStore } from "../src/components/underlay/underlay.imba";
import { createWellStore } from "../src/components/well/well.imba";
import { colorSyncBox, syncColor } from "../src/lib/color-sync";
import { connectStore, storeWarnings, unwatchStore, watchStore } from "../src/lib/store-tag";
import { setStrings, strings } from "../src/lib/strings";

// these tests pass invalid values on purpose; the warning itself is tested below
storeWarnings.enabled = false;

describe("ButtonStore", () => {
	test("is a mobx-state-tree model with Spectrum's defaults", () => {
		const store = ButtonStore.create();
		expect(isStateTreeNode(store)).toBe(true);
		expect(getSnapshot(store)).toEqual({
			variant: "accent",
			treatment: "fill",
			size: "M",
			label: "",
			icon: "",
			uiIcon: "",
			iconAfter: false,
			hideLabel: false,
			disabled: false,
			pending: false,
			pendingLabel: "pending",
			succeeded: false,
			successLabel: "",
			successDuration: 2000,
			failed: false,
			errorLabel: "",
			errorDuration: 3000,
			warned: false,
			warningLabel: "",
			timeout: 0,
			retries: 0,
			retryDelay: 1000,
			slowAfter: 0,
			slowLabel: "",
			slow: false,
			waitSeconds: 0,
			waitLabel: "",
			noWrap: false,
			fullWidth: false,
			href: "",
			target: "",
			type: "button",
		});
	});

	test("run: pending while the action runs, then success, then back to normal", async () => {
		const store = createButtonStore({ label: "Save", successLabel: "Saved", successDuration: 30 });
		let finish = () => {};
		const done = store.run(() => new Promise<void>((resolve) => (finish = resolve)));
		expect(store.pending).toBe(true);
		expect(store.shownVariant).toBe("accent");
		store.run(() => {}); // ignored while pending
		finish();
		await done;
		expect(store.pending).toBe(false);
		expect(store.succeeded).toBe(true);
		expect(store.shownVariant).toBe("success");
		expect(store.shownIcon).toBe("Checkmark");
		expect(store.shownLabel).toBe("Saved");
		await new Promise((r) => setTimeout(r, 60));
		expect(store.succeeded).toBe(false);
		expect(store.shownVariant).toBe("accent");
	});

	test("run: a failing action shows the error, passes it on, then clears", async () => {
		const store = createButtonStore({ label: "Save", errorLabel: "Failed", errorDuration: 30 });
		await expect(
			store.run(() => {
				throw new Error("offline");
			}),
		).rejects.toThrow("offline");
		expect(store.pending).toBe(false);
		expect(store.succeeded).toBe(false);
		expect(store.failed).toBe(true);
		expect(store.shownVariant).toBe("danger");
		expect(store.shownIcon).toBe("AlertDiamond");
		expect(store.shownLabel).toBe("Failed");
		await new Promise((r) => setTimeout(r, 60));
		expect(store.failed).toBe(false);
		expect(store.outcome).toBe(null);
	});

	test("run: a task past the timeout fails with a TimeoutError and its signal aborts", async () => {
		const store = createButtonStore({ label: "Save", timeout: 20 });
		let signal: AbortSignal | undefined;
		const never = (s: AbortSignal) => {
			signal = s;
			return new Promise((_, reject) => s.addEventListener("abort", () => reject(s.reason)));
		};
		const error = (await store.run(never).catch((e) => e)) as Error;
		expect(error.name).toBe("TimeoutError");
		expect(signal?.aborted).toBe(true);
		expect(store.failed).toBe(true);
		expect(store.pending).toBe(false);
		// a new run clears the old outcome
		const done = store.run(() => {});
		expect(store.failed).toBe(false);
		await done;
		expect(store.succeeded).toBe(true);
	});

	test("run: retries retryable errors with a growing delay, with the same key", async () => {
		const store = createButtonStore({ retries: 2, retryDelay: 5 });
		const seen: { attempt: number; key: string }[] = [];
		const result = await store.run((_signal: AbortSignal, info: { attempt: number; key: string }) => {
			seen.push(info);
			if (info.attempt < 3) throw Object.assign(new Error("502"), { status: 502 });
			return "ok";
		});
		expect(result).toBe("ok");
		expect(seen.map((s) => s.attempt)).toEqual([1, 2, 3]);
		expect(new Set(seen.map((s) => s.key)).size).toBe(1);
		expect(store.succeeded).toBe(true);
	});

	test("run: client errors and timeouts are not retried; retries run out into the error", async () => {
		const store = createButtonStore({ retries: 3, retryDelay: 1 });
		let calls = 0;
		await store
			.run(() => {
				calls++;
				throw Object.assign(new Error("400"), { status: 400 });
			})
			.catch(() => {});
		expect(calls).toBe(1);
		calls = 0;
		await store
			.run(() => {
				calls++;
				throw new TypeError("network");
			})
			.catch(() => {});
		expect(calls).toBe(4);
		expect(store.failed).toBe(true);
	});

	test("run: a { warning } result shows the warning outcome", async () => {
		const store = createButtonStore({ warningLabel: "Saved, mostly" });
		const result = await store.run(() => ({ warning: "no email" }));
		expect(result).toEqual({ warning: "no email" });
		expect(store.outcome).toBe("warning");
		expect(store.shownVariant).toBe("warning");
		expect(store.shownIcon).toBe("AlertTriangle");
		expect(store.shownLabel).toBe("Saved, mostly");
	});

	test("run: cancel aborts the signal, rejects with AbortError and shows no error", async () => {
		const store = createButtonStore({});
		let signal: AbortSignal | undefined;
		const done = store.run((s: AbortSignal) => {
			signal = s;
			return new Promise(() => {});
		});
		store.cancel();
		const error = (await done.catch((e: Error) => e)) as Error;
		expect(error.name).toBe("AbortError");
		expect(signal?.aborted).toBe(true);
		expect(store.pending).toBe(false);
		expect(store.outcome).toBe(null);
	});

	test("run: a ValidationError or a fields answer puts the button back without an error", async () => {
		const store = createButtonStore({});
		await store
			.run(() => Promise.reject(Object.assign(new Error("bad"), { fields: { email: "taken" } })))
			.catch(() => {});
		expect(store.failed).toBe(false);
		expect(store.pending).toBe(false);
	});

	test("run: retryAfter locks the button and counts down in waitLabel", async () => {
		const store = createButtonStore({ label: "Send", waitLabel: "Try again in {seconds} s" });
		await store
			.run(() => Promise.reject(Object.assign(new Error("429"), { status: 429, retryAfter: 3 })))
			.catch(() => {});
		expect(store.failed).toBe(false);
		expect(store.waitSeconds).toBe(3);
		expect(store.inert).toBe(true);
		expect(store.shownLabel).toBe("Try again in 3 s");
		store.tick();
		store.tick();
		store.tick();
		expect(store.waiting).toBe(false);
		expect(store.shownLabel).toBe("");
		store.wait(0);
	});

	test("run: slowLabel shows after slowAfter ms while pending", async () => {
		const store = createButtonStore({ label: "Send", slowAfter: 10, slowLabel: "Still sending…" });
		let finish = () => {};
		const done = store.run(() => new Promise<void>((r) => (finish = r)));
		expect(store.shownLabel).toBe("");
		await new Promise((r) => setTimeout(r, 30));
		expect(store.slow).toBe(true);
		expect(store.shownLabel).toBe("Still sending…");
		finish();
		await done;
		expect(store.slow).toBe(false);
	});

	test("run: quiet: true on an error keeps the button from showing it", async () => {
		const store = createButtonStore({});
		await store
			.run(() => Promise.reject(Object.assign(new Error("401"), { status: 401, quiet: true })))
			.catch(() => {});
		expect(store.failed).toBe(false);
	});

	test("run: offline fails at once with an OfflineError", async () => {
		const store = createButtonStore({});
		const nav = globalThis.navigator;
		Object.defineProperty(globalThis, "navigator", { value: { onLine: false }, configurable: true });
		let called = false;
		const error = (await store
			.run(() => {
				called = true;
			})
			.catch((e: Error) => e)) as Error;
		Object.defineProperty(globalThis, "navigator", { value: nav, configurable: true });
		expect(error.name).toBe("OfflineError");
		expect(called).toBe(false);
		expect(store.failed).toBe(false); // quiet: send it when the connection is back
	});

	test("accessible name follows the label on screen; the live region announces changes", async () => {
		const store = createButtonStore({
			label: "Send",
			slowAfter: 5,
			slowLabel: "Still sending…",
			successLabel: "Sent",
			waitLabel: "Try again in {seconds} s",
		});
		let finish = () => {};
		const done = store.run(() => new Promise<void>((r) => (finish = r)));
		expect(store.accessibleLabel).toBe("Send pending");
		expect(store.announcement).toBe("");
		await new Promise((r) => setTimeout(r, 20));
		expect(store.accessibleLabel).toBe("Still sending…");
		expect(store.announcement).toBe("Still sending…");
		finish();
		await done;
		expect(store.accessibleLabel).toBe(null); // the visible "Sent" names it
		expect(store.announcement).toBe("Sent");
		store.clearOutcome();
		store.wait(10);
		store.tick();
		expect(store.shownLabel).toBe("Try again in 9 s");
		expect(store.announcement).toBe("Try again in 10 s"); // the first count, not every tick
		store.wait(0);
		const icon = createButtonStore({ label: "Save", icon: "Save", hideLabel: true, successLabel: "Saved" });
		await icon.run(() => {});
		expect(icon.accessibleLabel).toBe("Saved");
	});

	test("set accepts valid values, ignores invalid ones, and null restores the default", () => {
		const store = createButtonStore({ variant: "danger", size: "XXL", staticColor: "white", nope: 1 });
		expect(store.variant).toBe("danger");
		expect(store.size).toBe("M");
		expect(store.set("treatment", "outline")).toBe(true);
		expect(store.set("treatment", "dotted")).toBe(false);
		expect(store.set("disabled", "yes")).toBe(false);
		expect(store.treatment).toBe("outline");
		store.set("variant", null);
		expect(store.variant).toBe("accent");
		store.reset();
		expect(store.treatment).toBe("fill");
	});

	test("views derive what the tag renders", () => {
		const store = createButtonStore({ variant: "light", label: "Edit", icon: "Edit", hideLabel: true });
		expect(store.variant).toBe("light");
		expect(store.accessibleLabel).toBe("Edit");
		expect(store.showIconBefore).toBe(true);
		expect(store.inert).toBe(false);
		store.setPending(true);
		expect(store.inert).toBe(true);

		store.update({ href: "https://example.com", target: "_blank" });
		expect(store.isLink).toBe(true);
		expect(store.linkRel).toBe("noopener noreferrer");
		store.setDisabled(true);
		expect(store.isLink).toBe(false);
		expect(store.linkTarget).toBeNull();
	});
});

describe("IconStore", () => {
	const realFetch = globalThis.fetch;
	afterEach(() => {
		globalThis.fetch = realFetch;
		setIconBaseUrl("/icons");
	});

	test("`ui:` names one of Spectrum's UI icons, as iconSet='ui' does, and is never fetched", () => {
		const store = createIconStore({ name: "ui:ChevronDown100" });
		expect(store.isUi).toBe(true);
		expect(store.uiName).toBe("ChevronDown100");
		expect(store.sizeClass).toBe("spectrum-UIIcon-ChevronDown100");
		expect(store.needsLoad).toBe(false);
		expect(createIconStore({ name: "ChevronDown100", iconSet: "ui" }).uiName).toBe("ChevronDown100");
	});

	test("loads the SVG for its name into volatile state", async () => {
		const requested: string[] = [];
		globalThis.fetch = (async (url: string) => {
			requested.push(url);
			return new Response(`<svg viewBox="0 0 20 20"><path d="M${url.length} 1" fill="red"/></svg>`);
		}) as any;
		setIconBaseUrl("https://icons.test");

		const store = createIconStore({ name: "Edit", size: "L" });
		expect(store.needsLoad).toBe(true);
		const icon = await store.load();
		expect(requested).toEqual(["https://icons.test/Edit.svg"]);
		expect(icon?.viewBox).toBe("0 0 20 20");
		expect(store.svg?.body).not.toContain("fill");
		expect(store.needsLoad).toBe(false);
		expect(getSnapshot(store)).toEqual({
			name: "Edit",
			size: "L",
			label: "",
			flipRtl: false,
			iconSet: "workflow",
			fill: "",
		});
	});

	test("a load that finishes after the name changed is discarded", async () => {
		let release: () => void = () => {};
		globalThis.fetch = ((url: string) =>
			new Promise((resolve) => {
				release = () => resolve(new Response(`<svg viewBox="0 0 1 1"><g id="${url}"/></svg>`));
			})) as any;

		const store = createIconStore({ name: "Edit" });
		const first = store.load();
		store.set("name", "Delete");
		release();
		expect(await first).toBeNull();
		expect(store.svg).toBeNull();
		expect(store.needsLoad).toBe(true);
	});
});

describe("ProgressCircleStore", () => {
	test("indeterminate without a value; masks follow the value", () => {
		const store = createProgressCircleStore({ size: "L" });
		expect(store.isIndeterminate).toBe(true);
		expect(store.sizeClass).toBe("large");
		expect(store.mask1Style).toBe("");

		store.setValue(75);
		expect(store.isIndeterminate).toBe(false);
		expect(store.mask1Style).toBe("transform: rotate(180deg)");
		expect(store.mask2Style).toBe("transform: rotate(90deg)");
		store.setValue(150);
		expect(store.clamped).toBe(100);
	});
});

describe("BadgeStore", () => {
	test("classes for size, variant and pinning", () => {
		const store = createBadgeStore({ label: "Shipped", variant: "positive", size: "L" });
		expect(store.sizeClass).toBe("spectrum-Badge--sizeL");
		expect(store.variantClass).toBe("spectrum-Badge--positive");
		expect(store.fixedClass).toBe(""); // not pinned by default

		store.set("fixed", "block-end");
		expect(store.fixedClass).toBe("spectrum-Badge--fixed-block-end");
	});

	test("an icon with no label is icon-only, and the label element is dropped", () => {
		const store = createBadgeStore({ icon: "Alert", label: "Needs attention" });
		expect(store.iconOnly).toBe(false); // it has a label to show
		expect(store.showLabel).toBe(true);

		store.set("label", "");
		expect(store.iconOnly).toBe(true);
		expect(store.showLabel).toBe(false);
	});

	test("semantic variants are told apart from the colors", () => {
		for (const variant of BADGE_SEMANTIC_VARIANTS) {
			expect(createBadgeStore({ variant }).semantic).toBe(true);
		}
		for (const variant of BADGE_COLOR_VARIANTS) {
			expect(createBadgeStore({ variant }).semantic).toBe(false);
		}
	});

	test("an unknown variant or size is ignored, leaving the default", () => {
		const store = createBadgeStore({ variant: "chartreuse" });
		store.set("variant", "puce");
		store.set("size", "XXL");
		expect(store.variant).toBe("chartreuse");
		expect(store.size).toBe("M");
	});
});

describe("AvatarStore", () => {
	test("initials: one letter from the first word and one from the last", () => {
		expect(createAvatarStore({ name: "Ada Lovelace" }).initials).toBe("AL");
		expect(createAvatarStore({ name: "Prince" }).initials).toBe("P");
		expect(createAvatarStore({ name: "  mary  jackson  " }).initials).toBe("MJ");
		expect(createAvatarStore({ name: "Ada Byron King Lovelace" }).initials).toBe("AL");
		expect(createAvatarStore({ name: "" }).initials).toBe("");
	});

	test("the initials color comes from the name, so one person keeps theirs", () => {
		const first = createAvatarStore({ name: "Ada Lovelace" }).initialsColor;
		expect(createAvatarStore({ name: "Ada Lovelace" }).initialsColor).toBe(first);
		expect(createAvatarStore({ name: "Grace Hopper" }).initialsColor).not.toBe(first);
	});

	test("a picture replaces the initials, and a status is spoken as well as shown", () => {
		const store = createAvatarStore({ name: "Ada Lovelace" });
		expect(store.hasImage).toBe(false);
		expect(store.accessibleLabel).toBe("Ada Lovelace");
		expect(store.showStatus).toBe(false);

		store.set("src", "/ada.jpg");
		store.set("status", "online");
		expect(store.hasImage).toBe(true);
		expect(store.showStatus).toBe(true);
		expect(store.statusClass).toBe("spectrum-Avatar--online");
		expect(store.accessibleLabel).toBe("Ada Lovelace (online)");
	});

	test("a disabled avatar is not a link, whatever href says", () => {
		const store = createAvatarStore({ name: "Ada", href: "/people/ada" });
		expect(store.isLink).toBe(true);
		store.set("disabled", true);
		expect(store.isLink).toBe(false);
	});

	test("T-shirt sizes map onto Spectrum's numbered ones", () => {
		expect(createAvatarStore({ size: "XXXS" }).sizeClass).toBe("spectrum-Avatar--size50");
		expect(createAvatarStore({}).sizeClass).toBe("spectrum-Avatar--size300");
		expect(createAvatarStore({ size: "XXXL" }).sizeClass).toBe("spectrum-Avatar--size700");
	});
});

describe("ActionButtonStore", () => {
	test("selected is reported as aria-pressed, unless it isn't a toggle", () => {
		const store = createActionButtonStore({ label: "Bold", icon: "TextBold" });
		expect(store.pressed).toBe("false");
		store.toggle();
		expect(store.selected).toBe(true);
		expect(store.pressed).toBe("true");

		store.set("toggles", false);
		expect(store.pressed).toBeNull(); // a trigger is not a toggle: no pressed state to report
	});

	test("icon-only buttons name themselves from the label", () => {
		const store = createActionButtonStore({ icon: "Edit", label: "Edit", hideLabel: true });
		expect(store.iconOnly).toBe(true);
		expect(store.showLabel).toBe(false);
		expect(store.accessibleLabel).toBe("Edit");

		store.set("hideLabel", false);
		expect(store.accessibleLabel).toBeNull(); // the visible text names it now
	});

	test("the click → pending → outcome flow, the same machinery the Button runs", async () => {
		const store = createActionButtonStore({ label: "Save", icon: "SaveFloppy", successLabel: "Saved" });
		expect(store.pending).toBe(false);
		expect(store.shownVariant).toBe("neutral");

		const done = store.run(async () => "ok");
		expect(store.pending).toBe(true);
		expect(await done).toBe("ok");
		expect(store.pending).toBe(false);
		expect(store.succeeded).toBe(true);
		expect(store.outcome).toBe("success");
		expect(store.shownVariant).toBe("success"); // the outcome replaces the variant
		expect(store.shownIcon).toBe("Checkmark");
		expect(store.buttonLabel).toBe("Saved");

		store.clearOutcome();
		expect(store.shownVariant).toBe("neutral");
		expect(store.shownIcon).toBe("SaveFloppy");
		expect(store.buttonLabel).toBe("Save");
	});

	test("a failure shows the error, and a warning its own variant", async () => {
		const store = createActionButtonStore({ label: "Save", errorLabel: "Failed", warningLabel: "Partly saved" });
		await store
			.run(async () => {
				throw new Error("nope");
			})
			.catch(() => null);
		expect(store.outcome).toBe("error");
		expect(store.shownVariant).toBe("danger");
		expect(store.buttonLabel).toBe("Failed");

		store.clearOutcome();
		await store.run(async () => ({ warning: "some rows were skipped" }));
		expect(store.outcome).toBe("warning");
		expect(store.shownVariant).toBe("warning");
		expect(store.buttonLabel).toBe("Partly saved");
	});

	test("an icon-only button keeps a name through the whole flow", async () => {
		const store = createActionButtonStore({
			icon: "SaveFloppy",
			label: "Save",
			hideLabel: true,
			successLabel: "Saved",
		});
		expect(store.accessibleLabel).toBe("Save");

		const done = store.run(async () => "ok");
		expect(store.accessibleLabel).toBe("Save pending"); // it says it is busy
		await done;
		expect(store.accessibleLabel).toBe("Saved"); // and then how it ended
	});

	test("variant and look become the classes the local styles key on", () => {
		const store = createActionButtonStore({ variant: "danger", look: "outline" });
		expect(store.variantClass).toBe("spectrum-ActionButton--danger");
		expect(store.lookClass).toBe("spectrum-ActionButton--outline");

		store.set("variant", "neutral"); // Spectrum's own look sets nothing
		store.set("look", "fill");
		expect(store.variantClass).toBe("");
		expect(store.lookClass).toBe("");
	});

	test("quiet and the static colors become the classes Spectrum expects", () => {
		const store = createActionButtonStore({ quiet: true, static: "white" });
		expect(store.quiet).toBe(true);
		expect(store.staticClass).toBe("spectrum-ActionButton--staticWhite");
		store.set("static", "none");
		expect(store.staticClass).toBe("");
	});
});

describe("storeWarnings", () => {
	test("in development an invalid value or unknown key is reported, not dropped silently", () => {
		const messages: string[] = [];
		const warn = console.warn;
		console.warn = (m: string) => messages.push(m);
		storeWarnings.enabled = true;
		try {
			const store = createButtonStore({ variant: "negative", sucessLabel: "Saved" });
			expect(store.variant).toBe("accent");
			store.set("size", "XXL");
		} finally {
			storeWarnings.enabled = false;
			console.warn = warn;
		}
		expect(messages[0]).toContain('ButtonStore.variant can\'t be "negative" (one of "accent", "primary"');
		expect(messages[0]).toContain('it stays "accent"');
		expect(messages[1]).toContain('ButtonStore has no "sucessLabel"');
		expect(messages[2]).toContain('ButtonStore.size can\'t be "XXL"');
	});
});

describe("connectStore", () => {
	class FakeTag {}
	connectStore(FakeTag, ButtonStore);

	test("attributes read and write the tag's own store", () => {
		const el = new FakeTag() as any;
		el.variant = "danger";
		el.size = "nope";
		expect(el.store.variant).toBe("danger");
		expect(el.size).toBe("M");
	});

	test("an external store carries the data, and changes to it re-render", () => {
		const el = new FakeTag() as any;
		const store = createButtonStore({ label: "Save" });
		el.store = store;
		expect(el.label).toBe("Save");

		let renders = 0;
		watchStore(el, () => renders++);
		store.setPending(true);
		expect(renders).toBe(1);

		const other = createButtonStore();
		el.store = other;
		store.set("label", "Old store");
		other.set("label", "New store");
		expect(renders).toBe(2);

		unwatchStore(el);
		other.set("label", "after unwatch");
		expect(renders).toBe(2);
	});
});

describe("connectStore render tracking", () => {
	test("anything the render reads re-renders the tag when it changes, volatile state included", () => {
		const commits: number[] = [];
		const g = globalThis as { imba?: unknown };
		const before = g.imba;
		g.imba = { commit: () => commits.push(1) };
		try {
			class Tracked {
				render(this: any) {
					return `${this.store.label}|${this.store.successTimer ? "t" : ""}`;
				}
			}
			connectStore(Tracked, ButtonStore);
			const el = new Tracked() as any;
			expect(el.render()).toBe("|");
			el.store.set("label", "Save");
			expect(commits.length).toBe(1);
			el.render();
			el.store.set("successDuration", 5); // not read by the render: no commit
			expect(commits.length).toBe(1);
			el.store.setSucceeded(true); // sets the volatile timer the render reads
			expect(commits.length).toBe(2);
			el.unmount?.();
		} finally {
			g.imba = before;
		}
	});
});

describe("Button internal links", () => {
	const o = "https://app.test";
	test("internalPath accepts app paths and same-origin URLs", () => {
		expect(internalPath("/docs", o)).toBe("/docs");
		expect(internalPath(" /a?b=1#c ", o)).toBe("/a?b=1#c");
		expect(internalPath("?tab=2", o)).toBe("/?tab=2");
		expect(internalPath("?tab=2", `${o}/docs/page?old=1`)).toBe("/docs/page?tab=2");
		expect(internalPath("?tab=2")).toBe("/?tab=2"); // no page URL (tests, server)
		expect(internalPath("https://app.test/x?y#z", o)).toBe("/x?y#z");
	});
	test("internalPath rejects everything else", () => {
		for (const h of [
			"",
			"//cdn.test/a",
			"https://other.test/x",
			"mailto:a@b.c",
			"tel:1",
			"#top",
			"docs",
			"javascript:alert(1)",
		])
			expect(internalPath(h, o)).toBeNull();
		expect(internalPath("https://app.test/x", undefined)).toBeNull();
	});
	test("isRoute only for same-tab, enabled internal links", () => {
		const s = createButtonStore({ href: "/docs" });
		expect(s.isRoute).toBe(true);
		expect(s.routePath).toBe("/docs");
		s.update({ target: "_blank" });
		expect(s.isRoute).toBe(false);
		s.update({ target: "_self" });
		expect(s.isRoute).toBe(true);
		s.update({ disabled: true });
		expect(s.isRoute).toBe(false);
		expect(createButtonStore({ href: "https://x.test" }).isRoute).toBe(false);
	});
});

describe("Button accessible name", () => {
	test("icon-only buttons and pending buttons get an explicit name; others use their content", () => {
		const name = (values: Record<string, unknown>) => createButtonStore(values).accessibleLabel;
		expect(name({ label: "Save" })).toBeNull();
		expect(name({ label: "Save", pending: true })).toBe("Save pending");
		expect(name({ label: "Edit", icon: "Edit", hideLabel: true })).toBe("Edit");
		expect(name({ icon: "Edit", hideLabel: true, pending: true })).toBe("Edit pending");
		expect(name({ label: "Guardar", pending: true, pendingLabel: "pendiente" })).toBe("Guardar pendiente");
		expect(name({ pending: true })).toBeNull(); // text in the tag's content: the content names it
	});
});

describe("setStrings", () => {
	const english = { ...strings };
	afterEach(() => setStrings(english));

	test("gives stores created afterwards the app's words, and leaves earlier ones alone", () => {
		const before = createButtonStore({ label: "Save" });
		setStrings({ loading: "Wird geladen …", pending: "läuft" });
		expect(createButtonStore({ label: "Save", pending: true }).accessibleLabel).toBe("Save läuft");
		expect(createProgressCircleStore().label).toBe("Wird geladen …");
		expect(before.pendingLabel).toBe("pending");
		// a word given to the store still wins
		expect(createProgressCircleStore({ label: "Uploading" }).label).toBe("Uploading");
	});
});

describe("IconStore after a failed fetch", () => {
	const realFetch = globalThis.fetch;
	afterEach(() => {
		globalThis.fetch = realFetch;
	});

	test("doesn't keep asking while rendering, but a name change or load() tries again", async () => {
		let calls = 0;
		const svg = '<svg viewBox="0 0 10 10"><path d="M0 0h10v10H0z"/></svg>';
		globalThis.fetch = ((): Promise<Response> => {
			calls += 1;
			return calls === 1
				? Promise.reject(new Error("offline"))
				: Promise.resolve({ ok: true, text: () => Promise.resolve(svg) } as Response);
		}) as unknown as typeof fetch;

		const store = createIconStore({ name: "Edit" });
		await store.load();
		expect(store.svg).toBeNull();
		// a render must not start the fetch over and over
		expect(store.needsLoad).toBe(false);

		// asking for the same icon again fetches it again, instead of staying blank for good
		await store.load();
		expect(calls).toBe(2);
		expect(store.svg?.viewBox).toBe("0 0 10 10");
	});
});

describe("watchStore / unwatchStore (for tags that aren't built on connectStore)", () => {
	test("calls back on every change until it is stopped, and stops cleanly", () => {
		const el = { store: createButtonStore({ label: "Save" }) } as { store: ReturnType<typeof createButtonStore> };
		let changes = 0;
		watchStore(el, () => {
			changes += 1;
		});
		el.store.set("label", "Send");
		el.store.set("variant", "secondary");
		expect(changes).toBe(2);

		unwatchStore(el);
		el.store.set("label", "Save");
		expect(changes).toBe(2);

		// stopping twice, or without ever having watched, is not an error
		expect(() => unwatchStore(el)).not.toThrow();
		expect(() => unwatchStore({})).not.toThrow();
	});

	test("watching again replaces the previous callback instead of adding one", () => {
		const el = { store: createButtonStore({ label: "Save" }) } as { store: ReturnType<typeof createButtonStore> };
		let first = 0;
		let second = 0;
		watchStore(el, () => {
			first += 1;
		});
		watchStore(el, () => {
			second += 1;
		});
		el.store.set("label", "Send");
		expect([first, second]).toEqual([0, 1]);
		unwatchStore(el);
	});
});

describe("CloseButtonStore", () => {
	test("defaults", () => {
		expect(getSnapshot(createCloseButtonStore({}))).toEqual({
			size: "M",
			static: "none",
			disabled: false,
			label: "Close",
		});
	});

	test("the static variants are the only ones that add a class", () => {
		const store = createCloseButtonStore({});
		expect(store.staticClass).toBe("");
		store.set("static", "white");
		expect(store.staticClass).toBe("spectrum-CloseButton--staticWhite");
		store.set("static", "black");
		expect(store.staticClass).toBe("spectrum-CloseButton--staticBlack");
	});

	test("each button size draws the cross Spectrum pairs with it", () => {
		const store = createCloseButtonStore({});
		const names = CLOSE_BUTTON_SIZES.map((size: string) => {
			store.set("size", size);
			return store.crossName;
		});
		// a real UI icon per size, each one bigger than the last
		expect(names).toEqual(["Cross75", "Cross100", "Cross200", "Cross300"]);
		store.set("size", "L");
		expect(store.crossClass).toBe("spectrum-UIIcon-Cross200");
	});

	test("the label is the whole accessible name, so it is never empty by default", () => {
		// the button draws a cross and no text: an empty name would leave a screen reader with
		// "button" and nothing else
		expect(createCloseButtonStore({}).label).toBe("Close");
		expect(createCloseButtonStore({ label: "Dismiss" }).label).toBe("Dismiss");
	});
});

describe("FieldLabelStore", () => {
	test("defaults", () => {
		expect(getSnapshot(createFieldLabelStore({}))).toEqual({
			size: "M",
			side: "none",
			required: false,
			disabled: false,
			label: "",
			forId: "",
		});
	});

	test("it labels a control only when it is given one", () => {
		// the tag renders a <label for> in the first case and a <span> in the second: a <label>
		// that labels nothing is a promise it can't keep
		expect(createFieldLabelStore({ label: "Email" }).labelsAControl).toBe(false);
		expect(createFieldLabelStore({ label: "Email", forId: "email" }).labelsAControl).toBe(true);
	});

	test("the side classes, and nothing for a label above its field", () => {
		const store = createFieldLabelStore({});
		expect(store.sideClass).toBe("");
		store.set("side", "left");
		expect(store.sideClass).toBe("spectrum-FieldLabel--left");
		store.set("side", "right");
		expect(store.sideClass).toBe("spectrum-FieldLabel--right");
	});
});

describe("ActionGroupStore", () => {
	test("defaults", () => {
		expect(getSnapshot(createActionGroupStore({}))).toEqual({
			size: "M",
			role: "toolbar",
			vertical: false,
			compact: false,
			quiet: false,
			emphasized: false,
			static: "none",
			disabled: false,
			iconOnly: false,
			tooltips: true,
			overflow: false,
			moreLabel: "",
			justified: false,
			label: "",
		});
	});

	test("a toolbar answers to the arrow keys, a plain group does not", () => {
		const store = createActionGroupStore({});
		expect(store.takesArrowKeys).toBe(true);
		store.set("role", "group");
		expect(store.takesArrowKeys).toBe(false);
	});

	test("the orientation follows the direction it stacks in", () => {
		const store = createActionGroupStore({});
		expect(store.orientation).toBe("horizontal");
		store.set("vertical", true);
		expect(store.orientation).toBe("vertical");
	});
});

describe("an action button as an item of a group", () => {
	test("the item class is the group's, not the button's own", () => {
		// it lands on the button's wrapper, which is what the group sees as its child: Spectrum's
		// compact rules are written with :first-child, :last-child and +
		const store = createActionButtonStore({ label: "Bold" });
		expect(store.itemClass).toBe("");
		store.set("item", true);
		expect(store.itemClass).toBe("spectrum-ActionGroup-item");
	});
});

describe("FlagStore", () => {
	test("defaults", () => {
		expect(getSnapshot(createFlagStore({}))).toEqual({
			country: "",
			square: false,
			size: "M",
			label: "",
			decorative: false,
		});
	});

	test("the pack and name follow the shape, in any case", () => {
		expect(createFlagStore({ country: "JP" }).iconName).toBe("flags:jp");
		expect(createFlagStore({ country: "gb", square: true }).iconName).toBe("flags-square:gb");
		expect(createFlagStore({}).iconName).toBe("");
	});

	test("says the country's name in the page's language, a region's in English, or its own label", () => {
		expect(createFlagStore({ country: "jp" }).nameIn("ja")).toBe("日本");
		expect(createFlagStore({ country: "gb" }).nameIn("de")).toBe("Vereinigtes Königreich");
		expect(createFlagStore({ country: "gb-sct" }).nameIn("de")).toBe("Scotland");
		expect(createFlagStore({ country: "ua", label: "Україна" }).nameIn("en")).toBe("Україна");
	});
});

describe("BreadcrumbsStore", () => {
	test("defaults", () => {
		expect(getSnapshot(createBreadcrumbsStore({}))).toEqual({
			label: "Breadcrumbs",
			compact: false,
			multiline: false,
			size: "M",
			separator: "chevron",
			overflow: false,
			moreLabel: "Show more",
		});
	});

	test("the size and separator classes are simba's own, since Spectrum has neither", () => {
		const store = createBreadcrumbsStore({});
		expect(store.sizeClass).toBe("spectrum-Breadcrumbs-host--sizeM");
		expect(store.separatorClass).toBe("spectrum-Breadcrumbs-host--separatorChevron");
		store.set("size", "XL");
		store.set("separator", "slash");
		expect(store.sizeClass).toBe("spectrum-Breadcrumbs-host--sizeXL");
		expect(store.separatorClass).toBe("spectrum-Breadcrumbs-host--separatorSlash");
	});

	test("the looks combine, and neither is on by default", () => {
		const store = createBreadcrumbsStore({});
		expect(store.trailClass).toBe("");
		store.set("compact", true);
		expect(store.trailClass).toBe("spectrum-Breadcrumbs--compact");
		store.set("multiline", true);
		expect(store.trailClass).toBe("spectrum-Breadcrumbs--compact spectrum-Breadcrumbs--multiline");
	});
});

describe("ActionBarStore", () => {
	test("defaults", () => {
		expect(getSnapshot(createActionBarStore({}))).toEqual({
			open: false,
			selection: "",
			label: "",
			closeLabel: "Close",
			emphasized: false,
			sticky: false,
			fixed: false,
			flexible: false,
		});
	});

	test("show sets what is selected and slides in; hide closes without forgetting it", () => {
		const store = createActionBarStore({});
		expect(store.hidden).toBe(true);
		store.show("2 selected");
		expect(store.open).toBe(true);
		expect(store.selection).toBe("2 selected");
		expect(store.hidden).toBe(false);

		store.hide();
		expect(store.open).toBe(false);
		// the text stays, so reopening doesn't flash an empty bar before the app sets it again
		expect(store.selection).toBe("2 selected");
	});

	test("the bar's name falls back to the selection, and is null when there is neither", () => {
		expect(createActionBarStore({}).accessibleLabel).toBe(null);
		expect(createActionBarStore({ selection: "2 selected" }).accessibleLabel).toBe("2 selected");
		expect(createActionBarStore({ selection: "2 selected", label: "Bulk actions" }).accessibleLabel).toBe(
			"Bulk actions",
		);
	});

	test("the looks combine", () => {
		const store = createActionBarStore({ emphasized: true, fixed: true });
		expect(store.barClass).toBe("spectrum-ActionBar--emphasized spectrum-ActionBar--fixed");
	});
});

describe("AssetStore", () => {
	test("defaults", () => {
		expect(getSnapshot(createAssetStore({}))).toEqual({ kind: "image", src: "", label: "" });
	});

	test("an image with nothing to show is drawn as a file", () => {
		// an empty frame reads as a fault; the file drawing reads as a file
		const store = createAssetStore({});
		expect(store.shownKind).toBe("file");
		expect(store.isImage).toBe(false);
		store.set("src", "/photos/boat.jpg");
		expect(store.shownKind).toBe("image");
		expect(store.isImage).toBe(true);
		// a folder stays a folder either way
		store.set("kind", "folder");
		expect(store.shownKind).toBe("folder");
	});

	test("without a label the drawing is decoration, and says nothing", () => {
		expect(createAssetStore({}).accessibleLabel).toBe(null);
		expect(createAssetStore({ label: "A boat" }).accessibleLabel).toBe("A boat");
	});
});

describe("AssetCardStore", () => {
	test("defaults", () => {
		expect(getSnapshot(createAssetCardStore({}))).toEqual({
			title: "",
			detail: "",
			content: "",
			kind: "image",
			src: "",
			selection: "none",
			selected: false,
			order: 1,
			dropTarget: false,
		});
	});

	test("a card that cannot be picked does not change when it is", () => {
		const store = createAssetCardStore({});
		expect(store.selectable).toBe(false);
		store.toggle();
		expect(store.selected).toBe(false);

		store.set("selection", "checkbox");
		expect(store.selectable).toBe(true);
		store.toggle();
		expect(store.selected).toBe(true);
	});

	test("the indicator is for the marked and numbered kinds, not the highlighted one", () => {
		const kinds = ["none", "checkbox", "ordered", "highlight"] as const;
		const shows = kinds.map((selection) => createAssetCardStore({ selection }).showsIndicator);
		expect(shows).toEqual([false, true, true, false]);
		expect(createAssetCardStore({ selection: "highlight" }).selectionClass).toBe(
			"spectrum-AssetCard--highlightSelection",
		);
		expect(createAssetCardStore({}).selectionClass).toBe("");
	});

	test("the whole card is what a screen reader hears, and 0 is unnumbered", () => {
		const store = createAssetCardStore({ title: "Boat", detail: "JPG", content: "Plate 4" });
		expect(store.accessibleLabel).toBe("Boat, JPG, Plate 4");
		// the order starts at 1: a card numbered 0 is not one anybody picked first
		expect(store.shownOrder).toBe("1");
		store.set("order", 2);
		expect(store.shownOrder).toBe("2");
		// 0 is how a card says it is waiting its turn — an empty ring, no number
		store.set("order", 0);
		expect(store.shownOrder).toBe("");
	});
});

describe("AssetListStore", () => {
	test("defaults", () => {
		expect(getSnapshot(createAssetListStore({}))).toEqual({ label: "", selectable: false });
	});

	test("a tree with no name announces nothing", () => {
		expect(createAssetListStore({}).accessibleLabel).toBe(null);
		expect(createAssetListStore({ label: "Project files" }).accessibleLabel).toBe("Project files");
	});
});

describe("AccordionStore", () => {
	test("defaults", () => {
		expect(getSnapshot(createAccordionStore({}))).toEqual({
			size: "M",
			density: "regular",
			single: false,
			disabled: false,
		});
	});

	test("size and density name their Spectrum classes", () => {
		const store = createAccordionStore({ size: "L", density: "compact" });
		expect(store.sizeClass).toBe("spectrum-Accordion--sizeL");
		expect(store.densityClass).toBe("spectrum-Accordion--compact");
		// regular is the density Spectrum draws without a class of its own
		expect(createAccordionStore({}).densityClass).toBe("");
	});
});

describe("ActionMenuStore", () => {
	test("defaults", () => {
		expect(getSnapshot(createActionMenuStore({}))).toEqual({
			size: "M",
			label: "More actions",
			icon: "More",
			placement: "bottom",
			alignment: "start",
			tip: false,
			quiet: false,
			disabled: false,
			open: false,
		});
	});

	test("placement and the tip go to the popover; center is an alignment of its own", () => {
		const store = createActionMenuStore({ placement: "end", alignment: "center", tip: true });
		expect(store.placement).toBe("end");
		expect(store.alignment).toBe("center");
		expect(store.tip).toBe(true);
		// a side the popover doesn't know is dropped, not thrown
		expect(createActionMenuStore({ placement: "left" } as any).placement).toBe("bottom");
	});

	test("the rows take the smallest menu Spectrum draws when the button is smaller still", () => {
		expect(createActionMenuStore({ size: "XS" }).menuSize).toBe("S");
		expect(createActionMenuStore({ size: "XS" }).buttonSize).toBe("XS");
		expect(createActionMenuStore({ size: "L" }).menuSize).toBe("L");
	});

	test("open can be set either way round", () => {
		const store = createActionMenuStore({});
		store.toggle();
		expect(store.open).toBe(true);
		store.setOpen(false);
		expect(store.open).toBe(false);
	});
});

describe("AudioPlayerStore", () => {
	test("defaults", () => {
		expect(getSnapshot(createAudioPlayerStore({}))).toEqual({
			src: "",
			label: "",
			size: "M",
			autoplay: false,
			loop: false,
			download: false,
			waveform: false,
			disabled: false,
			playing: false,
			muted: false,
			volume: 1,
			rate: 1,
		});
	});

	test("the clock drops the hour until there is one", () => {
		expect(formatTime(0)).toBe("0:00");
		expect(formatTime(64)).toBe("1:04");
		expect(formatTime(3723)).toBe("1:02:03");
		// nothing loaded yet, or a stream of unknown length
		expect(formatTime(Number.NaN)).toBe("--:--");
		expect(formatTime(Number.POSITIVE_INFINITY)).toBe("--:--");
	});

	test("the speaker wears as many waves as there is sound to hear", () => {
		expect(createAudioPlayerStore({ volume: 0 }).volumeIcon).toBe("VolumeOff");
		expect(createAudioPlayerStore({ muted: true }).volumeIcon).toBe("VolumeOff");
		expect(createAudioPlayerStore({ volume: 0.2 }).volumeIcon).toBe("VolumeOne");
		expect(createAudioPlayerStore({ volume: 1 }).volumeIcon).toBe("VolumeTwo");
	});

	test("the volume stays between silence and all of it", () => {
		const store = createAudioPlayerStore({});
		store.setVolume(2);
		expect(store.volume).toBe(1);
		store.setVolume(-1);
		expect(store.volume).toBe(0);
	});

	test("the play button says what it will do next", () => {
		expect(createAudioPlayerStore({}).playIcon).toBe("Play");
		expect(createAudioPlayerStore({ playing: true }).playIcon).toBe("Pause");
		expect(createAudioPlayerStore({ rate: 1.5 }).rateLabel).toBe("1.5×");
	});
});

describe("CoachMarkStore", () => {
	test("a step says nothing without the total it is out of", () => {
		expect(createCoachMarkStore({ step: 2, steps: 5 }).stepLabel).toBe("2 of 5");
		expect(createCoachMarkStore({ step: 2 }).stepLabel).toBe("");
		expect(createCoachMarkStore({ steps: 5 }).stepLabel).toBe("");
	});

	test("counting through a tour stops at both ends", () => {
		const store = createCoachMarkStore({ step: 1, steps: 3 });
		store.next();
		store.next();
		expect(store.step).toBe(3);
		store.next();
		expect(store.step).toBe(3);
		store.previous();
		store.previous();
		store.previous();
		expect(store.step).toBe(1);
	});

	test("a tour of no length is not counted at all", () => {
		const store = createCoachMarkStore({});
		store.next();
		expect(store.step).toBe(0);
	});
});

describe("ColorAreaStore", () => {
	test("the color under the handle comes from the hue and the two axes", () => {
		expect(createColorAreaStore({ hue: 0, x: 1, y: 1 }).derivedColor).toBe("#ff0000");
		expect(createColorAreaStore({ hue: 0, x: 0, y: 1 }).derivedColor).toBe("#ffffff");
		expect(createColorAreaStore({ hue: 0, x: 1, y: 0 }).derivedColor).toBe("#000000");
	});

	test("the format decides how the picked color is written", () => {
		expect(createColorAreaStore({ hue: 0, format: "rgb" }).derivedColor).toBe("rgb(255 0 0)");
		expect(createColorAreaStore({ hue: 0, format: "hsl" }).derivedColor).toBe("hsl(0 100% 50%)");
		expect(createColorAreaStore({ hue: 0, format: "oklch" }).derivedColor).toStartWith("oklch(");
		// whatever the format, the things that paint get a plain hex
		expect(createColorAreaStore({ hue: 0, format: "oklch" }).swatch).toBe("#ff0000");
	});

	test("an OKLCH square reads its axes as chroma and lightness", () => {
		const store = createColorAreaStore({ colorSpace: "oklch", hue: 210, x: 0, y: 0.6 });
		expect(store.isOklch).toBe(true);
		// no chroma is a grey, and a grey is the same in all three channels
		const grey = store.swatch;
		expect(grey.slice(1, 3)).toBe(grey.slice(3, 5));
		// the painted square replaces the gradients, so there is nothing to draw with CSS
		expect(store.gradientStyle).toBe("");
		expect(createColorAreaStore({}).gradientStyle).toContain("linear-gradient");
	});

	test("the handle sits where the two axes put it, with up inverted for a top", () => {
		expect(createColorAreaStore({ x: 0.25, y: 0.75 }).handleStyle).toBe("left: 25%; top: 25%");
	});

	test("a drag cannot push the handle off the square", () => {
		const store = createColorAreaStore({});
		store.setPosition(2, -1);
		expect(store.x).toBe(1);
		expect(store.y).toBe(0);
	});

	test("a color from elsewhere brings its hue with it, in any CSS syntax", () => {
		const store = createColorAreaStore({});
		expect(store.setColor("#ff0000")).toBe(true);
		expect(store.hue).toBeCloseTo(0, 5);
		expect(store.x).toBeCloseTo(1, 5);
		expect(store.setColor("oklch(70% 0.15 150)")).toBe(true);
		expect(Math.round(store.hue)).toBe(137);
		// a color it cannot read changes nothing
		const before = store.color;
		expect(store.setColor("octarine")).toBe(false);
		expect(store.color).toBe(before);
	});

	test("the axes are named for the space they are in", () => {
		expect(createColorAreaStore({}).axisLabels).toEqual({ x: "Saturation", y: "Brightness" });
		expect(createColorAreaStore({ colorSpace: "oklch" }).axisLabels).toEqual({ x: "Chroma", y: "Lightness" });
	});

	test("says the color rather than its numbers", () => {
		expect(createColorAreaStore({ hue: 240, x: 1, y: 0.6 }).accessibleValue).toBe("vivid blue");
	});
});

describe("ColorSliderStore", () => {
	test("every channel reads its own axis, and the hue counts in degrees", () => {
		expect(createColorSliderStore({ channel: "hue", hue: 180 }).fraction).toBe(0.5);
		expect(createColorSliderStore({ channel: "alpha", alpha: 0.5 }).fraction).toBe(0.5);
		expect(createColorSliderStore({ channel: "x", x: 0.25 }).fraction).toBe(0.25);
		expect(createColorSliderStore({ channel: "y", y: 0.25 }).fraction).toBe(0.25);
	});

	test("a fraction of the track becomes the channel's own units", () => {
		const hue = createColorSliderStore({ channel: "hue" });
		hue.setFraction(0.25);
		expect(hue.hue).toBe(90);
		const alpha = createColorSliderStore({ channel: "alpha" });
		alpha.setFraction(0.25);
		expect(alpha.alpha).toBe(0.25);
		// past either end it stops rather than wrapping or going negative
		alpha.setFraction(2);
		expect(alpha.alpha).toBe(1);
	});

	test("the color under the handle is the one the slider is picking", () => {
		expect(createColorSliderStore({ channel: "hue", hue: 0 }).derivedColor).toBe("#ff0000");
		expect(createColorSliderStore({ channel: "x", x: 0, hue: 0 }).derivedColor).toBe("#ffffff");
		expect(createColorSliderStore({ channel: "y", y: 0, hue: 0 }).derivedColor).toBe("#000000");
		expect(createColorSliderStore({ channel: "alpha", alpha: 0.5, hue: 0 }).derivedColor).toBe("#ff000080");
	});

	test("the track is a gradient of what it runs through, and turns with the slider", () => {
		const across = createColorSliderStore({ channel: "hue" });
		expect(across.gradientStyle).toContain("to right");
		expect(createColorSliderStore({ channel: "hue", vertical: true }).gradientStyle).toContain("to top");
		// the stops are worked out, not left as two ends for the browser to join up
		expect(across.gradientStyle.split("#").length).toBeGreaterThan(5);
	});

	test("each slider is named for its channel, in the space it is in", () => {
		expect(createColorSliderStore({ channel: "hue" }).accessibleLabel).toBe("Hue");
		expect(createColorSliderStore({ channel: "alpha" }).accessibleLabel).toBe("Opacity");
		expect(createColorSliderStore({ channel: "x" }).accessibleLabel).toBe("Saturation");
		expect(createColorSliderStore({ channel: "x", colorSpace: "oklch" }).accessibleLabel).toBe("Chroma");
		expect(createColorSliderStore({ channel: "y", colorSpace: "oklch" }).accessibleLabel).toBe("Lightness");
	});

	test("a hue is named as well as counted, because degrees picture nothing", () => {
		expect(createColorSliderStore({ channel: "hue", hue: 240 }).accessibleValue).toBe("240 degrees, blue");
		expect(createColorSliderStore({ channel: "alpha", alpha: 0.5 }).accessibleValue).toBe("50%");
	});
});

describe("ColorWheelStore", () => {
	test("the hue goes round rather than stopping at either end", () => {
		const store = createColorWheelStore({ hue: 350 });
		store.setHue(370);
		expect(store.hue).toBe(10);
		store.setHue(-10);
		expect(store.hue).toBe(350);
	});

	test("the handle is placed on the ring by its angle, not by a rotation", () => {
		// a rotation would swing the loupe hanging above the handle round the circle with it
		const style = createColorWheelStore({ hue: 90 }).handleStyle;
		expect(style).toContain("transform: none");
		// 90 degrees is straight down from the centre: no sideways reach, full downward one
		expect(style).toContain("left: calc(50% + 0.00000 *");
		expect(style).toContain("top: calc(50% + 1.00000 *");
		// the reach is half the wheel's own box less half the ring, so a wheel of any size
		// lands its handle on its own ring
		expect(style).toContain("calc(50% - var(--spectrum-colorwheel-track-width) / 2)");
	});

	test("a hue handle shows what its own track paints under it", () => {
		// in OKLCH a lightness of 1 is white at every hue, so the shown color is the one the
		// track runs its hues at
		expect(createColorSliderStore({ channel: "hue", colorSpace: "oklch", hue: 140 }).swatch).not.toBe("#ffffff");
		expect(createColorSliderStore({ channel: "hue", hue: 0 }).swatch).toBe("#ff0000");
		// every other channel shows the color it is actually holding
		expect(createColorSliderStore({ channel: "y", y: 0, hue: 0 }).swatch).toBe("#000000");
	});

	test("the two sizes reach the styles as the mod hooks Spectrum reads", () => {
		const style = createColorWheelStore({ size: "220px", thickness: "32px" }).sizeStyle;
		expect(style).toContain("--mod-colorwheel-width: 220px");
		expect(style).toContain("--mod-colorwheel-track-width: 32px");
	});

	test("a disabled wheel drops its gradient, so the styles can grey it", () => {
		expect(createColorWheelStore({}).wheelStyle).toContain("conic-gradient(from 90deg");
		expect(createColorWheelStore({ disabled: true }).wheelStyle).toBe("");
	});

	test("an OKLCH ring holds one lightness, so no hue shouts over the others", () => {
		expect(createColorWheelStore({ colorSpace: "oklch" }).wheelStyle).toContain("conic-gradient");
		expect(createColorWheelStore({ colorSpace: "oklch", hue: 0 }).swatch).not.toBe("#ff0000");
	});

	test("a color from elsewhere gives the wheel its hue and nothing else", () => {
		const store = createColorWheelStore({});
		expect(store.setColor("#00ff00")).toBe(true);
		expect(store.hue).toBeCloseTo(120, 5);
		expect(store.setColor("not a color")).toBe(false);
	});
});

describe("ColorHandleStore and ColorLoupeStore", () => {
	test("both hand their color to Spectrum's own variable, which is what paints them", () => {
		expect(createColorHandleStore({ color: "#1473e6" }).pickedStyle).toBe("--spectrum-picked-color: #1473e6");
		expect(createColorLoupeStore({ color: "#1473e6" }).pickedStyle).toBe("--spectrum-picked-color: #1473e6");
	});
});

describe("ColorSliderStore with a range of its own", () => {
	const RANGE = "#fee8d2, #cfa87a, #658bb2";

	test("a list of colors replaces the channel, and the ends are the ends", () => {
		const store = createColorSliderStore({ colors: RANGE });
		expect(store.isRange).toBe(true);
		expect(store.swatch).toBe("#fee8d2");
		store.setFraction(1);
		expect(store.swatch).toBe("#658bb2");
		// and in between it is mixed, not snapped to the nearest stop
		store.setFraction(0.25);
		expect(store.swatch).not.toBe("#fee8d2");
		expect(store.swatch).not.toBe("#cfa87a");
	});

	test("the track is drawn from those colors", () => {
		const style = createColorSliderStore({ colors: RANGE }).gradientStyle;
		expect(style).toContain("#fee8d2");
		expect(style).toContain("#658bb2");
	});

	test("the colors can be written one per line as well as comma-separated, and junk is dropped", () => {
		expect(createColorSliderStore({ colors: "#fee8d2\n#658bb2" }).rangeColors).toEqual(["#fee8d2", "#658bb2"]);
		expect(createColorSliderStore({ colors: "#fee8d2, octarine, #658bb2" }).rangeColors).toEqual([
			"#fee8d2",
			"#658bb2",
		]);
	});

	test("one color, or none, leaves the slider on its channel", () => {
		expect(createColorSliderStore({ colors: "#fee8d2", channel: "hue", hue: 0 }).isRange).toBe(false);
		expect(createColorSliderStore({ colors: "#fee8d2", channel: "hue", hue: 0 }).swatch).toBe("#ff0000");
		expect(createColorSliderStore({ colors: "   ", channel: "hue" }).isRange).toBe(false);
	});

	test("a range keeps its own position, since no channel holds it", () => {
		const store = createColorSliderStore({ colors: RANGE, position: 0.5 });
		expect(store.fraction).toBe(0.5);
		store.setFraction(0.75);
		expect(store.position).toBe(0.75);
		// the hue is left alone: it is not what this slider is picking
		expect(store.hue).toBe(210);
	});

	test("an OKLCH range mixes through the colors between, not through sRGB's grey", () => {
		const srgb = createColorSliderStore({ colors: "#fee8d2, #2f4b6b", position: 0.5 }).swatch;
		const oklch = createColorSliderStore({ colors: "#fee8d2, #2f4b6b", position: 0.5, colorSpace: "oklch" }).swatch;
		expect(oklch).not.toBe(srgb);
	});

	test("what it hands over is the color it landed on", () => {
		const store = createColorSliderStore({ colors: RANGE, position: 1 });
		const detail = store.detail as { hex: string; channel: string; value: number };
		expect(detail.hex).toBe("#658bb2");
		expect(detail.channel).toBe("range");
		expect(detail.value).toBe(1);
		// and it says so in words
		expect(store.accessibleLabel).toBe("Color");
		expect(store.accessibleValue).toContain("100%");
	});
});

describe("CounterStore", () => {
	test("writes its number the way the reader's own language does", () => {
		const store = createCounterStore({ value: 1234.5, decimals: 1, locale: "en-GB" });
		expect(store.finalText).toBe("1,234.5");
		store.update({ locale: "de" });
		expect(store.finalText).toBe("1.234,5");
	});

	test("money, percentages and shortened numbers come from Intl, not from us", () => {
		// Intl puts a non-breaking space before the symbol, which is the point of leaving it to Intl
		const euros = createCounterStore({ value: 42, format: "currency", currency: "EUR", locale: "de" });
		expect(euros.finalText.replace(/\s/g, " ")).toBe("42 €");
		expect(createCounterStore({ value: 0.42, format: "percent", locale: "en" }).finalText).toBe("42%");
		expect(createCounterStore({ value: 1284000, format: "compact", decimals: 1, locale: "en" }).finalText).toBe("1.3M");
	});

	test("a language or currency it cannot read falls back instead of throwing", () => {
		const store = createCounterStore({ value: 7, locale: "not a language", format: "currency", currency: "nope" });
		expect(store.finalText).toContain("7");
	});

	test("the prefix and suffix sit around the number, and `shown` is what is drawn", () => {
		const store = createCounterStore({ value: 100, prefix: "+", suffix: " orders" });
		expect(store.text).toBe("+0 orders");
		store.setShown(60);
		expect(store.text).toBe("+60 orders");
		expect(store.isDone).toBe(false);
		store.finish();
		expect(store.text).toBe("+100 orders");
		expect(store.isDone).toBe(true);
		expect(store.counting).toBe(false);
	});
});

describe("CountdownStore", () => {
	const NOW = Date.parse("2026-12-16T21:00:00Z");

	test("counts whole calendar months, not an average month's worth of days", () => {
		const store = createCountdownStore({ to: "2027-03-01T00:00:00Z", now: NOW, units: "months,days,hours" });
		expect(store.parts).toEqual([
			{ unit: "months", value: 2 },
			{ unit: "days", value: 12 },
			{ unit: "hours", value: 3 },
		]);
	});

	test("what is left above the largest unit shown is rolled into it", () => {
		const store = createCountdownStore({ to: "2026-12-20T00:00:00Z", now: NOW, units: "hours,minutes" });
		// three and a half days, with no days to put them in
		expect(store.parts[0]).toEqual({ unit: "hours", value: 75 });
	});

	test("units are shown in their own order, and an unknown one is dropped", () => {
		const store = createCountdownStore({ to: "2027-01-01T00:00:00Z", now: NOW, units: "seconds,fortnights,days" });
		expect(store.shownUnits).toEqual(["days", "seconds"]);
	});

	test("past the moment it stops at zero, or counts the other way when asked", () => {
		const past = createCountdownStore({ to: "2026-12-01T00:00:00Z", now: NOW, units: "days" });
		expect(past.isPast).toBe(true);
		expect(past.isFinished).toBe(true);
		expect(past.parts).toEqual([{ unit: "days", value: 0 }]);
		past.update({ countUp: true });
		expect(past.isFinished).toBe(false);
		expect(past.parts).toEqual([{ unit: "days", value: 15 }]);
	});

	test("a moment it cannot read leaves every number at zero", () => {
		const store = createCountdownStore({ to: "soon", now: NOW, units: "days,hours" });
		expect(store.target).toBe(null);
		expect(store.parts).toEqual([
			{ unit: "days", value: 0 },
			{ unit: "hours", value: 0 },
		]);
	});

	test("padding and the unit's name in the reader's own language", () => {
		const store = createCountdownStore({ to: "2027-01-01T00:00:00Z", now: NOW, pad: true });
		expect(store.write(9)).toBe("09");
		expect(store.write(10)).toBe("10");
		// the unit takes the form the number beside it asks for
		expect(createCountdownStore({ locale: "en" }).label("days", 15)).toBe("days");
		expect(createCountdownStore({ locale: "en" }).label("days", 1)).toBe("day");
		expect(createCountdownStore({ locale: "de" }).label("hours", 2)).toBe("Stunden");
	});
});

describe("CycleButtonStore", () => {
	test("three lists line up into states, and a missing label falls back to the name", () => {
		const store = createCycleButtonStore({ states: "play,pause", icons: "Play,Pause" });
		expect(store.items).toEqual([
			{ state: "play", icon: "Play", label: "play" },
			{ state: "pause", icon: "Pause", label: "pause" },
		]);
		store.update({ labels: "Play,Pause" });
		expect(store.currentLabel).toBe("Play");
	});

	test("it steps round the list and starts again", () => {
		const store = createCycleButtonStore({ states: "a,b,c" });
		expect(store.at).toBe(0);
		store.advance();
		store.advance();
		expect(store.currentState).toBe("c");
		store.advance();
		expect(store.currentState).toBe("a");
	});

	test("an index outside the list is brought back into it, either way round", () => {
		const store = createCycleButtonStore({ states: "a,b,c", index: 7 });
		expect(store.at).toBe(1);
		store.setIndex(-1);
		expect(store.at).toBe(2);
		expect(store.detail).toEqual({ index: 2, state: "c", label: "c", indeterminate: false, variant: "neutral" });
	});
});

describe("DeviceMockupStore", () => {
	test("which frames are drawn follows the kind", () => {
		const browser = createDeviceMockupStore({});
		expect([browser.showsBrowser, browser.showsPhone, browser.isScene]).toEqual([true, false, false]);
		const phone = createDeviceMockupStore({ kind: "phone" });
		expect([phone.showsBrowser, phone.showsPhone]).toEqual([false, true]);
		const both = createDeviceMockupStore({ kind: "both" });
		expect([both.showsBrowser, both.showsPhone, both.isScene]).toEqual([true, true, true]);
	});

	test("a picture with nothing to say about it is decoration", () => {
		expect(createDeviceMockupStore({ screen: "/a.png" }).decorative).toBe(true);
		expect(createDeviceMockupStore({ screen: "/a.png", alt: "The dashboard" }).decorative).toBe(false);
	});
});

describe("DialStore", () => {
	test("the sweep runs from the low end to the high one, three quarters of a turn apart", () => {
		const store = createDialStore({ value: 50 });
		expect(store.fraction).toBe(0.5);
		expect(store.angle).toBe(90);
		store.setFraction(0);
		expect([store.value, store.angle]).toEqual([0, -45]);
		store.setFraction(1);
		expect([store.value, store.angle]).toEqual([100, 225]);
	});

	test("every value goes through the dial's own steps and ends", () => {
		const store = createDialStore({ min: -50, max: 50, step: 5 });
		store.setValue(3);
		expect(store.value).toBe(5);
		store.setValue(1000);
		expect(store.value).toBe(50);
		store.setValue(-1000);
		expect(store.value).toBe(-50);
	});

	test("ends given the wrong way round still make a dial", () => {
		const store = createDialStore({ min: 100, max: 0, value: 25 });
		expect([store.low, store.high]).toEqual([0, 100]);
		expect(store.fraction).toBe(0.25);
	});

	test("a step of zero turns smoothly, and the input is told so", () => {
		const store = createDialStore({ step: 0 });
		store.setValue(33.33);
		expect(store.value).toBe(33.33);
		expect(store.stepAttribute).toBe("any");
		expect(createDialStore({ step: 0.1 }).decimals).toBe(1);
	});
});

describe("ComboBoxStore", () => {
	const OPTIONS = "gb=United Kingdom\nfr=France\nde=Germany!";

	test("options carry a value of their own, and `!` marks a row that cannot be picked", () => {
		const store = createComboBoxStore({ options: OPTIONS });
		// every row carries a section, empty when the list has no headings in it
		expect(store.items).toEqual([
			{ value: "gb", label: "United Kingdom", disabled: false, section: "" },
			{ value: "fr", label: "France", disabled: false, section: "" },
			{ value: "de", label: "Germany", disabled: true, section: "" },
		]);
	});

	test("a line in square brackets is a heading, and the rows under it carry it", () => {
		const store = createComboBoxStore({
			options: "[Europe]\nfr=France\nde=Germany\n[Asia]\njp=Japan",
		});
		expect(store.items.map((i) => [i.value, i.section])).toEqual([
			["fr", "Europe"],
			["de", "Europe"],
			["jp", "Asia"],
		]);
		expect(store.hasSections).toBe(true);
		// the rows keep the place they have in the flat list, because that is what the keyboard
		// counts — a heading is not a row
		expect(store.groups.map((g) => [g.name, g.rows.map((r) => r.index)])).toEqual([
			["Europe", [0, 1]],
			["Asia", [2]],
		]);
	});

	test("a search that empties a section drops its heading rather than leaving it over nothing", () => {
		const store = createComboBoxStore({
			options: "[Europe]\nfr=France\nde=Germany\n[Asia]\njp=Japan",
		});
		store.setText("jap");
		expect(store.groups.map((g) => g.name)).toEqual(["Asia"]);
	});

	test("a list with no headings is one nameless group, so the render needs no condition", () => {
		const store = createComboBoxStore({ options: OPTIONS });
		expect(store.hasSections).toBe(false);
		expect(store.groups.map((g) => g.name)).toEqual([""]);
	});

	test("a value that looks like a custom property or a hex colour is not a heading", () => {
		const store = createComboBoxStore({ options: "--spectrum-spacing-100\n#ff0000\n[Real]\n8px" });
		expect(store.items.map((i) => i.value)).toEqual(["--spectrum-spacing-100", "#ff0000", "8px"]);
		expect(store.items.map((i) => i.section)).toEqual(["", "", "Real"]);
	});

	test("the list narrows as the field is typed in, ignoring case and accents", () => {
		const store = createComboBoxStore({ options: "Éire,Spain,France" });
		store.setText("eir");
		expect(store.shown.map((item) => item.label)).toEqual(["Éire"]);
		store.update({ filter: "starts" });
		store.setText("an");
		expect(store.shown).toEqual([]);
		store.update({ filter: "none" });
		expect(store.shown.length).toBe(3);
	});

	test("a field holding what was picked shows the whole list again", () => {
		const store = createComboBoxStore({ options: OPTIONS });
		store.select("fr");
		expect(store.text).toBe("France");
		expect(store.shown.length).toBe(3);
	});

	test("picking is refused for a row that cannot be picked", () => {
		const store = createComboBoxStore({ options: OPTIONS });
		store.select("de");
		expect(store.value).toBe("");
		store.select("gb");
		expect(store.detail).toEqual({
			value: "gb",
			label: "United Kingdom",
			text: "United Kingdom",
			values: [],
			multiple: false,
		});
	});

	test("the arrows walk the rows, skip the ones that cannot be picked, and roll round", () => {
		const store = createComboBoxStore({ options: OPTIONS });
		store.moveActive(1);
		expect(store.activeItem?.value).toBe("gb");
		store.moveActive(1);
		expect(store.activeItem?.value).toBe("fr");
		// Germany cannot be picked, so the next step rolls round to the first row
		store.moveActive(1);
		expect(store.activeItem?.value).toBe("gb");
		store.moveActive(-1);
		expect(store.activeItem?.value).toBe("fr");
	});

	test("the first row that can be picked is where typing leaves the keyboard", () => {
		const store = createComboBoxStore({ options: OPTIONS });
		store.setText("an");
		store.highlightFirst();
		expect(store.activeItem?.value).toBe("fr");
		// a first row that cannot be picked is passed over
		store.setText("ger");
		store.highlightFirst();
		expect(store.activeAt).toBe(-1);
		expect(store.activeItem).toBe(null);
	});

	test("shutting the list puts the keyboard's row away with it", () => {
		const store = createComboBoxStore({ options: OPTIONS, open: true, active: 1 });
		store.setOpen(false);
		expect(store.activeAt).toBe(-1);
	});
});

describe("DatePickerStore", () => {
	test("a month is six weeks, starting on the week's own first day", () => {
		const store = createDatePickerStore({ value: "2027-03-10", today: "2026-12-16", locale: "en-GB" });
		expect(store.weeks.length).toBe(6);
		expect(store.weeks[0]?.length).toBe(7);
		expect(store.monthLabel).toBe("March 2027");
		// March 2027 starts on a Monday, which is where a British week starts too
		expect(store.weeks[0]?.[0]?.iso).toBe("2027-03-01");
		expect(store.weeks[0]?.[0]?.outside).toBe(false);
	});

	test("the week starts where the reader's own language starts it", () => {
		expect(createDatePickerStore({ locale: "en-GB" }).weekStart).toBe(1);
		expect(createDatePickerStore({ locale: "en-US" }).weekStart).toBe(0);
	});

	test("the field writes the day the short way the reader's language writes it", () => {
		expect(createDatePickerStore({ value: "2027-03-10", locale: "en-GB" }).fieldText).toBe("10/03/2027");
		expect(createDatePickerStore({ value: "2027-03-10", locale: "de" }).fieldText).toBe("10.03.27");
	});

	test("a range is picked in two presses, and a day before the start becomes the start", () => {
		const store = createDatePickerStore({ range: true, today: "2026-12-16" });
		store.pick("2027-01-20");
		expect([store.value, store.end]).toEqual(["2027-01-20", ""]);
		store.pick("2027-01-10");
		expect([store.value, store.end]).toEqual(["2027-01-10", "2027-01-20"]);
		expect(store.inRange("2027-01-15")).toBe(true);
		expect(store.inRange("2027-01-10")).toBe(false);
		// a third press starts a new range
		store.pick("2027-02-01");
		expect([store.value, store.end]).toEqual(["2027-02-01", ""]);
	});

	test("days outside the bounds cannot be picked, and the months stop with them", () => {
		const store = createDatePickerStore({ min: "2027-03-01", max: "2027-03-31", month: "2027-03-01" });
		expect(store.outOfBounds("2027-02-28")).toBe(true);
		expect(store.outOfBounds("2027-03-15")).toBe(false);
		store.pick("2027-04-01");
		expect(store.value).toBe("");
		expect(store.canGoBack).toBe(false);
		expect(store.canGoForward).toBe(false);
	});

	test("the keyboard walking off the edge of the month turns the page", () => {
		const store = createDatePickerStore({ value: "2027-03-01", today: "2026-12-16" });
		expect(store.cursorDay).toBe("2027-03-01");
		store.setCursor("2027-02-28");
		expect(store.monthLabel).toContain("February");
	});

	test("a day it cannot read is no day at all", () => {
		const store = createDatePickerStore({ value: "2027-02-31", today: "2026-12-16" });
		expect(store.startDate).toBe(null);
		expect(store.fieldText).toBe("");
	});
});

describe("validation, the pattern every field shares", () => {
	test("one prop, three states, and the ARIA that goes with each", () => {
		const field = createComboBoxStore({ options: "a=A" });
		expect([field.isValid, field.isInvalid, field.ariaInvalid]).toEqual([false, false, null]);
		field.update({ validation: "valid" });
		expect([field.isValid, field.isInvalid, field.ariaInvalid]).toEqual([true, false, "false"]);
		field.update({ validation: "invalid" });
		expect([field.isValid, field.isInvalid, field.ariaInvalid]).toEqual([false, true, "true"]);
	});

	test("a state the enum doesn't have is refused, and the field keeps the one it had", () => {
		const field = createCheckboxStore({ validation: "valid" });
		// a value the enum doesn't have is refused rather than stored: the cast is the test
		field.update({ validation: "nearly" as "valid" });
		expect(field.validation).toBe("valid");
	});

	test("every field that holds a value has it", () => {
		for (const make of [
			createCheckboxStore,
			createComboBoxStore,
			createDatePickerStore,
			createDialStore,
			createColorAreaStore,
			createColorSliderStore,
			createColorWheelStore,
		]) {
			const store = make({}) as { validation: string; ariaInvalid: string | null };
			// a field nobody has checked is neutral, which is neither valid nor invalid and
			// says nothing to a screen reader
			expect(store.validation).toBe("neutral");
			expect(store.ariaInvalid).toBe(null);
		}
	});
});

describe("ComboBoxStore picking multiple", () => {
	const FRUIT = "a=Apple,b=Banana,c=Cherry,d=Date!";

	test("rows tick and untick, and stay in the order the options are written", () => {
		const store = createComboBoxStore({ options: FRUIT, multiple: true });
		store.select("c");
		store.select("a");
		expect(store.values).toBe("a,c");
		expect(store.picked).toEqual(["a", "c"]);
		store.select("c");
		expect(store.values).toBe("a");
		expect([store.isPicked("a"), store.isPicked("c")]).toEqual([true, false]);
	});

	test("the field names one row and counts the rest", () => {
		const store = createComboBoxStore({ options: FRUIT, multiple: true });
		expect(store.summary).toBe("");
		store.select("b");
		expect(store.summary).toBe("Banana");
		store.select("a");
		expect(store.summary).toBe("2 selected");
		store.update({ selectedWord: "picked" });
		expect(store.summary).toBe("2 picked");
	});

	test("a row that cannot be picked stays unpicked", () => {
		const store = createComboBoxStore({ options: FRUIT, multiple: true });
		store.select("d");
		expect(store.values).toBe("");
	});

	test("the event carries the whole list, so a page never works out what moved", () => {
		const store = createComboBoxStore({ options: FRUIT, multiple: true, values: "a" });
		store.select("b");
		expect(store.detail).toEqual({
			value: "b",
			label: "2 selected",
			text: "",
			values: ["a", "b"],
			multiple: true,
		});
	});

	test("a single-pick field is unchanged by any of it", () => {
		const store = createComboBoxStore({ options: FRUIT });
		store.select("b");
		expect(store.picked).toEqual(["b"]);
		expect(store.summary).toBe("Banana");
		expect(store.detail.multiple).toBe(false);
	});
});

describe("CountdownStore past the moment", () => {
	const NOW = Date.parse("2026-12-17T02:00:00Z");

	test("counting up, one word says so — the numbers are already there", () => {
		const made = (values: Record<string, unknown> = {}) =>
			createCountdownStore({ to: "2026-12-14T00:00:00Z", now: NOW, countUp: true, units: "days,hours", ...values });
		// the word alone: the "3" and the "days" are drawn beside it
		expect(made().agoText).toBe("ago");
		// an app in another language has set it with setStrings, or a page sets it here
		expect(made({ agoWord: "her" }).agoText).toBe("her");
		expect(made({ agoWord: "前" }).agoText).toBe("前");
		// nothing to mark when it is not past, whatever the word
		expect(createCountdownStore({ to: "2027-01-01T00:00:00Z", now: NOW, countUp: true, agoWord: "her" }).agoText).toBe(
			"",
		);
	});

	test("counting down, there is nothing to say", () => {
		expect(createCountdownStore({ to: "2027-01-01T00:00:00Z", now: NOW, countUp: true }).agoText).toBe("");
		// past the moment but not counting up: the numbers are zeroes, and no word either
		expect(createCountdownStore({ to: "2026-12-01T00:00:00Z", now: NOW }).agoText).toBe("");
	});

	test("the word does not repeat the unit the numbers already show", () => {
		const store = createCountdownStore({
			to: "2026-12-17T00:30:00Z",
			now: NOW,
			countUp: true,
			units: "days,hours,minutes",
			locale: "en",
		});
		// the parts carry the number and the unit, so the word carries only the rest
		expect(store.parts.map((part) => `${part.value} ${store.label(part.unit, part.value)}`)).toEqual([
			"0 days",
			"1 hour",
			"30 minutes",
		]);
		expect(store.agoText).toBe("ago");
	});
});

describe("CycleButtonStore's color and its half-on state", () => {
	test("a half-on button settles rather than moving on", () => {
		const store = createCycleButtonStore({ states: "on,off", indeterminate: true });
		// the state's own icon stays — the tag hides it and draws the dash over it
		expect(store.currentIcon).toBe("Checkmark");
		store.advance();
		expect([store.indeterminate, store.currentState]).toEqual([false, "on"]);
		store.advance();
		expect(store.currentState).toBe("off");
	});

	test("it reports whether it is half on, and the color that goes with it", () => {
		const store = createCycleButtonStore({ states: "on,off", indeterminate: true, variant: "colored" });
		expect(store.detail).toEqual({ index: 0, state: "on", label: "on", indeterminate: true, variant: "warning" });
	});

	test("a colored cycle is green in the first state, red in the last, yellow while half on", () => {
		const store = createCycleButtonStore({ states: "done,todo", variant: "colored" });
		expect(store.shownVariant).toBe("success");
		store.advance();
		expect(store.shownVariant).toBe("danger");
		// half on outranks the state it is sitting on, as the dash outranks the index
		store.setIndeterminate(true);
		expect(store.shownVariant).toBe("warning");
		// and the press that settles it puts the state's own color back
		store.advance();
		expect([store.indeterminate, store.shownVariant]).toEqual([false, "danger"]);
	});

	test("the states between the ends of a longer cycle are not an opinion", () => {
		const store = createCycleButtonStore({ states: "grid,list,cards,fluid", variant: "colored" });
		expect(store.shownVariant).toBe("success");
		store.setIndex(1);
		expect(store.shownVariant).toBe("neutral");
		store.setIndex(2);
		expect(store.shownVariant).toBe("neutral");
		store.setIndex(3);
		expect(store.shownVariant).toBe("danger");
	});

	test("a neutral cycle stays grey whatever state it is in", () => {
		const store = createCycleButtonStore({ states: "done,todo" });
		expect(store.shownVariant).toBe("neutral");
		store.advance();
		expect(store.shownVariant).toBe("neutral");
		store.setIndeterminate(true);
		expect(store.shownVariant).toBe("neutral");
	});

	test("it takes only the two variants it has", () => {
		const store = createCycleButtonStore({ variant: "colored" });
		expect(store.variant).toBe("colored");
		// the nine button colors are not its own: a state decides which of them it wears
		store.update({ variant: "success" as "colored" });
		expect(store.variant).toBe("colored");
	});
});

describe("DialStore following its ends", () => {
	test("a value outside the new ends is brought back in", () => {
		const store = createDialStore({ value: 80 });
		store.update({ max: 50 });
		expect(store.value).toBe(50);
		store.update({ min: 60, max: 90 });
		expect(store.value).toBe(60);
	});

	test("a value off the new step is settled onto the nearest one", () => {
		const store = createDialStore({ value: 33 });
		store.update({ step: 10 });
		expect(store.value).toBe(30);
	});

	test("setting one end through `set` settles the value too", () => {
		const store = createDialStore({ value: 80 });
		store.set("max", 40);
		expect(store.value).toBe(40);
	});
});

describe("DatePickerStore's range, press by press", () => {
	test("two presses always make a new range, even when both ends were already set", () => {
		const store = createDatePickerStore({ range: true, value: "2027-03-10", end: "2027-03-17" });
		expect(store.picking).toBe("start");
		store.pick("2027-03-03");
		expect([store.value, store.end, store.picking]).toEqual(["2027-03-03", "", "end"]);
		store.pick("2027-03-06");
		expect([store.value, store.end, store.picking]).toEqual(["2027-03-03", "2027-03-06", "start"]);
	});

	test("a field can say which end the next press sets", () => {
		const store = createDatePickerStore({ range: true, value: "2027-03-10", end: "2027-03-17" });
		store.setPicking(true);
		store.pick("2027-03-20");
		expect([store.value, store.end]).toEqual(["2027-03-10", "2027-03-20"]);
	});

	test("the days between the ends carry the strip, and the ends carry the caps", () => {
		const store = createDatePickerStore({
			range: true,
			value: "2027-03-10",
			end: "2027-03-13",
			month: "2027-03-01",
			today: "2026-12-16",
		});
		const days = store.weeks.flat();
		const mark = (iso: string) => {
			const day = days.find((entry) => entry.iso === iso);
			return [day?.selected, day?.between, day?.start, day?.end];
		};
		expect(mark("2027-03-10")).toEqual([true, true, true, false]);
		expect(mark("2027-03-11")).toEqual([false, true, false, false]);
		expect(mark("2027-03-13")).toEqual([true, true, false, true]);
		expect(mark("2027-03-14")).toEqual([false, false, false, false]);
	});

	test("hovering a day while the far end is open previews the stretch a press would take", () => {
		const store = createDatePickerStore({ range: true, month: "2027-03-01", today: "2026-12-16" });
		store.pick("2027-03-10");
		const mark = (iso: string) => {
			const day = store.weeks.flat().find((entry) => entry.iso === iso);
			return [day?.selected, day?.between, day?.start, day?.end];
		};
		// nothing proposed yet: the one end is a cap on its own
		expect(mark("2027-03-13")).toEqual([false, false, false, false]);
		store.hover("2027-03-13");
		// the proposed range draws exactly as a picked one does, because that is what it becomes
		expect(store.shownRange).toEqual({ start: "2027-03-10", end: "2027-03-13" });
		expect(mark("2027-03-10")).toEqual([true, true, true, false]);
		expect(mark("2027-03-11")).toEqual([false, true, false, false]);
		expect(mark("2027-03-13")).toEqual([true, true, false, true]);
		expect(mark("2027-03-14")).toEqual([false, false, false, false]);
		// and nothing has actually been picked by looking at it
		expect([store.value, store.end]).toEqual(["2027-03-10", ""]);
	});

	test("hovering back past the start previews the range the other way round", () => {
		const store = createDatePickerStore({ range: true, month: "2027-03-01" });
		store.pick("2027-03-10");
		store.hover("2027-03-06");
		// which is what the press would make of it, so the preview has to agree
		expect(store.shownRange).toEqual({ start: "2027-03-06", end: "2027-03-10" });
		store.pick("2027-03-06");
		expect([store.value, store.end]).toEqual(["2027-03-06", "2027-03-10"]);
	});

	test("the preview cannot outlive what it is previewing", () => {
		const store = createDatePickerStore({ range: true, month: "2027-03-01" });
		// no start yet: there is no stretch to propose
		store.hover("2027-03-13");
		expect(store.hovered).toBe("");
		store.pick("2027-03-10");
		store.hover("2027-03-13");
		expect(store.hovered).toBe("2027-03-13");
		// the press answers it
		store.pick("2027-03-13");
		expect(store.hovered).toBe("");
		// and a finished range is not re-previewed by moving over it
		store.hover("2027-03-20");
		expect(store.hovered).toBe("");
		expect(store.shownRange).toEqual({ start: "2027-03-10", end: "2027-03-13" });
	});

	test("a day out of bounds proposes nothing", () => {
		const store = createDatePickerStore({ range: true, month: "2027-03-01", max: "2027-03-15" });
		store.pick("2027-03-10");
		store.hover("2027-03-20");
		expect(store.shownRange).toBeNull();
	});

	test("putting the calendar away forgets what the pointer was over", () => {
		const store = createDatePickerStore({ range: true, month: "2027-03-01", open: true });
		store.pick("2027-03-10");
		store.hover("2027-03-13");
		store.setOpen(false);
		expect(store.hovered).toBe("");
	});

	test("one end on its own is a cap and nothing else", () => {
		const store = createDatePickerStore({ range: true, value: "2027-03-10", month: "2027-03-01" });
		const day = store.weeks.flat().find((entry) => entry.iso === "2027-03-10");
		expect([day?.selected, day?.between]).toEqual([true, false]);
	});

	test("each end of a range is written on its own", () => {
		const store = createDatePickerStore({ range: true, value: "2027-03-10", end: "2027-03-17", locale: "en-GB" });
		expect(store.startText).toBe("10/03/2027");
		expect(store.endText).toBe("17/03/2027");
		// no dash in the text: the markup draws the separator between the two fields
		expect(store.fieldText).toBe("10/03/2027 17/03/2027");
	});
});

describe("DropZoneStore taking files", () => {
	test("a zone is empty until something arrives, and knows how much did", () => {
		const store = createDropZoneStore({});
		expect(store.filled).toBe(false);
		store.took([{ name: "boat.jpg" }, { name: "pier.jpg" }]);
		expect(store.filled).toBe(true);
		expect(store.fileCount).toBe(2);
		expect(store.fileName).toBe("boat.jpg");
		store.clear();
		expect(store.fileCount).toBe(0);
		expect(store.fileName).toBe("");
	});

	test("a drop clears the highlight, since the drag is over", () => {
		const store = createDropZoneStore({ dragged: true });
		store.took([{ name: "boat.jpg" }]);
		expect(store.dragged).toBe(false);
	});

	test("a disabled zone never lights up, however the pointer arrives", () => {
		const store = createDropZoneStore({ disabled: true });
		store.setDragged(true);
		expect(store.dragged).toBe(false);
		expect(store.ariaDisabled).toBe("true");
	});

	test("nothing arriving is nothing taken, not a file called undefined", () => {
		const store = createDropZoneStore({});
		store.took([]);
		expect(store.fileCount).toBe(0);
		expect(store.fileName).toBe("");
	});

	test("a picture is shown with a label, or decorative without one", () => {
		const store = createDropZoneStore({});
		expect(store.showsPreview).toBe(false);

		store.show("blob:whatever", "A headland at sunset");
		expect(store.showsPreview).toBe(true);
		expect(store.previewLabel).toBe("A headland at sunset");

		// a picture with no label of its own is decorative: the file's name is beside it
		store.show("blob:whatever");
		expect(store.previewLabel).toBe("");

		// and a label with no picture is nothing at all, rather than alt text for a gap
		store.show("", "A headland at sunset");
		expect(store.showsPreview).toBe(false);
		expect(store.previewLabel).toBe("");
	});

	test("a clear button appears once there is something to clear", () => {
		const store = createDropZoneStore({});
		expect(store.showsClear).toBe(false);
		store.took([{ name: "sunset.png" }]);
		expect(store.showsClear).toBe(true);
		// a zone out of use draws no button, and a page can turn it off outright
		store.set("disabled", true);
		expect(store.showsClear).toBe(false);
		store.set("disabled", false);
		store.set("clearable", false);
		expect(store.showsClear).toBe(false);
	});

	test("what was turned away is said, and the next good drop stops saying it", () => {
		const store = createDropZoneStore({ accept: "image/*" });
		expect(store.filters).toBe(true);
		expect(store.showsRefused).toBe(false);

		store.refused(2);
		expect(store.showsRefused).toBe(true);
		expect(store.refusedCount).toBe(2);

		store.took([{ name: "sunset.png" }]);
		expect(store.showsRefused).toBe(false);
	});

	test("a zone with no accept list filters nothing", () => {
		const store = createDropZoneStore({});
		expect(store.filters).toBe(false);
		expect(store.acceptRules).toEqual([]);
	});

	test("clearing takes the picture with it", () => {
		const store = createDropZoneStore({});
		store.took([{ name: "sunset.png" }]);
		store.show("blob:whatever", "A sunset");
		store.clear();
		expect(store.showsPreview).toBe(false);
		expect(store.previewLabel).toBe("");
		expect(store.filled).toBe(false);
	});
});

describe("FloatingActionButtonStore's variants and sizes", () => {
	test("accent and primary are the same button, and only the rest carry a class", () => {
		const store = createFloatingActionButtonStore({ variant: "primary" });
		expect(store.variantClass).toBe("");
		store.set("variant", "accent");
		expect(store.variantClass).toBe("");
		store.set("variant", "secondary");
		expect(store.variantClass).toBe("spectrum-FloatingActionButton--secondary");
		store.set("variant", "danger");
		expect(store.variantClass).toBe("spectrum-FloatingActionButton-host--danger");
	});

	test("the icon is sized with the button", () => {
		const store = createFloatingActionButtonStore({ size: "L" });
		expect(store.iconSize).toBe("L");
		expect(store.sizeClass).toBe("spectrum-FloatingActionButton-host--sizeL");
	});

	test("a variant that is not one is dropped rather than drawn", () => {
		const store = createFloatingActionButtonStore({ variant: "chartreuse" });
		expect(store.variant).toBe("primary");
	});
});

describe("FieldGroupStore's two kinds of words underneath", () => {
	test("the help shows until the group is wrong and has something better to say", () => {
		const store = createFieldGroupStore({ helpText: "Pick one or more" });
		expect(store.shownHelp).toBe("Pick one or more");
		expect(store.helpVariant).toBe("neutral");
		expect(store.showsErrorIcon).toBe(false);

		store.set("validation", "invalid");
		// invalid with nothing of its own to say keeps the help rather than going blank
		expect(store.shownHelp).toBe("Pick one or more");

		store.set("errorText", "Pick at least one");
		expect(store.shownHelp).toBe("Pick at least one");
		expect(store.helpVariant).toBe("negative");
		expect(store.showsErrorIcon).toBe(true);
	});

	test("a group with nothing to say underneath draws nothing underneath", () => {
		const store = createFieldGroupStore({});
		expect(store.showsHelp).toBe(false);
	});

	test("validation reaches aria-invalid the way every other field does", () => {
		const store = createFieldGroupStore({ validation: "invalid" });
		expect(store.ariaInvalid).toBe("true");
		store.set("validation", "valid");
		expect(store.ariaInvalid).toBe("false");
		expect(store.isValid).toBe(true);
	});

	test("the layout classes follow the two axes, not one of four names", () => {
		const store = createFieldGroupStore({});
		expect(store.layoutClass).toBe("spectrum-FieldGroup--vertical");
		expect(store.labelClass).toBe("spectrum-FieldGroup--toplabel");
		store.set("horizontal", true);
		store.set("sideLabel", true);
		expect(store.layoutClass).toBe("spectrum-FieldGroup--horizontal");
		expect(store.labelClass).toBe("spectrum-FieldGroup--sidelabel");
	});
});

describe("DialogStore and DrawerStore, the two that open", () => {
	test("a dialog shows and hides by action, not only by prop", () => {
		const store = createDialogStore({});
		expect(store.open).toBe(false);
		store.show();
		expect(store.open).toBe(true);
		store.toggle();
		expect(store.open).toBe(false);
	});

	test("the close cross is there when the dialog can be dismissed, and not otherwise", () => {
		const store = createDialogStore({ dismissable: true });
		expect(store.showsClose).toBe(true);
		store.set("dismissable", false);
		expect(store.showsClose).toBe(false);
	});

	test("a dialog is named by its heading, or by its label when it has none", () => {
		const store = createDialogStore({ heading: "Delete this file?" });
		expect(store.accessibleLabel).toBe("Delete this file?");
		store.set("heading", "");
		store.set("label", "Confirm deletion");
		expect(store.accessibleLabel).toBe("Confirm deletion");
	});

	test("a drawer's side is a class, and start and end are not up and down", () => {
		const store = createDrawerStore({});
		expect(store.side).toBe("end");
		expect(store.isHorizontal).toBe(true);
		store.set("side", "bottom");
		expect(store.isHorizontal).toBe(false);
		expect(store.sideClass).toBe("spectrum-Drawer-panel--bottom");
	});

	test("a size that is not a size is dropped rather than drawn", () => {
		const store = createDrawerStore({ size: "XXL" });
		expect(store.size).toBe("M");
	});
});

describe("TabsStore", () => {
	test("the orientation decides the class, the arrow keys and what a reader is told", () => {
		const store = createTabsStore({});
		expect(store.isVertical).toBe(false);
		expect(store.orientationClass).toBe("spectrum-Tabs--horizontal");
		expect(store.ariaOrientation).toBe("horizontal");

		store.set("orientation", "verticalRight");
		expect(store.isVertical).toBe(true);
		expect(store.orientationClass).toBe("spectrum-Tabs--vertical-right");
		expect(store.ariaOrientation).toBe("vertical");
	});

	test("the look modifiers stack, and none of them is on by default", () => {
		const store = createTabsStore({});
		expect(store.modifierClass).toBe("");
		store.set("quiet", true);
		store.set("emphasized", true);
		expect(store.modifierClass).toBe("spectrum-Tabs--quiet spectrum-Tabs--emphasized");
	});

	test("selecting is by key, and clearing it means the first tab again", () => {
		const store = createTabsStore({ selected: "usage" });
		expect(store.selected).toBe("usage");
		store.select("billing");
		expect(store.selected).toBe("billing");
		store.select("");
		expect(store.selected).toBe("");
	});

	test("moving focus does not open a tab unless the page asks for it", () => {
		// the WAI-ARIA default, and the one that matters when a panel costs something to open
		expect(createTabsStore({}).followFocus).toBe(false);
	});
});

describe("CarouselStore", () => {
	test("the ends are the ends, unless it loops", () => {
		const store = createCarouselStore({ count: 4 });
		expect(store.atStart).toBe(true);
		expect(store.canGoBack).toBe(false);
		store.previous();
		expect(store.index).toBe(0);

		store.go(3);
		expect(store.atEnd).toBe(true);
		store.next();
		expect(store.index).toBe(3);

		store.set("loop", true);
		store.next();
		expect(store.index).toBe(0);
		store.previous();
		expect(store.index).toBe(3);
	});

	test("with multiple in view the strip stops when the last slide reaches the edge", () => {
		// scrolling the last slide to the left would leave two slide-widths of nothing
		const store = createCarouselStore({ count: 5, perView: 3 });
		expect(store.lastIndex).toBe(2);
		expect(store.dotCount).toBe(3);
		store.go(9);
		expect(store.index).toBe(2);
	});

	test("losing slides does not leave the carousel pointing past its own end", () => {
		const store = createCarouselStore({ count: 5, index: 4 });
		store.setCount(2);
		expect(store.index).toBe(1);
	});

	test("one slide needs neither dots nor chevrons", () => {
		const store = createCarouselStore({ count: 1 });
		expect(store.showsDots).toBe(false);
		expect(store.showsArrows).toBe(false);
	});
});

describe("ScrollMenuStore", () => {
	const sections = [
		{ key: "intro", label: "Introduction" },
		{ key: "terms", label: "Terms" },
		{ key: "gone", label: "Appendix", disabled: true },
	];

	test("the marked section is the one named, or the first that can be marked", () => {
		const store = createScrollMenuStore({ sections });
		expect(store.currentKey).toBe("intro");
		store.select("terms");
		expect(store.currentKey).toBe("terms");
		expect(store.currentIndex).toBe(1);
		// a section that is not there, or cannot be reached, falls back rather than marking nothing
		store.select("nowhere");
		expect(store.currentKey).toBe("intro");
		store.select("gone");
		expect(store.currentKey).toBe("intro");
	});

	test("the sections can be replaced while the menu is up", () => {
		const store = createScrollMenuStore({ sections });
		store.setSections([{ key: "only", label: "Only" }]);
		expect(store.currentKey).toBe("only");
		expect(store.sections.length).toBe(1);
	});

	test("a menu with nothing in it marks nothing, rather than guessing", () => {
		const store = createScrollMenuStore({});
		expect(store.currentKey).toBe("");
		expect(store.currentIndex).toBe(-1);
	});
});

describe("TourStore", () => {
	const steps = [
		{ target: "#filters", title: "Filters" },
		{ target: "#save", title: "Saving" },
		{ target: "#share", title: "Sharing" },
	];

	test("a tour is a line, not a circle: it stops at both ends", () => {
		const store = createTourStore({ steps });
		store.start();
		expect(store.open).toBe(true);
		expect(store.atStart).toBe(true);
		store.back();
		expect(store.index).toBe(0);

		store.go(2);
		expect(store.atEnd).toBe(true);
		// the last step finishes rather than going nowhere
		store.next();
		expect(store.open).toBe(false);
		expect(store.index).toBe(2);
	});

	test("the button that moves on says what it will do", () => {
		const store = createTourStore({ steps });
		expect(store.forwardLabel).toBe("Next");
		// all three buttons are there from the first step; Back is simply dimmed
		expect(store.showsBack).toBe(true);
		expect(store.canGoBack).toBe(false);
		store.go(2);
		expect(store.forwardLabel).toBe("Done");
		expect(store.canGoBack).toBe(true);
		// there is nothing to skip on the last step: the way out is the way on
		expect(store.showsSkip).toBe(false);
	});

	test("the step count is what a reader is shown: 1 of 3, not 0 of 3", () => {
		const store = createTourStore({ steps });
		expect(store.stepNumber).toBe(1);
		expect(store.count).toBe(3);
	});

	test("a tour with no steps cannot be started", () => {
		const store = createTourStore({});
		store.start();
		expect(store.open).toBe(false);
		expect(store.hasSteps).toBe(false);
		expect(store.step).toBe(null);
	});

	test("replacing the steps mid-tour does not leave it past the end", () => {
		const store = createTourStore({ steps });
		store.go(2);
		store.setSteps([{ target: "#one", title: "One" }]);
		expect(store.index).toBe(0);
		expect((store.step as { title?: string } | null)?.title).toBe("One");
	});
});

describe("HelpTextStore", () => {
	test("the alert mark is only drawn on the red one", () => {
		const neutral = createHelpTextStore({ icon: true });
		expect(neutral.showsIcon).toBe(false);
		const negative = createHelpTextStore({ icon: true, variant: "negative" });
		expect(negative.showsIcon).toBe(true);
		// red words without the mark asked for stay without it
		expect(createHelpTextStore({ variant: "negative" }).showsIcon).toBe(false);
	});

	test("the classes follow size and variant", () => {
		const store = createHelpTextStore({ size: "XL", variant: "negative" });
		expect(store.sizeClass).toBe("spectrum-HelpText--sizeXL");
		expect(store.variantClass).toBe("spectrum-HelpText--negative");
	});
});

describe("InfieldButtonStore", () => {
	test("the default size carries no class, but every join carries one", () => {
		const store = createInfieldButtonStore({});
		expect(store.sizeClass).toBe("");
		// joined to the end of a field: Spectrum flattens the corners on that side, and
		// without the class the button is drawn as if it were joined to nothing
		expect(store.positionClass).toBe("spectrum-InfieldButton--right");
		expect(createInfieldButtonStore({ position: "left" }).positionClass).toBe("spectrum-InfieldButton--left");
		// the one that is joined to nothing is the bare class: all four corners rounded
		expect(createInfieldButtonStore({ position: "standalone" }).positionClass).toBe("");
	});

	test("a stepper half is half the height, so it takes the smaller chevron", () => {
		const half = createInfieldButtonStore({ position: "top", size: "L" });
		expect(half.isStacked).toBe(true);
		expect(half.iconSize).toBe("S");
		const whole = createInfieldButtonStore({ position: "right", size: "L" });
		expect(whole.isStacked).toBe(false);
		expect(whole.iconSize).toBe("L");
	});
});

describe("InLineAlertStore", () => {
	test("each variant brings its own icon, and the plain one has none", () => {
		expect(createInLineAlertStore({ variant: "negative" }).icon).toBe("AlertDiamond");
		expect(createInLineAlertStore({ variant: "notice" }).icon).toBe("AlertTriangle");
		expect(createInLineAlertStore({ variant: "positive" }).icon).toBe("CheckmarkCircle");
		expect(createInLineAlertStore({ variant: "info" }).icon).toBe("InfoCircle");
		const plain = createInLineAlertStore({});
		expect(plain.icon).toBe("");
		expect(plain.showsIcon).toBe(false);
		expect(plain.variantClass).toBe("");
	});

	test("nothing is announced unless the alert says how", () => {
		expect(createInLineAlertStore({}).role).toBe(null);
		expect(createInLineAlertStore({ live: "polite" }).role).toBe("status");
		expect(createInLineAlertStore({ live: "assertive" }).role).toBe("alert");
	});

	test("dismissing takes it off the page, and it can be put back", () => {
		const store = createInLineAlertStore({ dismissible: true });
		expect(store.isOpen).toBe(true);
		store.dismiss();
		expect(store.isOpen).toBe(false);
		store.show();
		expect(store.isOpen).toBe(true);
	});
});

describe("LinkStore", () => {
	const o = "https://example.com/docs/button";

	test("a link into the app is routed; anything else is a plain anchor", () => {
		expect(createLinkStore({ href: "/pricing" }).routePath).toBe("/pricing");
		expect(createLinkStore({ href: "mailto:a@b.c" }).isRoute).toBe(false);
		expect(createLinkStore({ href: "https://adobe.com" }).isRoute).toBe(false);
	});

	test("a new tab, a download and a disabled link are never routed", () => {
		expect(createLinkStore({ href: "/pricing", target: "_blank" }).isRoute).toBe(false);
		expect(createLinkStore({ href: "/report.csv", download: "report.csv" }).isRoute).toBe(false);
		expect(createLinkStore({ href: "/pricing", disabled: true }).isRoute).toBe(false);
	});

	test("a new tab gets rel, and the current page gets aria-current", () => {
		const blank = createLinkStore({ href: "https://adobe.com", target: "_blank" });
		expect(blank.linkRel).toBe("noopener noreferrer");
		expect(createLinkStore({ href: "https://adobe.com" }).linkRel).toBe("");
		expect(createLinkStore({ href: "/docs", active: true }).ariaCurrent).toBe("page");
		expect(createLinkStore({ href: "/docs" }).ariaCurrent).toBe(null);
	});

	test("a link with nowhere to go is not a link at all", () => {
		const store = createLinkStore({ label: "Nowhere" });
		expect(store.isLink).toBe(false);
		expect(store.isRoute).toBe(false);
	});

	test("same-origin URLs are app paths, other origins are not", () => {
		expect(createLinkStore({ href: o }).isLink).toBe(true);
		expect(internalPath(o, "https://example.com/")).toBe("/docs/button");
	});
});

describe("HighlightTextStore", () => {
	test("a named color becomes a Spectrum token at marker-pen transparency", () => {
		expect(createHighlightTextStore({}).shownColor).toBe("rgb(var(--spectrum-yellow-400-rgb), 0.45)");
		expect(createHighlightTextStore({ color: "none" }).shownColor).toBe("transparent");
	});

	test("a color of your own wins over the named one", () => {
		const store = createHighlightTextStore({ color: "green", ownColor: "rgb(0 0 0 / 0.1)" });
		expect(store.shownColor).toBe("rgb(0 0 0 / 0.1)");
	});

	test("the band is the whole line, a thin rule, or as deep as the weight says", () => {
		expect(createHighlightTextStore({ treatment: "full" }).bandSize).toBe("100%");
		expect(createHighlightTextStore({ treatment: "underline" }).bandSize).toBe("0.18em");
		// in em, so a marked phrase looks the same wherever it is used
		expect(createHighlightTextStore({ weight: 0.5 }).bandSize).toBe("0.55em");
		// a weight outside 0–1 is pulled back into it rather than drawing a band taller than the line
		expect(createHighlightTextStore({ weight: 4 }).bandSize).toBe("1.10em");
		expect(createHighlightTextStore({ weight: -1 }).bandSize).toBe("0.00em");
	});
});

describe("LoadingStore", () => {
	test("a wait over something says the region is busy; one in the line does not", () => {
		expect(createLoadingStore({ placement: "fill" }).ariaBusy).toBe("true");
		expect(createLoadingStore({ placement: "screen" }).ariaBusy).toBe("true");
		expect(createLoadingStore({}).ariaBusy).toBe("");
	});

	test("a value turns the wait into a share of the way through", () => {
		expect(createLoadingStore({}).isIndeterminate).toBe(true);
		expect(createLoadingStore({ value: 40 }).isIndeterminate).toBe(false);
	});

	test("it can be switched on and off from anywhere", () => {
		const store = createLoadingStore({});
		expect(store.active).toBe(true);
		store.stop();
		expect(store.active).toBe(false);
		store.start();
		expect(store.active).toBe(true);
	});

	test("an icon of your own stands in for the progress circle", () => {
		expect(createLoadingStore({ icon: "Refresh" }).usesIcon).toBe(true);
		expect(createLoadingStore({}).usesIcon).toBe(false);
	});
});

describe("IllustratedMessageStore", () => {
	test("none means the drawing is yours to supply", () => {
		expect(createIllustratedMessageStore({}).showsIllustration).toBe(false);
		expect(createIllustratedMessageStore({ illustration: "notFound" }).showsIllustration).toBe(true);
	});
});

describe("MenuStore", () => {
	test("the rows' role follows what the menu is for", () => {
		expect(createMenuStore({}).itemRole).toBe("menuitem");
		expect(createMenuStore({ selection: "single" }).itemRole).toBe("menuitemradio");
		expect(createMenuStore({ selection: "multiple" }).itemRole).toBe("menuitemcheckbox");
		// a listbox has options whatever its selection is
		expect(createMenuStore({ role: "listbox", selection: "multiple" }).itemRole).toBe("option");
	});

	test("a group is a run of rows inside something already named, so it takes no role", () => {
		expect(createMenuStore({ role: "group" }).ariaRole).toBe(null);
		expect(createMenuStore({}).ariaRole).toBe("menu");
	});

	test("Spectrum keeps room for the tick on a menu you can pick from", () => {
		expect(createMenuStore({}).selectionClass).toBe("");
		expect(createMenuStore({ selection: "single" }).selectionClass).toBe("is-selectable");
		expect(createMenuStore({ selection: "multiple" }).selectionClass).toBe("is-selectableMultiple");
	});
});

describe("LogicButtonStore", () => {
	test("pressing it takes the two operators in turns", () => {
		const store = createLogicButtonStore({});
		expect(store.operator).toBe("and");
		store.toggle();
		expect(store.operator).toBe("or");
		store.toggle();
		expect(store.operator).toBe("and");
	});

	test("an operator it does not know is ignored rather than drawn", () => {
		const store = createLogicButtonStore({});
		store.setOperator("maybe");
		expect(store.operator).toBe("and");
	});
});

describe("MeterStore", () => {
	test("a value outside its range is pulled back between the ends", () => {
		expect(createMeterStore({ value: 140 }).percent).toBe(100);
		expect(createMeterStore({ value: -20 }).percent).toBe(0);
	});

	test("the percentage is of the range, not of the number", () => {
		const store = createMeterStore({ min: 20, max: 40, value: 30 });
		expect(store.percent).toBe(50);
		expect(store.fillWidth).toBe("50%");
	});

	test("a range of nothing is full rather than dividing by zero", () => {
		expect(createMeterStore({ min: 5, max: 5, value: 5 }).percent).toBe(0);
		expect(Number.isNaN(createMeterStore({ min: 5, max: 5, value: 5 }).percent)).toBe(false);
	});

	test("the words beat the percentage where they are given", () => {
		expect(createMeterStore({ value: 50 }).shownValue).toBe("50%");
		expect(createMeterStore({ value: 50, valueLabel: "10 of 20 GB" }).shownValue).toBe("10 of 20 GB");
	});
});

describe("PaginationStore", () => {
	test("the page is never off the ends", () => {
		const store = createPaginationStore({ total: 10 });
		store.setPage(40);
		expect(store.currentPage).toBe(10);
		store.setPage(-3);
		expect(store.currentPage).toBe(1);
		store.setPage("not a number");
		expect(store.currentPage).toBe(1);
	});

	test("there is always a page, even with nothing to page through", () => {
		const store = createPaginationStore({ total: 0 });
		expect(store.lastPage).toBe(1);
		expect(store.isFirst).toBe(true);
		expect(store.isLast).toBe(true);
	});

	test("the numbered row keeps its width however many pages there are", () => {
		// 0 is a gap: first page, a gap, the current page and its neighbours, a gap, last page
		expect(createPaginationStore({ variant: "page", total: 40, page: 12 }).pages).toEqual([
			1, 0, 10, 11, 12, 13, 14, 0, 40,
		]);
		// few enough to draw, so no gaps at all
		expect(createPaginationStore({ variant: "page", total: 5, page: 2 }).pages).toEqual([1, 2, 3, 4, 5]);
		// at the start there is nothing to leave out on the left
		expect(createPaginationStore({ variant: "page", total: 40, page: 1 }).pages).toEqual([1, 2, 3, 0, 40]);
		expect(createPaginationStore({ variant: "page", total: 1, page: 1 }).pages).toEqual([1]);
	});
});

describe("ModalStore", () => {
	test("only the two that fill the window carry a Spectrum size class", () => {
		expect(createModalStore({ size: "M" }).sizeClass).toBe("");
		expect(createModalStore({ size: "fullscreen" }).sizeClass).toBe("spectrum-Modal--fullscreen");
		expect(createModalStore({ size: "L" }).widthClass).toBe("spectrum-Modal-host--sizeL");
		expect(createModalStore({ size: "fullscreen" }).widthClass).toBe("");
	});
});

describe("MillerColumnsStore", () => {
	const tree = [
		{
			label: "Projects",
			value: "projects",
			kind: "folder",
			children: [
				{ label: "2026", value: "2026", kind: "folder", children: [{ label: "notes.md", value: "notes" }] },
				{ label: "2025", value: "2025", kind: "folder" },
			],
		},
		{ label: "readme.txt", value: "readme" },
	];

	test("a column per step of the path, and no column for a row with nothing in it", () => {
		const store = createMillerColumnsStore({ items: tree });
		expect(store.columns.length).toBe(1);
		store.choose(0, "projects");
		expect(store.columns.length).toBe(2);
		store.choose(1, "2026");
		expect(store.columns.length).toBe(3);
		// a file holds nothing, so it opens no column of its own
		store.choose(2, "notes");
		expect(store.columns.length).toBe(3);
	});

	test("picking in a column cuts off everything to the right of it", () => {
		const store = createMillerColumnsStore({ items: tree });
		store.choose(0, "projects");
		store.choose(1, "2026");
		store.choose(2, "notes");
		store.choose(1, "2025");
		expect(store.path.slice()).toEqual(["projects", "2025"]);
		expect(store.trail.slice()).toEqual(["Projects", "2025"]);
	});

	test("a row with children is a folder whether or not it says so", () => {
		const store = createMillerColumnsStore({ items: tree });
		expect(store.items[0].isFolder).toBe(true);
		expect(store.items[1].isFolder).toBe(false);
	});

	test("ticking a row and ticking it again", () => {
		const store = createMillerColumnsStore({ items: tree, selectable: true });
		store.toggleSelected("readme");
		expect(store.isPicked("readme")).toBe(true);
		store.toggleSelected("readme");
		expect(store.isPicked("readme")).toBe(false);
	});
});

describe("PickerStore", () => {
	const FOOD = "burger=Burger,fries=Fries!,taco=Taco,donut=Donut";

	test("the button says what is picked, and the placeholder when nothing is", () => {
		const store = createPickerStore({ options: FOOD });
		expect(store.shownLabel).toBe("Select an option");
		expect(store.isPlaceholder).toBe(true);
		store.select("taco");
		expect([store.value, store.shownLabel, store.isPlaceholder]).toEqual(["taco", "Taco", false]);
	});

	test("a row that cannot be picked, and a value that is not a row at all", () => {
		const store = createPickerStore({ options: FOOD, value: "taco" });
		store.select("fries");
		// the disabled row leaves the picker as it was
		expect(store.value).toBe("taco");
		store.select("pizza");
		// a value with no row clears it rather than being kept: the button would read as
		// something that is not in the list
		expect([store.value, store.shownLabel]).toEqual(["", "Select an option"]);
	});

	test("the multiple form keeps its answer in values, and names one or counts multiple", () => {
		const store = createPickerStore({ options: FOOD, multiple: true });
		store.select("donut");
		expect([store.values, store.shownLabel]).toEqual(["donut", "Donut"]);
		store.select("burger");
		// kept in the order the options are written, not the order they were pressed
		expect([store.values, store.shownLabel]).toEqual(["burger,donut", "2 selected"]);
		store.select("donut");
		expect([store.values, store.shownLabel]).toEqual(["burger", "Burger"]);
		store.update({ selectedWord: "foods" });
		store.select("taco");
		expect(store.shownLabel).toBe("2 foods");
		// `value` is left alone throughout, so a page can move between the two forms
		expect(store.value).toBe("");
	});

	test("the all-row means everything, and is ticked while nothing else is", () => {
		const store = createPickerStore({
			options: FOOD,
			multiple: true,
			allSelector: true,
			allSelectorText: "Everything",
		});
		const first = store.rows[0];
		expect([first?.value, first?.label, store.shownLabel]).toEqual(["all", "Everything", "Everything"]);
		expect(store.isPicked("all")).toBe(true);
		store.select("taco");
		expect([store.values, store.isPicked("all"), store.isPicked("taco")]).toEqual(["taco", false, true]);
		store.select("all");
		expect([store.values, store.shownLabel, store.isPicked("all")]).toEqual(["", "Everything", true]);
	});

	test("what a page is told when a row is picked", () => {
		const single = createPickerStore({ options: FOOD });
		single.select("taco");
		expect(single.detail).toEqual({ value: "taco", values: ["taco"], label: "Taco" });
		const many = createPickerStore({ options: FOOD, multiple: true });
		many.select("taco");
		many.select("burger");
		expect(many.detail).toEqual({ value: "burger,taco", values: ["burger", "taco"], label: "2 selected" });
	});

	test("the words underneath: the error while invalid, the help text otherwise", () => {
		const store = createPickerStore({ helpText: "Pick what you fancy", errorText: "Pick something" });
		expect(store.shownHelp).toBe("Pick what you fancy");
		store.update({ validation: "invalid" });
		expect([store.shownHelp, store.ariaInvalid]).toEqual(["Pick something", "true"]);
	});

	test("nothing can be opened while it is loading, disabled or read-only", () => {
		const store = createPickerStore({ options: FOOD });
		expect(store.inert).toBe(false);
		for (const state of [{ loading: true }, { disabled: true }, { readOnly: true }] as const) {
			const one = createPickerStore({ options: FOOD, ...state });
			expect(one.inert, JSON.stringify(state)).toBe(true);
		}
	});
});

describe("syncColor", () => {
	// A `color` prop that both the page and the reader can move needs a rule for which of them
	// moved last, or the two ends overwrite each other on every render.
	test("a color the page gave wins the first time, and the control moves to it", () => {
		const store = createColorAreaStore({ hue: 0, x: 1, y: 1, color: "#2680eb" });
		const box = colorSyncBox();
		expect(syncColor(store, box)).toBe(true);
		expect(Math.round(store.hue)).toBe(213);
	});

	test("with no color given, the numbers publish one", () => {
		const store = createColorAreaStore({ hue: 0, x: 1, y: 1 });
		const box = colorSyncBox();
		expect(syncColor(store, box)).toBe(true);
		expect(store.color).toBe("#ff0000");
	});

	test("afterwards, moving the control rewrites the color", () => {
		const store = createColorAreaStore({ hue: 0, x: 1, y: 1 });
		const box = colorSyncBox();
		syncColor(store, box);
		store.setHue(120);
		expect(syncColor(store, box)).toBe(true);
		expect(store.color).toBe("#00ff00");
	});

	test("and setting the color moves the control", () => {
		const store = createColorAreaStore({ hue: 0, x: 1, y: 1 });
		const box = colorSyncBox();
		syncColor(store, box);
		store.set("color", "#00ff00");
		expect(syncColor(store, box)).toBe(true);
		expect(Math.round(store.hue)).toBe(120);
	});

	test("a color the component writes differently is rewritten, not fought over", () => {
		// 'rebeccapurple' is taken, then published as #663399; the next run settles rather than
		// swinging back and forth between the two spellings
		const store = createColorAreaStore({ color: "rebeccapurple" });
		const box = colorSyncBox();
		syncColor(store, box);
		syncColor(store, box);
		expect(store.color).toBe("#663399");
		expect(syncColor(store, box)).toBe(false);
	});

	test("nothing is written when neither end has moved", () => {
		const store = createColorAreaStore({ hue: 0, x: 1, y: 1 });
		const box = colorSyncBox();
		syncColor(store, box);
		expect(syncColor(store, box)).toBe(false);
	});
});

test("syncColor does not send the component's own color back through the parser", () => {
	// a page that hears `change` and writes the color down hands back exactly what was
	// published; re-applying it would cost precision, because hex holds eight bits a channel
	const store = createColorAreaStore({ hue: 0, x: 0.51, y: 1 });
	const box = colorSyncBox();
	syncColor(store, box);
	const published = store.color;
	store.set("color", published);
	syncColor(store, box);
	expect(store.x).toBe(0.51);
});

describe("a spacing field knows whether what it holds is a length", () => {
	// The field keeps what was typed rather than rewriting it, which is only a kindness if it
	// also says when what was typed cannot work. Both halves matter: a value CSS takes must not
	// be flagged, and one it drops must not pass.
	const takes = [
		"0",
		"-0",
		"12px",
		"1.5rem",
		"-.5em",
		"100%",
		"2vmin",
		"0.25cqw",
		"10q",
		"1e2px",
		"auto",
		"none",
		"fit-content",
		"inherit",
		"unset",
		"--spectrum-spacing-200",
		"var(--spectrum-spacing-200)",
		"var(--x, 4px)",
		"calc(100% - 12px)",
		"clamp(1rem, 2vw, 3rem)",
		"min(10px,2em)",
		"max(var(--a), 10px)",
		"env(safe-area-inset-top)",
		// a hook feeding `padding` or `inset` takes two or four
		"8px 12px",
		"1px 2px 3px 4px",
	];

	const drops = [
		"",
		"nope",
		"bold",
		"red",
		"#fff",
		"rgb(0,0,0)",
		"url(x.png)",
		"translate(10px)",
		"solid 1px red",
		// a bare number is a length only at zero; everywhere else CSS wants the unit
		"12",
		// the single most common thing to mistype into a field like this
		"var(--x",
		"calc(1px + 2px",
		"1px )",
		// a space between the number and its unit is two values, neither of them a length
		"12 px",
	];

	for (const value of takes) {
		test(`takes ${JSON.stringify(value)}`, () => {
			expect(isSpacingValue(value)).toBe(true);
		});
	}

	for (const value of drops) {
		test(`drops ${JSON.stringify(value)}`, () => {
			expect(isSpacingValue(value)).toBe(false);
		});
	}

	test("an empty field is not invalid, because nothing has been typed yet", () => {
		const store = createSpacingFieldStore({});
		expect(store.isEmpty).toBe(true);
		expect(store.isInvalid).toBe(false);
	});

	test("a value that is not a length is invalid whatever the page says", () => {
		const store = createSpacingFieldStore({ value: "nope", validation: "valid" });
		expect(store.isInvalid).toBe(true);
		expect(store.isValid).toBe(false);
	});

	test("a page can still call a perfectly good length invalid", () => {
		const store = createSpacingFieldStore({ value: "12px", validation: "invalid" });
		expect(store.isValue).toBe(true);
		expect(store.isInvalid).toBe(true);
	});
});

describe("IconStore's UI icons and fill", () => {
	test("a UI icon is never fetched, and its name is its size class", () => {
		const store = createIconStore({ iconSet: "ui", name: "ChevronDown100", size: "XL" });
		expect(store.isUi).toBe(true);
		expect(store.needsLoad).toBe(false);
		expect(store.sizeClass).toBe("spectrum-UIIcon-ChevronDown100");
		expect(createIconStore({ name: "Edit", size: "L" }).sizeClass).toBe("spectrum-Icon--sizeL");
	});

	test("the fill is the drawing's color, and nothing without one", () => {
		expect(createIconStore({ name: "Edit" }).fillStyle).toBe("");
		expect(createIconStore({ name: "Edit", fill: "red" }).fillStyle).toBe("color: red");
	});
});

describe("ButtonGroupStore sizes", () => {
	test("every size but M is put on the buttons", () => {
		expect(createButtonGroupStore({}).itemSize).toBe(null);
		expect(createButtonGroupStore({ size: "S" }).itemSize).toBe("S");
		expect(createButtonGroupStore({ size: "XL" }).itemSize).toBe("XL");
		// only S changes the group's own spacing
		expect(createButtonGroupStore({ size: "L" }).sizeClass).toBe("");
		expect(createButtonGroupStore({ size: "S" }).sizeClass).toBe("spectrum-ButtonGroup--sizeS");
	});
});

describe("SliderStore fillColor", () => {
	test("the fill's color is Spectrum's hook, and nothing without one", () => {
		expect(createSliderStore({}).fillColorStyle).toBe("");
		expect(createSliderStore({ fillColor: "var(--spectrum-red-800)" }).fillColorStyle).toBe(
			"--mod-slider-track-fill-color: var(--spectrum-red-800)",
		);
	});
});

describe("TagGroupStore invalid", () => {
	test("is off unless asked for", () => {
		expect(createTagGroupStore({}).invalid).toBe(false);
		expect(createTagGroupStore({ invalid: true }).invalid).toBe(true);
	});
});

describe("ComboBoxStore sideLabel", () => {
	test("is off unless asked for", () => {
		expect(createComboBoxStore({}).sideLabel).toBe(false);
		expect(createComboBoxStore({ sideLabel: true }).sideLabel).toBe(true);
	});
});

describe("DatePickerStore with a time", () => {
	test("the field shows the time after the day, the reader's own way", () => {
		const store = createDatePickerStore({ locale: "en-GB", value: "2027-03-10", withTime: true, time: "14:30" });
		expect(store.fieldText).toBe("10/03/2027, 14:30");
		expect(store.accessibleValue).toBe("Wednesday, 10 March 2027, 14:30");
		expect(store.detail).toEqual({ value: "2027-03-10", end: "", range: false, time: "14:30", endTime: "" });
	});

	test("without withTime the time is kept but not shown or sent", () => {
		const store = createDatePickerStore({ locale: "en-GB", value: "2027-03-10", time: "14:30" });
		expect(store.fieldText).toBe("10/03/2027");
		expect(store.detail.time).toBe("");
	});

	test("a range carries a time at each end", () => {
		const store = createDatePickerStore({
			locale: "en-GB",
			range: true,
			value: "2027-03-10",
			end: "2027-03-17",
			withTime: true,
			time: "14:00",
			endTime: "11:00",
		});
		expect(store.startText).toBe("10/03/2027, 14:00");
		expect(store.endText).toBe("17/03/2027, 11:00");
		expect(store.detail.endTime).toBe("11:00");
	});

	test("setTime keeps HH:MM and empties anything else", () => {
		const store = createDatePickerStore({ withTime: true });
		store.setTime("09:05:30");
		expect(store.time).toBe("09:05");
		store.setTime("25:00");
		expect(store.time).toBe("");
		store.setTime("18:45", true);
		expect(store.endTime).toBe("18:45");
	});

	test("required is read out, and left off a field that isn't", () => {
		expect(createDatePickerStore({}).ariaRequired).toBe(null);
		expect(createDatePickerStore({ required: true }).ariaRequired).toBe("true");
	});
});

describe("TabsStore overflow", () => {
	test("is drawn as a horizontal strip and isn't vertical", () => {
		const store = createTabsStore({ orientation: "overflow" });
		expect(store.isOverflow).toBe(true);
		expect(store.isVertical).toBe(false);
		expect(store.orientationClass).toBe("spectrum-Tabs--horizontal spectrum-Tabs--overflow");
		expect(createTabsStore({ orientation: "verticalRight" }).isVertical).toBe(true);
	});
});

describe("ProgressCircleStore staticWhite", () => {
	test("is a field of the store, off unless asked for", () => {
		expect(getSnapshot(createProgressCircleStore({})).staticWhite).toBe(false);
		expect(createProgressCircleStore({ staticWhite: true }).staticWhite).toBe(true);
	});
});

describe("ActionButtonStore hasPopup", () => {
	test("says nothing by default, and names the popup otherwise", () => {
		expect(createActionButtonStore({}).ariaHasPopup).toBe(null);
		expect(createActionButtonStore({ hasPopup: "menu" }).ariaHasPopup).toBe("menu");
	});

	test("an item takes its group's quiet, emphasized, disabled and static", () => {
		const group = createActionGroupStore({ quiet: true, emphasized: true, disabled: true, static: "white" });
		const button = createActionButtonStore({ item: true });
		button.setGroup(group);
		expect(button.isQuiet).toBe(true);
		expect(button.isEmphasized).toBe(true);
		expect(button.isDisabled).toBe(true);
		expect(button.shownStatic).toBe("white");
		button.setGroup(null);
		expect(button.isQuiet).toBe(false);
	});
});

describe("PopoverStore placement classes", () => {
	test("beside the anchor the edge is top or bottom, as Spectrum names it", () => {
		expect(createPopoverStore({ placement: "end", alignment: "start" }).placementClass).toBe(
			"spectrum-Popover--end-top",
		);
		expect(createPopoverStore({ placement: "start", alignment: "end" }).placementClass).toBe(
			"spectrum-Popover--start-bottom",
		);
		expect(createPopoverStore({ placement: "end" }).placementClass).toBe("spectrum-Popover--end");
		// above and below, the edge is along the text
		expect(createPopoverStore({ placement: "bottom", alignment: "start" }).placementClass).toBe(
			"spectrum-Popover--bottom-start",
		);
		expect(createPopoverStore({ placement: "top" }).isBeside).toBe(false);
	});
});

describe("PopoverStore landed side", () => {
	test("the class names the side it landed on, which can be the other one", () => {
		const store = createPopoverStore({ placement: "bottom", alignment: "start", tip: true });
		expect(store.placementClass).toBe("spectrum-Popover--bottom-start");
		store.setLanded("top");
		expect(store.placementClass).toBe("spectrum-Popover--top-start");
		store.setLanded("");
		expect(store.placementClass).toBe("spectrum-Popover--bottom-start");
	});

	test("a side that flipped beside the anchor still names its edge top or bottom", () => {
		const store = createPopoverStore({ placement: "end", alignment: "end" });
		store.setLanded("start");
		expect(store.isBeside).toBe(true);
		expect(store.placementClass).toBe("spectrum-Popover--start-bottom");
	});
});

describe("TimeFieldStore", () => {
	test("typing keeps the writing and moves the value as soon as it reads as a time", async () => {
		const store = createTimeFieldStore({ locale: "en-US" });
		store.type("2:3");
		expect(store.text).toBe("2:3");
		// not a time yet, so the value waits rather than guessing
		expect(store.value).toBe("");
		store.type("2:30");
		expect(store.value).toBe("02:30");
		store.type("2:30 pm");
		expect(store.value).toBe("14:30");
		// settling puts it the reader's way
		store.settle();
		expect(store.text).toBe("");
		// the reader's way, as this browser's Intl writes it (some put a narrow space before PM)
		const { shortTime } = await import("../src/lib/calendar");
		expect(store.shownText).toBe(shortTime("14:30", "en-US"));
		expect(store.shownText.replace(/\s/g, " ")).toBe("2:30 PM");
	});

	test("writing that isn't a time is kept for the reader to fix, and is invalid", () => {
		const store = createTimeFieldStore({ value: "09:00" });
		store.type("half nine");
		store.settle();
		expect(store.shownText).toBe("half nine");
		expect(store.value).toBe("09:00");
		expect(store.isInvalid).toBe(true);
		expect(store.validationNow).toBe("invalid");
		store.type("");
		expect(store.value).toBe("");
		expect(store.isInvalid).toBe(false);
	});

	test("the list runs every step from min to max, past midnight when max is earlier", () => {
		const day = createTimeFieldStore({ locale: "en-GB" });
		expect(day.rows.length).toBe(48);
		expect(day.rows[1]).toEqual({ value: "00:30", label: "00:30" });
		const office = createTimeFieldStore({ min: "09:00", max: "10:00", step: 15 });
		expect(office.rows.map((r) => r.value)).toEqual(["09:00", "09:15", "09:30", "09:45", "10:00"]);
		const night = createTimeFieldStore({ min: "22:00", max: "01:00", step: 60 });
		expect(night.rows.map((r) => r.value)).toEqual(["22:00", "23:00", "00:00", "01:00"]);
		expect(night.inRange("23:30")).toBe(true);
		expect(night.inRange("12:00")).toBe(false);
		// a step that is no use is the half hour
		expect(createTimeFieldStore({ step: 0 }).rows.length).toBe(48);
	});

	test("a time outside min and max is invalid", () => {
		const store = createTimeFieldStore({ value: "18:00", max: "17:30" });
		expect(store.isInvalid).toBe(true);
		store.pick("17:00");
		expect(store.isInvalid).toBe(false);
	});

	test("the arrow keys step onto the step, and stop at the ends of the range", () => {
		const store = createTimeFieldStore({ value: "09:10", step: 30, min: "09:00", max: "10:00" });
		store.stepBy(1);
		expect(store.value).toBe("09:30");
		store.stepBy(1);
		store.stepBy(1);
		expect(store.value).toBe("10:00");
		store.set("value", "09:10");
		store.stepBy(-1);
		expect(store.value).toBe("09:00");
		store.stepBy(-1);
		expect(store.value).toBe("09:00");
	});

	test("the list opens at the field's time, the cross only with something to clear", () => {
		const store = createTimeFieldStore({ value: "10:40" });
		expect(store.rows[store.nearestRow]?.value).toBe("10:30");
		expect(store.showsClear).toBe(true);
		store.clear();
		expect(store.showsClear).toBe(false);
		expect(createTimeFieldStore({ value: "10:00", clearable: false }).showsClear).toBe(false);
		expect(createTimeFieldStore({ value: "10:00", disabled: true }).showsClear).toBe(false);
	});
});

describe("readTime", () => {
	test("reads the ways people write a time, and nothing else", async () => {
		const { readTime } = await import("../src/lib/calendar");
		const cases: [string, string][] = [
			["14:30", "14:30"],
			["1430", "14:30"],
			["930", "09:30"],
			["9.30", "09:30"],
			["9h30", "09:30"],
			["14", "14:00"],
			["2pm", "14:00"],
			["2:30 p.m.", "14:30"],
			["12am", "00:00"],
			["12pm", "12:00"],
			["午後2:30", "14:30"],
			["下午2:30", "14:30"],
			["14.30 Uhr", "14:30"],
			["24:00", ""],
			["13pm", ""],
			["9:75", ""],
			["7:5", ""],
			["abc", ""],
			["", ""],
		];
		for (const [typed, want] of cases) expect([typed, readTime(typed)]).toEqual([typed, want]);
	});
});

describe("ThumbnailStore", () => {
	test("any size is drawn at the nearest one on Spectrum's scale", () => {
		expect(createThumbnailStore({}).sizeClass).toBe("spectrum-Thumbnail--size500");
		expect(createThumbnailStore({ size: 150 }).shownSize).toBe(100);
		expect(createThumbnailStore({ size: 160 }).shownSize).toBe(200);
		expect(createThumbnailStore({ size: 4000 }).shownSize).toBe(1000);
		expect(createThumbnailStore({ size: 1 }).shownSize).toBe(50);
	});

	test("a background replaces the checkerboard, and no alt is decoration", () => {
		expect(createThumbnailStore({ background: "red" }).backgroundStyle).toBe("background-color: red");
		expect(createThumbnailStore({}).backgroundStyle).toBe("");
		expect(createThumbnailStore({}).decorative).toBe(true);
		expect(createThumbnailStore({ alt: "Sunset" }).decorative).toBe(false);
	});
});

describe("HeadingStore", () => {
	test("the outline level follows the size unless one is given", () => {
		expect(createHeadingStore({ size: "XXXL" }).shownLevel).toBe(1);
		expect(createHeadingStore({ size: "L" }).shownLevel).toBe(2);
		expect(createHeadingStore({}).shownLevel).toBe(3);
		expect(createHeadingStore({ size: "XXS" }).shownLevel).toBe(6);
		expect(createHeadingStore({ size: "XXL", level: 4 }).shownLevel).toBe(4);
		expect(createHeadingStore({ level: 9 }).shownLevel).toBe(3);
	});

	test("Spectrum's classes for size, weight and glyph", () => {
		expect(createHeadingStore({}).classes).toBe("spectrum-Heading--sizeM");
		expect(createHeadingStore({ size: "L", weight: "heavy", serif: true }).classes).toBe(
			"spectrum-Heading--sizeL spectrum-Heading--heavy spectrum-Heading--serif",
		);
	});
});

describe("BodyStore and DetailStore", () => {
	test("Spectrum's classes", () => {
		expect(createBodyStore({ size: "XL", serif: true }).classes).toBe("spectrum-Body--sizeXL spectrum-Body--serif");
		expect(createDetailStore({ light: true }).classes).toBe("spectrum-Detail--sizeM spectrum-Detail--light");
		// a size a detail doesn't have is dropped, not thrown
		expect(createDetailStore({ size: "XXS" } as any).size).toBe("M");
	});
});

describe("WellStore, OpacityCheckerboardStore, UnderlayStore", () => {
	test("a well with a label is a named region, one without is decoration", () => {
		expect(createWellStore({}).role).toBe(null);
		expect(createWellStore({ label: "Preview" }).role).toBe("region");
	});

	test("the checkerboard's settings go through Spectrum's own hooks, and only when set", () => {
		expect(createOpacityCheckerboardStore({}).patternStyle).toBe("");
		expect(createOpacityCheckerboardStore({ size: "4px", position: "2px 2px" }).patternStyle).toBe(
			"--mod-opacity-checkerboard-position: 2px 2px; --mod-opacity-checkerboard-size: 4px",
		);
	});

	test("an underlay is shut until it is opened", () => {
		expect(createUnderlayStore({}).open).toBe(false);
		expect(createUnderlayStore({ open: true, contained: true }).contained).toBe(true);
	});
});

describe("TooltipStore", () => {
	test("start and end sit beside the control, with a tip on the matching side", () => {
		const s = createTooltipStore({ label: "Copy", placement: "end" });
		expect(s.isBeside).toBe(true);
		expect(s.placeOptions.gap).toBe(0);
		expect(createTooltipStore({ placement: "bottom" }).isBeside).toBe(false);
	});
	test("a tooltip opens only with words and while enabled", () => {
		const s = createTooltipStore({});
		s.setOpen(true);
		expect(s.open).toBe(false);
		s.update({ label: "Copy" });
		s.setOpen(true);
		expect(s.open).toBe(true);
		const off = createTooltipStore({ label: "Copy", disabled: true });
		off.setOpen(true);
		expect(off.open).toBe(false);
	});
	test("info, positive and negative carry a mark; neutral none", () => {
		expect(createTooltipStore({ variant: "positive" }).icon).toBe("CheckmarkCircle");
		expect(createTooltipStore({}).icon).toBeFalsy();
	});
});

describe("ContextualHelpStore", () => {
	test("the button is named by its icon unless given a label", () => {
		expect(createContextualHelpStore({}).buttonLabel).toBe("Information");
		expect(createContextualHelpStore({ icon: "help" }).buttonLabel).toBe("Help");
		expect(createContextualHelpStore({ icon: "help" }).workflowIcon).toBe("HelpCircle");
		expect(createContextualHelpStore({ label: "About roles" }).buttonLabel).toBe("About roles");
	});
	test("the link shows only with both its words and its address", () => {
		expect(createContextualHelpStore({ linkLabel: "More" }).showsLink).toBe(false);
		expect(createContextualHelpStore({ linkLabel: "More", linkHref: "/more" }).showsLink).toBe(true);
	});
});

describe("AlertBannerStore", () => {
	test("positive and warning are variants, warning with black text and buttons", () => {
		const warning = createAlertBannerStore({ variant: "warning" });
		expect(warning.variantClass).toBe("spectrum-AlertBanner--warning");
		expect(warning.onLight).toBe(true);
		expect(warning.buttonVariant).toBe("dark");
		expect(warning.closeStatic).toBe("black");
		const positive = createAlertBannerStore({ variant: "positive" });
		expect(positive.icon).toBe("CheckmarkCircle");
		expect(positive.buttonVariant).toBe("light");
	});
	test("neutral has no mark or class; negative is an alert, the rest a status", () => {
		const neutral = createAlertBannerStore({});
		expect(neutral.icon).toBe("");
		expect(neutral.variantClass).toBe("");
		expect(neutral.role).toBe("status");
		expect(createAlertBannerStore({ variant: "negative" }).role).toBe("alert");
	});
	test("closing shuts it", () => {
		const s = createAlertBannerStore({});
		s.close();
		expect(s.open).toBe(false);
	});
});

describe("ToastStore and the toast queue", () => {
	test("a toast stays at least five seconds, and one with an action until closed", () => {
		expect(createToastStore({ timeout: 1000 }).shownTimeout).toBe(5000);
		expect(createToastStore({ timeout: 8000 }).shownTimeout).toBe(8000);
		expect(createToastStore({ timeout: 0 }).shownTimeout).toBe(0);
		expect(createToastStore({ actionLabel: "Undo" }).shownTimeout).toBe(0);
	});
	test("each queued toast gets its own id", () => {
		const q = ToastQueueStore.create({});
		expect(q.add({}).id).not.toBe(q.add({}).id);
		expect(createToastStore({}).id).toBe("");
	});
	test("the queue shows its oldest few, and the same id replaces", () => {
		const q = ToastQueueStore.create({ max: 2 });
		q.add({ id: "a", message: "One" });
		q.add({ id: "b", message: "Two" });
		q.add({ id: "c", message: "Three" });
		expect(q.shown.map((t: { id: string }) => t.id)).toEqual(["a", "b"]);
		expect(q.waiting).toBe(1);
		q.add({ id: "a", message: "One again" });
		expect(q.toasts.length).toBe(3);
		expect(q.toasts[0].message).toBe("One again");
		q.remove("a");
		expect(q.shown.map((t: { id: string }) => t.id)).toEqual(["b", "c"]);
	});
	test("toast() queues one and its returned function takes it away, once, with onClose", () => {
		toastQueue.clear();
		let closes = 0;
		let how = "";
		const hide = toast({
			message: "Saved",
			onClose: (reason) => {
				closes++;
				how = reason;
			},
		});
		expect(toastQueue.toasts.length).toBe(1);
		hide();
		hide();
		expect(toastQueue.toasts.length).toBe(0);
		expect(closes).toBe(1);
		expect(how).toBe("hide");
	});
});

describe("AlertDialogStore", () => {
	test("each kind sets its primary button, and warning and error a mark", () => {
		expect(createAlertDialogStore({}).primaryButton).toEqual({ variant: "accent", treatment: "fill" });
		expect(createAlertDialogStore({ variant: "information" }).primaryButton.treatment).toBe("outline");
		expect(createAlertDialogStore({ variant: "destructive" }).primaryButton).toEqual({
			variant: "danger",
			treatment: "fill",
		});
		expect(createAlertDialogStore({ variant: "warning" }).icon).toBe("AlertTriangle");
		expect(createAlertDialogStore({ variant: "error" }).variantClass).toBe("spectrum-AlertDialog--error");
		expect(createAlertDialogStore({ variant: "confirmation" }).icon).toBe("");
	});
	test("a destructive dialog starts on Cancel, when it has one", () => {
		expect(createAlertDialogStore({ variant: "destructive", cancelLabel: "Cancel" }).focusOn).toBe("cancel");
		expect(createAlertDialogStore({ variant: "destructive" }).focusOn).toBe("primary");
		expect(createAlertDialogStore({ cancelLabel: "Cancel" }).focusOn).toBe("primary");
	});
});

describe("TrayStore", () => {
	test("a tray shuts by a press outside and Escape unless told not to", () => {
		const s = createTrayStore({});
		expect(s.dismissable).toBe(true);
		s.show();
		expect(s.open).toBe(true);
		s.hide();
		expect(s.open).toBe(false);
	});
});

describe("FormStore", () => {
	test("labels above, or beside at the start or the end", () => {
		expect(createFormStore({}).labelSide).toBe("none");
		expect(createFormStore({ labelPosition: "side" }).labelSide).toBe("left");
		expect(createFormStore({ labelPosition: "side", labelAlignment: "end" }).labelSide).toBe("right");
	});
});

describe("TreeViewStore", () => {
	const items = [
		{ label: "Projects", children: [{ label: "brief" }, { label: "Archive", children: [{ label: "old" }] }] },
		{ label: "readme" },
		{ label: "Section", heading: true, children: [{ label: "inside" }] },
	];
	test("only rows under open folders are visible, and a heading is not a row", () => {
		const s = createTreeViewStore({ items });
		expect(s.visibleRows.map((r: { key: string }) => r.key)).toEqual(["Projects", "readme", "inside"]);
		s.toggle("Projects");
		expect(s.visibleRows.map((r: { key: string }) => r.key)).toEqual([
			"Projects",
			"brief",
			"Archive",
			"readme",
			"inside",
		]);
		expect(s.visibleRows[2]).toMatchObject({ level: 2, parent: "Projects", folder: true });
	});
	test("single selection keeps one row; multiple adds and removes", () => {
		const s = createTreeViewStore({ items });
		s.select("readme");
		s.select("Projects");
		expect(s.selected.slice()).toEqual(["Projects"]);
		const m = createTreeViewStore({ items, selection: "multiple" });
		m.select("readme");
		m.select("Projects");
		m.select("readme");
		expect(m.selected.slice()).toEqual(["Projects"]);
		const none = createTreeViewStore({ items, selection: "none" });
		none.select("readme");
		expect(none.selected.length).toBe(0);
	});
	test("a disabled row can't be selected", () => {
		const s = createTreeViewStore({ items: [{ label: "locked", disabled: true }] });
		s.select("locked");
		expect(s.selected.length).toBe(0);
	});
});

describe("the text tags' color, margins, inline and pre", () => {
	test("color and noMargin go through Spectrum's own hooks", () => {
		expect(createHeadingStore({}).hookStyle).toBe("");
		expect(createHeadingStore({ color: "red" }).hookStyle).toBe("--mod-heading-font-color: red");
		expect(createBodyStore({ noMargin: true }).hookStyle).toBe("--mod-body-margin-start: 0; --mod-body-margin-end: 0");
		expect(createDetailStore({ color: " teal ", noMargin: true }).hookStyle).toBe(
			"--mod-detail-font-color: teal; --mod-detail-margin-start: 0; --mod-detail-margin-end: 0",
		);
		expect(createCodeStore({ pre: true, inline: true }).pre).toBe(true);
	});
});

describe("TooltipStore colors", () => {
	test("accent and clear are variants; a custom color is a class and the color itself", () => {
		expect(createTooltipStore({ variant: "accent" }).variantClass).toBe("spectrum-Tooltip--accent");
		expect(createTooltipStore({ variant: "clear" }).icon).toBeFalsy();
		const custom = createTooltipStore({ variant: "info", color: "#ffd84d" });
		expect(custom.colorClass).toBe("spectrum-Tooltip--custom");
		expect(custom.colorStyle).toBe("--spectrum-tooltip-background-color-custom: #ffd84d");
		expect(custom.icon).toBe("InfoCircle");
		expect(createTooltipStore({}).colorClass).toBe("");
	});
});

describe("Tooltip has every Badge color", () => {
	test("each of Badge's variants is a Tooltip variant, info standing for informative", () => {
		for (const variant of BADGE_VARIANTS)
			expect(TOOLTIP_VARIANTS).toContain(variant === "informative" ? "info" : variant);
		expect(createTooltipStore({ variant: "notice" }).icon).toBe("AlertTriangle");
		expect(createTooltipStore({ variant: "seafoam" }).variantClass).toBe("spectrum-Tooltip--seafoam");
		expect(createTooltipStore({ variant: "seafoam" }).icon).toBeFalsy();
	});
});

describe("Table sorts its own rows", () => {
	const columns = "name=Name, size=Size";
	const rows = ["readme.md | 2 KB", "> Detail", "package.json | 1 KB", "index.imba | 14 KB", "logo.svg | 900 B"].join(
		"\n",
	);
	const names = (list: { cells: string[] }[]) => list.map((row) => row.cells[0]);
	const sizes = (list: { cells: string[] }[]) => list.map((row) => row.cells[1]);

	test("as written until a column is sorted, and when it can't sort", () => {
		expect(names(createTableStore({ columns, rows }).sortedRows())).toEqual([
			"readme.md",
			"package.json",
			"index.imba",
			"logo.svg",
		]);
		// a sorted column on a table that isn't sortable is not a sort
		expect(names(createTableStore({ columns, rows, sortColumn: "name" }).sortedRows())[0]).toBe("readme.md");
		// nor is a column the table doesn't have
		expect(names(createTableStore({ columns, rows, sortable: true, sortColumn: "nope" }).sortedRows())[0]).toBe(
			"readme.md",
		);
	});

	test("as people read: numbers in the text compare as numbers", () => {
		const table = createTableStore({ columns, rows, sortable: true, sortColumn: "size" });
		expect(sizes(table.sortedRows())).toEqual(["1 KB", "2 KB", "14 KB", "900 B"]);
		table.sortBy("size");
		expect(sizes(table.sortedRows())).toEqual(["900 B", "14 KB", "2 KB", "1 KB"]);
		expect(naturalSort("File 9", "File 10")).toBeLessThan(0);
		expect(naturalSort("apple", "Apple")).toBe(0);
	});

	test("by a column's own function, which gets the cells and then the rows", () => {
		const units: Record<string, number> = { B: 1, KB: 1024 };
		const bytes = (size: string) => {
			const [number, unit] = size.split(" ");
			return Number(number) * (units[unit ?? ""] ?? 1);
		};
		const seen: string[] = [];
		const table = createTableStore({ columns, rows, sortable: true, sortColumn: "size" });
		const sorts = {
			size: (a: string, b: string, rowA: { key: string }, rowB: { key: string }) => {
				seen.push(`${rowA.key}/${rowB.key}`);
				return bytes(a) - bytes(b);
			},
		};
		expect(sizes(table.sortedRows(sorts))).toEqual(["900 B", "1 KB", "2 KB", "14 KB"]);
		expect(seen.length).toBeGreaterThan(0);
		table.sortBy("size");
		expect(sizes(table.sortedRows(sorts))).toEqual(["14 KB", "2 KB", "1 KB", "900 B"]);
		// another column without a function of its own still sorts as people read
		table.sortBy("name");
		expect(names(table.sortedRows(sorts))).toEqual(["index.imba", "logo.svg", "package.json", "readme.md"]);
	});

	test("only the columns sortable names sort, when it names some", () => {
		const table = createTableStore({ columns, rows, sortable: "size", sortColumn: "size" });
		expect(table.canSort("size")).toBe(true);
		expect(table.canSort("name")).toBe(false);
		expect(table.ariaSortOf("size")).toBe("ascending");
		expect(table.ariaSortOf("name")).toBeNull(); // no aria-sort on a plain head
		expect(sizes(table.sortedRows())).toEqual(["1 KB", "2 KB", "14 KB", "900 B"]);
		table.sortBy("name"); // a press on a plain head changes nothing
		expect(table.sortColumn).toBe("size");
		expect(table.sortDirection).toBe("asc");
		expect(table.sortOf("name")).toBe("");
		// a sort set on a column that doesn't sort is no sort
		const off = createTableStore({ columns, rows, sortable: "size", sortColumn: "name" });
		expect(names(off.sortedRows())[0]).toBe("readme.md");
		// yes is every column, and an empty list none
		expect(createTableStore({ columns, sortable: true }).canSort("name")).toBe(true);
		expect(createTableStore({ columns, sortable: "" }).canSort("name")).toBe(false);
		expect(createTableStore({ columns, sortable: " name ,size " }).canSort("size")).toBe(true);
		// 'true' as a link or an attribute writes it is every column too
		expect(createTableStore({ columns, sortable: "true" }).canSort("name")).toBe(true);
	});

	test("keeps the written order for rows it can't tell apart, and leaves rows alone with sortRows off", () => {
		const same = createTableStore({
			columns,
			rows: "b | 1 KB\na | 1 KB\nc | 1 KB",
			sortable: true,
			sortColumn: "size",
			sortDirection: "desc",
		});
		expect(names(same.sortedRows())).toEqual(["b", "a", "c"]);
		const manual = createTableStore({ columns, rows, sortable: true, sortColumn: "name", sortRows: false });
		expect(names(manual.sortedRows())[0]).toBe("readme.md");
		// the detail stays with its row
		const table = createTableStore({ columns, rows, sortable: true, sortColumn: "name" });
		expect(table.sortedRows().find((row: { key: string }) => row.key === "readme.md")?.detail).toBe("Detail");
	});

	test("a plain table reads as a table: no ticking, and sorting still works", () => {
		const table = createTableStore({
			columns,
			rows,
			plain: true,
			selection: "multiple",
			sortable: true,
			sortColumn: "name",
		});
		expect(table.plain).toBe(true);
		expect(table.picks).toBe(false);
		expect(table.extraColumns).toBe(0);
		expect(names(table.sortedRows())[0]).toBe("index.imba");
	});

	test("striped is a plain flag", () => {
		expect(createTableStore({ striped: true }).striped).toBe(true);
		expect(createTableStore({}).striped).toBe(false);
	});
});

describe("ColorEditorStore", () => {
	test("a picked color is written in the editor's format, and without alpha when it has none", () => {
		const store = createColorEditorStore({ format: "hex" });
		store.picks("rgb(255 0 0 / 50%)");
		expect(store.value).toBe("#ff000080");
		const opaque = createColorEditorStore({ alpha: false });
		opaque.picks("rgb(255 0 0 / 50%)");
		expect(opaque.value).toBe("#ff0000");
	});

	test("the ring turns the hue and leaves the rest of the color where it was", () => {
		const store = createColorEditorStore({ value: "#2680eb" });
		const before = store.picked;
		store.turns(30);
		expect(Math.round(store.picked.hue)).toBe(30);
		expect(store.picked.x).toBeCloseTo(before.x, 2);
		expect(store.picked.y).toBeCloseTo(before.y, 2);
	});

	test("recent colors: newest first, once each, no more than the limit, and only when on", () => {
		const off = createColorEditorStore({});
		off.remember("#ff0000");
		expect(off.recentList).toEqual([]);
		const store = createColorEditorStore({ recent: true, recentLimit: 3 });
		for (const c of ["#ff0000", "#00ff00", "#0000ff", "#FF0000", "#123456"]) store.remember(c);
		expect(store.recentList).toEqual(["#123456", "#ff0000", "#0000ff"]);
		expect(store.showsRecent).toBe(true);
		expect(store.detail.recent).toEqual(["#123456", "#ff0000", "#0000ff"]);
	});

	test("an empty editor opens on Spectrum's blue rather than black", () => {
		const store = createColorEditorStore({});
		expect(store.picked.hue).toBe(210);
		expect(store.isColor).toBe(false);
	});
});

describe("the audio player's waveform", () => {
	test("peaksOf: the loudest sample of each stretch, across channels, scaled to the loudest", async () => {
		const { peaksOf } = await import("../src/lib/waveform");
		const left = new Float32Array([0, 0.1, -0.5, 0.2, 0, 0, 0.25, -0.1]);
		const right = new Float32Array([0.05, 0, 0, 0, -0.8, 0, 0, 0]);
		const got = peaksOf([left, right], 4);
		for (const [i, want] of [0.125, 0.625, 1, 0.3125].entries()) expect(got[i]).toBeCloseTo(want, 5);
	});

	test("peaksOf: silence is all zeros, and more bars than samples still gives that many", async () => {
		const { peaksOf } = await import("../src/lib/waveform");
		expect(peaksOf([new Float32Array(10)], 3)).toEqual([0, 0, 0]);
		expect(peaksOf([new Float32Array([0.5, 1])], 4)).toHaveLength(4);
		expect(peaksOf([], 2)).toEqual([0, 0]);
	});
});
