// Stops an Enter that belongs to an input method from sending the message.
//
// The composer ignores Enter while `isComposing` is true, but two common cases still arrive as a plain Enter:
// Safari's key that ends a composition reports keyCode 229 with `isComposing` false, and some input methods end the
// composition just before the Enter keydown itself. Watching `keydown` on `window` in the capture phase sees the
// press before the composer does; an Enter that is the input method's is stopped there (and, right after a
// composition ended, its default also cancelled so it adds no line break).
import { defineFacet } from "@earendil-works/pi-roam/v1";

/** `keyCode` Safari gives the key that ends a composition, with `isComposing` false. */
const INPUT_METHOD_KEY = 229;

/** How long after a composition ended its Enter still counts as the input method's (ms). */
const COMPOSITION_GRACE_MS = 50;

/** Set on `window` once the guard is installed, so a reloaded facet adds no second one. */
const INSTALLED = "local.ime-enter-fix.installed";

function install(): void {
	const w = window as unknown as Record<string, unknown>;
	if (w[INSTALLED] === true) return;
	w[INSTALLED] = true;
	let composing = false;
	let composedAt = Number.NEGATIVE_INFINITY;
	window.addEventListener(
		"compositionstart",
		() => {
			composing = true;
		},
		true,
	);
	window.addEventListener(
		"compositionend",
		() => {
			composing = false;
			composedAt = performance.now();
		},
		true,
	);
	window.addEventListener(
		"keydown",
		(event) => {
			if (event.key !== "Enter" && event.keyCode !== INPUT_METHOD_KEY) return;
			const target = event.target;
			if (!(target instanceof Element) || target.closest("[data-message]") === null) return;
			if (event.isComposing || composing || event.keyCode === INPUT_METHOD_KEY) {
				event.stopImmediatePropagation();
				return;
			}
			if (performance.now() - composedAt < COMPOSITION_GRACE_MS) {
				event.preventDefault();
				event.stopImmediatePropagation();
			}
		},
		true,
	);
}

export default defineFacet(() => {
	install();
});
