"use client";

/**
 * "Pour scroll" text: words fill from dim to bright, one after another, as
 * the paragraph scrolls through the viewport - like liquid being poured
 * into the sentence. Highlighted words fill with the brand gradient.
 * Fully filled before it reaches the top of the screen, so it is always
 * complete when it slides under the glass navbar.
 */

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

interface PourTextProps {
    text: string;
    /** Words (without punctuation) to render with the gradient */
    highlight?: string[];
    className?: string;
}

function Word({
    word,
    progress,
    range,
    highlighted,
}: {
    word: string;
    progress: MotionValue<number>;
    range: [number, number];
    highlighted: boolean;
}) {
    const opacity = useTransform(progress, range, [0.15, 1]);
    return (
        <span className="relative inline-block mr-[0.25em]">
            <motion.span
                style={{ opacity }}
                className={highlighted ? "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400" : "text-white"}
            >
                {word}
            </motion.span>
        </span>
    );
}

export default function PourText({ text, highlight = [], className = "" }: PourTextProps) {
    const ref = useRef<HTMLParagraphElement>(null);
    // Opacity-only (no movement), so it is safe with prefers-reduced-motion.
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.3"] });
    const words = text.split(" ");
    const marked = new Set(highlight.map((w) => w.toLowerCase()));
    const isMarked = (w: string) => marked.has(w.replace(/[^\p{L}\p{N}/.+-]/gu, "").toLowerCase());

    return (
        <p ref={ref} className={className}>
            <span className="sr-only">{text}</span>
            <span aria-hidden>
                {words.map((w, i) => {
                    const start = i / words.length;
                    return (
                        <Word
                            key={i}
                            word={w}
                            progress={scrollYProgress}
                            range={[start, Math.min(1, start + 1.5 / words.length)]}
                            highlighted={isMarked(w)}
                        />
                    );
                })}
            </span>
        </p>
    );
}
