"use client";

/**
 * "Follow text": a small glass label that trails the cursor (with spring
 * easing) while it is over the wrapped area. Mouse only - touch and pen
 * users just see the normal card.
 */

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";

interface FollowLabelProps {
    label: string;
    children: ReactNode;
    className?: string;
}

export default function FollowLabel({ label, children, className = "" }: FollowLabelProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(false);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 });
    const sy = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 });

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        if (!active) {
            // start at the cursor instead of flying in from the corner
            sx.jump(px);
            sy.jump(py);
            setActive(true);
        }
        x.set(px);
        y.set(py);
    };

    return (
        <div ref={ref} className={`relative ${className}`} onPointerMove={onMove} onPointerLeave={() => setActive(false)}>
            {children}
            <motion.div
                aria-hidden
                style={{ x: sx, y: sy }}
                className="pointer-events-none absolute left-0 top-0 z-10"
            >
                {/* centring lives on its own element: framer's inline transform would override it */}
                <div className="-translate-x-1/2 -translate-y-1/2">
                    <motion.span
                        initial={false}
                        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.6 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-semibold text-white shadow-xl backdrop-blur-md"
                    >
                        {label} <ArrowUpRight size={15} />
                    </motion.span>
                </div>
            </motion.div>
        </div>
    );
}
