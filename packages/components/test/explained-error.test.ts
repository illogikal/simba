import { describe, expect, test } from "bun:test";
import { createButtonStore, isExplainedError, isQuietError, namedError } from "../src/components/button/button.imba";

// An app that has already told the reader what went wrong (under a field, in an alert) marks the
// error `explained`: the button still shows the failure, and the Button tag doesn't pass the
// error on to the console as well (button.imba, runAction).
describe("explained errors", () => {
	test("namedError puts `extra` on the error", () => {
		const error: any = namedError("FormError", "invalid", { explained: true });
		expect(error.name).toBe("FormError");
		expect(error.message).toBe("invalid");
		expect(isExplainedError(error)).toBe(true);
		expect(isExplainedError(namedError("FormError", "invalid"))).toBe(false);
		expect(isExplainedError(null)).toBe(false);
	});

	test("an explained error still shows as a failure, unlike a quiet one", async () => {
		const store: any = createButtonStore({ label: "Save", errorLabel: "Check the form", errorDuration: 0 });
		const explained = namedError("FormError", "invalid", { explained: true });
		expect(isQuietError(explained)).toBe(false);
		await expect(
			store.run(() => {
				throw explained;
			}),
		).rejects.toBe(explained);
		expect(store.failed).toBe(true);
		expect(store.shownLabel).toBe("Check the form");

		const quiet = namedError("ValidationError", "invalid");
		await expect(
			store.run(() => {
				throw quiet;
			}),
		).rejects.toBe(quiet);
		expect(store.failed).toBe(false); // back to normal
	});
});
