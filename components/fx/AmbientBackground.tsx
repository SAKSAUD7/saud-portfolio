/**
 * "Sunset scroll" ambient background.
 *
 * Soft colour fields placed down the full page height: violet at the top,
 * through blue and teal, to a warm amber near the footer - so the page
 * glows like a sunset as you scroll. It is deliberately static (no scroll
 * listeners): liquidGL refracts a snapshot of the page, and a static
 * background keeps that snapshot accurate while giving the glass real
 * colour to bend.
 *
 * Render it as the first child of a `relative` container (add `isolate`
 * unless the page has a local liquid-glass lens, which must stack above
 * liquidGL's body-level canvas).
 */

type Glow = { top: string; left: string; size: number; color: string };

const PAGE_GLOWS: Glow[] = [
    { top: "-4%", left: "70%", size: 900, color: "rgba(124, 58, 237, 0.30)" }, // violet
    { top: "4%", left: "-10%", size: 700, color: "rgba(59, 130, 246, 0.20)" }, // blue
    { top: "18%", left: "75%", size: 800, color: "rgba(99, 102, 241, 0.18)" }, // indigo
    { top: "33%", left: "-5%", size: 850, color: "rgba(6, 182, 212, 0.15)" }, // cyan
    { top: "48%", left: "70%", size: 900, color: "rgba(20, 184, 166, 0.13)" }, // teal
    { top: "62%", left: "5%", size: 850, color: "rgba(217, 70, 239, 0.14)" }, // magenta
    { top: "76%", left: "65%", size: 900, color: "rgba(244, 63, 94, 0.14)" }, // rose
    { top: "88%", left: "10%", size: 1000, color: "rgba(249, 115, 22, 0.16)" }, // sunset orange
    { top: "95%", left: "60%", size: 800, color: "rgba(245, 158, 11, 0.14)" }, // amber
];

const SHORT_GLOWS: Glow[] = [
    { top: "-10%", left: "65%", size: 800, color: "rgba(124, 58, 237, 0.28)" },
    { top: "20%", left: "-10%", size: 700, color: "rgba(59, 130, 246, 0.18)" },
    { top: "55%", left: "70%", size: 800, color: "rgba(6, 182, 212, 0.14)" },
    { top: "85%", left: "10%", size: 850, color: "rgba(249, 115, 22, 0.14)" },
];

export default function AmbientBackground({ variant = "page" }: { variant?: "page" | "short" }) {
    const glows = variant === "page" ? PAGE_GLOWS : SHORT_GLOWS;

    return (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            {glows.map((g, i) => (
                <div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                        top: g.top,
                        left: g.left,
                        width: g.size,
                        height: g.size,
                        transform: "translate(-25%, -25%)",
                        background: `radial-gradient(closest-side, ${g.color}, transparent)`,
                    }}
                />
            ))}
            {/* fine grid for depth */}
            <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
                    backgroundSize: "64px 64px",
                    maskImage: "linear-gradient(to bottom, black, transparent 30%, transparent 70%, black)",
                    WebkitMaskImage: "linear-gradient(to bottom, black, transparent 30%, transparent 70%, black)",
                }}
            />
        </div>
    );
}
