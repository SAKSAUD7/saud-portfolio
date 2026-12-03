import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowLeft, FolderOpen } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import AmbientBackground from "@/components/fx/AmbientBackground";

export const metadata = { title: "Page not found" };

/* "Glass shatter": a glass pane cracks, then falls away in shards. */

const COLS = 4;
const ROWS = 3;
// deterministic pseudo-random (same on server and client)
const rand = (n: number) => {
    const x = Math.sin(n * 12.9898) * 43758.5453;
    return x - Math.floor(x);
};

type Pt = [number, number];
// jittered grid points so the cracks look natural
const point = (c: number, r: number): Pt => {
    const edge = c === 0 || r === 0 || c === COLS || r === ROWS;
    const jx = edge ? 0 : (rand(c * 7 + r * 13) - 0.5) * 14;
    const jy = edge ? 0 : (rand(c * 11 + r * 5) - 0.5) * 16;
    return [(c / COLS) * 100 + jx, (r / ROWS) * 100 + jy];
};

const shards: { pts: Pt[]; i: number }[] = [];
for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
        const a = point(c, r), b = point(c + 1, r), d = point(c + 1, r + 1), e = point(c, r + 1);
        const flip = (c + r) % 2 === 0;
        shards.push({ pts: flip ? [a, b, d] : [a, b, e], i: shards.length });
        shards.push({ pts: flip ? [a, d, e] : [b, d, e], i: shards.length });
    }
}

function shardStyle(pts: Pt[], i: number): CSSProperties {
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
    const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    return {
        clipPath: `polygon(${pts.map(([x, y]) => `${x}% ${y}%`).join(",")})`,
        transformOrigin: `${cx}% ${cy}%`,
        ["--dx" as string]: `${(cx - 50) * 3 + (rand(i) - 0.5) * 80}px`,
        ["--dy" as string]: `${300 + rand(i + 3) * 400}px`,
        ["--rot" as string]: `${(rand(i + 9) - 0.5) * 160}deg`,
        animation: `shard-fall 1.3s cubic-bezier(0.55, 0, 0.8, 0.4) ${1.1 + rand(i + 1) * 0.35}s forwards`,
    };
}

export default function NotFound() {
    return (
        <main className="relative isolate min-h-screen flex flex-col">
            <AmbientBackground variant="short" />
            <Navbar />

            <div className="flex-1 flex items-center justify-center px-6 pt-32 pb-20">
                <div className="relative w-full max-w-2xl">
                    {/* Revealed content */}
                    <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] px-8 py-16 text-center">
                        <p className="font-outfit text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-purple-400 via-blue-400 to-cyan-400">
                            404
                        </p>
                        <h1 className="mt-4 text-2xl md:text-3xl font-bold font-outfit">This page shattered.</h1>
                        <p className="mt-3 text-gray-400">The link may be broken or the page may have moved.</p>
                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black hover:bg-gray-200 transition-colors">
                                <ArrowLeft size={18} /> Back home
                            </Link>
                            <Link href="/projects" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white hover:bg-white/5 transition-colors">
                                <FolderOpen size={18} /> View projects
                            </Link>
                        </div>
                    </div>

                    {/* Glass pane that shatters (decorative) */}
                    <div aria-hidden className="shatter pointer-events-none absolute inset-0">
                        {shards.map(({ pts, i }) => (
                            <div
                                key={i}
                                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/[0.16] to-white/[0.05] backdrop-blur-md"
                                style={shardStyle(pts, i)}
                            />
                        ))}
                        {/* crack lines appear just before the fall */}
                        <svg className="shatter-cracks absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            {shards.map(({ pts, i }) => (
                                <polygon
                                    key={i}
                                    points={pts.map(([x, y]) => `${x},${y}`).join(" ")}
                                    fill="none"
                                    stroke="rgba(255,255,255,0.55)"
                                    strokeWidth="0.25"
                                    vectorEffect="non-scaling-stroke"
                                />
                            ))}
                        </svg>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
