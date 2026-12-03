"use client";

/**
 * Turns every visible [data-liquid-glass] element into real refracting glass
 * using liquidGL (WebGPU -> WebGL2 -> WebGL1). Mounted once in the root layout.
 *
 * - Loaded lazily, browser-only, after the page has finished loading.
 * - Re-initialised on route changes and on the md breakpoint (mobile/desktop
 *   navs differ).
 * - liquidGL refracts a *static snapshot* of the page. Sections fade in on
 *   scroll, so we recapture when the visitor reaches content not seen at the
 *   last capture (never continuously - a capture costs ~0.5s on this page).
 * - Skipped on Safari/iOS (unstable with wide lenses per the liquidGL docs),
 *   for prefers-reduced-motion, and for data-saver. Those visitors keep the
 *   frosted CSS look from .glass-surface.
 *
 * Elements may opt into a smaller snapshot (cheaper, e.g. a lens over a photo)
 * with data-liquid-glass="local" + data-lg-snapshot="#selector".
 */

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { LiquidGLLens, LiquidGLOptions } from "liquid-gl";

const ACTIVE_ATTR = "data-lg-active";

const GLASS: Omit<LiquidGLOptions, "target"> = {
    refraction: 0.012,
    bevelDepth: 0.07,
    bevelWidth: 0.2,
    frost: 1.5,
    shadow: true,
    specular: true,
    reveal: "fade",
    tint: "rgba(8, 8, 20, 0.45)",
    // "Pond ripple": the glass ripples under the pointer
    interaction: "fluid",
    interactionStrength: 0.35,
    interactionRadius: 0.3,
    interactionViscosity: 0.7,
};

function unsupported(): boolean {
    const ua = navigator.userAgent;
    const iOS = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    const safari = /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(ua);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    return iOS || safari || reducedMotion || saveData;
}

const visible = (el: Element) => el.getClientRects().length > 0;
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
const pageLoaded = () =>
    document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((r) => window.addEventListener("load", () => r(), { once: true }));

export default function LiquidGlassManager() {
    const pathname = usePathname();

    useEffect(() => {
        if (unsupported()) return;

        let cancelled = false;
        let generation = 0; // guards against overlapping inits (breakpoint flips)
        let lenses: LiquidGLLens[] = [];
        let captureTimer: ReturnType<typeof setTimeout> | undefined;
        // Scroll range already captured vs. range the visitor has seen.
        let captured = { top: 0, bottom: 0 };
        let seen = { top: 0, bottom: 0 };

        const destroy = () => {
            lenses.forEach((lens) => {
                try {
                    lens.destroy();
                } catch {
                    /* element may already be detached */
                }
            });
            lenses = [];
            document.querySelectorAll(`[${ACTIVE_ATTR}]`).forEach((el) => el.removeAttribute(ACTIVE_ATTR));
            document.documentElement.classList.remove("lg-on");
        };

        const recapture = () => {
            const renderers = new Set(lenses.map((l) => l.renderer).filter(Boolean));
            renderers.forEach((r) => r?.captureSnapshot().catch(() => undefined));
        };

        const onScroll = () => {
            const top = window.scrollY;
            const bottom = top + window.innerHeight;
            seen = { top: Math.min(seen.top, top), bottom: Math.max(seen.bottom, bottom) };
            clearTimeout(captureTimer);
            // Wait for scrolling to stop and scroll-reveal animations to finish.
            captureTimer = setTimeout(() => {
                if (seen.top < captured.top - 200 || seen.bottom > captured.bottom + 200) {
                    captured = { ...seen };
                    recapture();
                }
            }, 1000);
        };

        const init = async () => {
            const gen = ++generation;
            const stale = () => cancelled || gen !== generation;
            await pageLoaded();
            await document.fonts?.ready;
            await delay(600); // let entrance animations settle before the first snapshot
            if (stale()) return;

            const liquidGL = (await import("liquid-gl")).default;
            if (stale() || typeof liquidGL !== "function") return;

            const all = Array.from(document.querySelectorAll<HTMLElement>("[data-liquid-glass]")).filter(visible);
            if (!all.length) return;

            const markReady = () => {
                if (!cancelled) document.documentElement.classList.add("lg-on");
            };
            const collect = (result: LiquidGLLens | LiquidGLLens[] | undefined) => {
                if (result) lenses.push(...(Array.isArray(result) ? result : [result]));
            };

            try {
                // Page-wide lenses (navbar, dock...) refract the whole page.
                const pageLenses = all.filter((el) => el.dataset.liquidGlass !== "local");
                if (pageLenses.length) {
                    pageLenses.forEach((el) => el.setAttribute(ACTIVE_ATTR, "page"));
                    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
                    collect(
                        liquidGL({
                            ...GLASS,
                            target: `[${ACTIVE_ATTR}="page"]`,
                            snapshot: "body",
                            resolution: isDesktop ? 1.5 : 1,
                            zIndex: 50,
                            on: { init: markReady },
                        })
                    );
                }

                // Local lenses refract only their own snapshot element (cheap).
                all.filter((el) => el.dataset.liquidGlass === "local").forEach((el, i) => {
                    const snapshot = el.dataset.lgSnapshot;
                    if (!snapshot || !document.querySelector(snapshot)) return;
                    const key = `local-${i}`;
                    el.setAttribute(ACTIVE_ATTR, key);
                    collect(
                        liquidGL({
                            ...GLASS,
                            target: `[${ACTIVE_ATTR}="${key}"]`,
                            snapshot,
                            resolution: 1.5,
                            zIndex: Number(el.dataset.lgZ ?? 20),
                            tint: "rgba(10, 10, 25, 0.2)",
                            // keep the badge text as real DOM above the canvas
                            // (liquidGL's painted copy of it rendered blank)
                            content: false,
                            on: { init: markReady },
                        })
                    );
                });
            } catch (err) {
                console.warn("liquidGL failed to initialise; using CSS glass instead.", err);
                destroy();
                return;
            }

            const top = window.scrollY;
            captured = seen = { top, bottom: top + window.innerHeight };
            window.addEventListener("scroll", onScroll, { passive: true });
        };

        // Desktop and mobile show different navs; rebuild when crossing md.
        const mq = window.matchMedia("(min-width: 768px)");
        const onBreakpoint = () => {
            window.removeEventListener("scroll", onScroll);
            destroy();
            void init();
        };
        mq.addEventListener("change", onBreakpoint);

        void init();

        return () => {
            cancelled = true;
            clearTimeout(captureTimer);
            mq.removeEventListener("change", onBreakpoint);
            window.removeEventListener("scroll", onScroll);
            destroy();
        };
    }, [pathname]);

    return null;
}
