"use client";

// Core build: no session recorder, keeps the bundle light.
import mixpanel, { type Config } from "mixpanel-browser/dist/mixpanel-core.cjs.js";
import { useEffect } from "react";
import { APP_URL, MIXPANEL_TOKEN } from "@/lib/config";

/** Every landing event carries this, so it can be split from the app's own events. */
const SOURCE = { source: "landing" } as const;

const DEV = process.env.NODE_ENV !== "production";
const ENABLED = !DEV || process.env.NEXT_PUBLIC_ANALYTICS_IN_DEV === "true";

function track(event: string, props: Record<string, unknown> = {}) {
	if (!ENABLED) return;
	try {
		mixpanel.track(event, props);
	} catch (error) {
		console.error("[analytics]", error);
	}
}

/** Where on the page a link sits: the section id, or footer. */
function placement(el: Element): string {
	if (el.closest("footer")) return "footer";
	if (el.closest("#intro")) return "intro";
	return el.closest("section[id]")?.id ?? "page";
}

/**
 * Landing analytics: page open, the first screen (the scroll intro) passed,
 * clicks on Open app, and every other link.
 */
export function Analytics() {
	useEffect(() => {
		if (!ENABLED) return;
		mixpanel.init(MIXPANEL_TOKEN, {
			api_host: "https://api-eu.mixpanel.com",
			debug: DEV,
			stop_utm_persistence: true,
			autocapture: { pageview: false, click: false },
		} as Partial<Config>);
		// Super properties: stamped on every event, Mixpanel's own autocapture included.
		mixpanel.register({ ...SOURCE, dev: DEV });
		track("Landing opened", { referrer: document.referrer || null });

		// The intro is pinned while it plays; the first section only scrolls in
		// once it is over, so that moment is "first screen passed".
		const started = Date.now();
		const first = document.getElementById("queue") ?? document.getElementById("content");
		let observer: IntersectionObserver | null = null;
		if (first) {
			observer = new IntersectionObserver(
				(entries) => {
					if (!entries.some((e) => e.isIntersecting)) return;
					track("Landing first screen passed", { seconds: Math.round((Date.now() - started) / 1000) });
					observer?.disconnect();
				},
				{ threshold: 0.25 },
			);
			observer.observe(first);
		}

		const onClick = (e: MouseEvent) => {
			const a = (e.target as Element | null)?.closest?.("a[href]");
			if (!(a instanceof HTMLAnchorElement)) return;
			const href = a.getAttribute("href") ?? "";
			const where = placement(a);
			const label = (a.getAttribute("aria-label") || a.textContent || "").trim().slice(0, 60);

			if (href.startsWith(APP_URL)) {
				track("Landing open app clicked", { placement: where, label });
			} else {
				track("Landing link clicked", {
					placement: where,
					label,
					href,
					external: /^https?:/.test(href),
				});
			}
		};
		// Capture phase: the click is recorded even when the link opens a new tab.
		document.addEventListener("click", onClick, true);

		return () => {
			observer?.disconnect();
			document.removeEventListener("click", onClick, true);
		};
	}, []);

	return null;
}
