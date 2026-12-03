"use client";

import { ReactNode, useRef, type PointerEvent } from "react";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
}

/**
 * Frosted card. With `hover`, it gets the "flashlight" effect: a soft light
 * and lit border that follow the cursor (CSS variables only - no re-renders).
 */
export default function GlassCard({ children, className = "", hover = false }: GlassCardProps) {
    const ref = useRef<HTMLDivElement>(null);

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
        ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
        ref.current.style.setProperty("--light", "1");
    };
    const onLeave = () => ref.current?.style.setProperty("--light", "0");

    return (
        <div
            ref={ref}
            onPointerMove={hover ? onMove : undefined}
            onPointerLeave={hover ? onLeave : undefined}
            className={`
        relative
        bg-[#0A0A0A]/60
        backdrop-blur-xl
        border border-white/10
        rounded-2xl
        shadow-2xl
        ${hover ? "flashlight hover:shadow-purple-500/10 transition-shadow duration-300" : ""}
        ${className}
      `}
        >
            {children}
        </div>
    );
}
