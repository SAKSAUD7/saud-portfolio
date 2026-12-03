"use client";

/**
 * "Photo trail" showcase: moving the cursor across the stage leaves a
 * trail of real screenshots from every project. The project currently
 * shown is linked below the stage. Touch devices and reduced-motion users
 * get an auto-scrolling strip of linked screenshots instead.
 */

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MousePointer2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { projects } from "@/data/projects";

type Shot = { id: string; title: string; src: string };
type Trail = Shot & { key: number; x: number; y: number; rot: number };

const SHOTS: Shot[] = projects.map((p) => ({ id: p.id, title: p.title, src: p.images.main }));
const SPAWN_DISTANCE = 110; // px of cursor travel between images
const MAX_ALIVE = 7;
const LIFETIME = 1100; // ms

function Marquee() {
    // Skip any screenshot that fails to load so the strip never shows a gap.
    const [broken, setBroken] = useState<Set<string>>(() => new Set());
    const shots = SHOTS.filter((s) => !broken.has(s.src));
    const row = [...shots, ...shots]; // duplicated for a seamless loop
    return (
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max gap-4 animate-marquee hover:[animation-play-state:paused]">
                {row.map((s, i) => (
                    <Link
                        key={`${s.id}-${i}`}
                        href={`/projects/${s.id}`}
                        className="group relative block w-64 sm:w-80 shrink-0 overflow-hidden rounded-2xl border border-white/10"
                        tabIndex={i >= shots.length ? -1 : undefined}
                        aria-hidden={i >= shots.length ? true : undefined}
                    >
                        <div className="relative aspect-video">
                            <Image src={s.src} alt={s.title} fill sizes="320px" loading="lazy" className="object-cover" onError={() => setBroken((b) => new Set(b).add(s.src))} />
                        </div>
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-8 text-sm font-semibold text-white">
                            {s.title}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
}

function TrailStage() {
    const stage = useRef<HTMLDivElement>(null);
    const last = useRef<{ x: number; y: number } | null>(null);
    const index = useRef(0);
    const keyRef = useRef(0);
    const broken = useRef<Set<string>>(new Set());
    const [trail, setTrail] = useState<Trail[]>([]);
    const [current, setCurrent] = useState<Shot | null>(null);

    // Warm the cache once the section is near the viewport.
    useEffect(() => {
        const el = stage.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                SHOTS.forEach((s) => {
                    const img = new window.Image();
                    img.onerror = () => broken.current.add(s.src);
                    img.src = encodeURI(s.src);
                });
                io.disconnect();
            },
            { rootMargin: "400px" }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const spawn = useCallback((x: number, y: number) => {
        // next screenshot that loaded fine
        let shot = SHOTS[index.current % SHOTS.length];
        for (let tries = 0; broken.current.has(shot.src) && tries < SHOTS.length; tries++) {
            index.current += 1;
            shot = SHOTS[index.current % SHOTS.length];
        }
        index.current += 1;
        const key = ++keyRef.current;
        const rot = (Math.random() - 0.5) * 14;
        setCurrent(shot);
        setTrail((t) => [...t.slice(-(MAX_ALIVE - 1)), { ...shot, key, x, y, rot }]);
        window.setTimeout(() => setTrail((t) => t.filter((item) => item.key !== key)), LIFETIME);
    }, []);

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse" || !stage.current) return;
        const r = stage.current.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const prev = last.current;
        if (!prev || Math.hypot(x - prev.x, y - prev.y) > SPAWN_DISTANCE) {
            last.current = { x, y };
            spawn(x, y);
        }
    };

    return (
        <>
            <div
                ref={stage}
                onPointerMove={onMove}
                onPointerLeave={() => (last.current = null)}
                className="relative h-[460px] lg:h-[540px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]"
            >
                {/* hint */}
                <div
                    className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 text-center transition-opacity duration-500 ${trail.length ? "opacity-0" : "opacity-100"
                        }`}
                >
                    <MousePointer2 className="text-purple-400" size={28} />
                    <p className="font-outfit text-2xl md:text-3xl font-bold text-white/90">Move your cursor here</p>
                    <p className="text-sm text-gray-500">{SHOTS.length} projects, one sweep of the cursor</p>
                </div>

                <AnimatePresence>
                    {trail.map((t) => (
                        <motion.div
                            key={t.key}
                            initial={{ opacity: 0, scale: 0.6, rotate: t.rot * 2 }}
                            animate={{ opacity: 1, scale: 1, rotate: t.rot }}
                            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.35 } }}
                            transition={{ type: "spring", stiffness: 260, damping: 22 }}
                            className="pointer-events-none absolute w-64"
                            // centre on the cursor: w-64 = 16rem wide, 16:9 => 9rem tall
                            style={{ left: t.x, top: t.y, marginLeft: "-8rem", marginTop: "-4.5rem" }}
                        >
                            <div className="relative aspect-video overflow-hidden rounded-xl border border-white/20 shadow-2xl shadow-black/60">
                                <Image src={t.src} alt="" fill sizes="256px" className="object-cover" />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="mt-4 flex min-h-[2.5rem] items-center justify-between gap-4 text-sm">
                <span className="text-gray-500">Now showing</span>
                {current ? (
                    <Link
                        href={`/projects/${current.id}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-purple-300 transition-colors text-right"
                    >
                        {current.title} <ArrowUpRight size={16} />
                    </Link>
                ) : (
                    <span className="text-gray-600">—</span>
                )}
            </div>
        </>
    );
}

export default function PhotoTrail() {
    const [mode, setMode] = useState<"trail" | "marquee">("trail");

    useEffect(() => {
        const fine = window.matchMedia("(pointer: fine)");
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setMode(fine.matches && !reduced.matches ? "trail" : "marquee");
        update();
        fine.addEventListener("change", update);
        reduced.addEventListener("change", update);
        return () => {
            fine.removeEventListener("change", update);
            reduced.removeEventListener("change", update);
        };
    }, []);

    return (
        <section className="py-24" id="gallery" aria-labelledby="gallery-title">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
                    >
                        <div>
                            <h2 id="gallery-title" className="text-3xl md:text-5xl font-bold font-outfit mb-3">
                                From the <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Workshop</span>
                            </h2>
                            <p className="text-gray-400 max-w-xl">
                                Real screens from every project in this portfolio — booking engines, admin portals, marketplaces and SaaS dashboards.
                            </p>
                        </div>
                        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors shrink-0">
                            Browse all case studies <ArrowUpRight size={16} />
                        </Link>
                    </motion.div>

                    {mode === "trail" ? <TrailStage /> : <Marquee />}
                </div>
            </div>
        </section>
    );
}
