"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { profile } from "@/data/profile";

const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    // Lock body scroll when menu is open
    useEffect(() => {
        document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileMenuOpen]);

    const isActive = (href: string) => href !== "/#about" && pathname.startsWith(href);

    return (
        <>
            {/* Fixed anchor: liquidGL attaches its canvas here. Avoid transforms on it. */}
            <motion.nav
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 md:pt-4 pointer-events-none"
                aria-label="Primary"
            >
                {/* Liquid glass pill */}
                <div
                    data-liquid-glass
                    className="glass-surface z-50 pointer-events-auto mx-auto max-w-6xl rounded-full h-14 md:h-16 pl-5 pr-2"
                >
                    <div className="glass-content h-full flex items-center justify-between gap-4">
                        {/* Logo */}
                        <Link href="/" className="text-xl md:text-2xl font-bold font-outfit shrink-0" onClick={() => setMobileMenuOpen(false)}>
                            <span className="text-white">Saud</span>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">.dev</span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-2 lg:gap-6">
                            <div className="flex items-center gap-1">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive(link.href)
                                            ? "text-white bg-white/10"
                                            : "text-gray-300 hover:text-white hover:bg-white/5"
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>

                            <a
                                href={profile.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/40 text-green-400 hover:bg-green-500/10 hover:border-green-400 transition-all text-sm font-medium"
                            >
                                <Phone size={14} />
                                {profile.phoneDisplay}
                            </a>

                            <a
                                href={profile.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-5 py-2.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-purple-500/40 transition-all flex items-center gap-2"
                            >
                                <Download size={16} />
                                Resume
                            </a>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden text-white p-3"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileMenuOpen}
                        >
                            <div className="w-6 h-6 flex flex-col justify-center items-end gap-1.5">
                                <motion.span
                                    animate={mobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                                    className="w-6 h-0.5 bg-white block"
                                />
                                <motion.span
                                    animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                                    className="w-4 h-0.5 bg-white block"
                                />
                                <motion.span
                                    animate={mobileMenuOpen ? { rotate: -45, y: -6, width: 24 } : { rotate: 0, y: 0, width: 16 }}
                                    className="w-full h-0.5 bg-white block"
                                />
                            </div>
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl md:hidden flex flex-col justify-center items-center"
                    >
                        <div className="flex flex-col items-center gap-8 w-full px-6">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + (index * 0.1) }}
                                    className="w-full max-w-xs text-center"
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block text-3xl font-outfit font-bold text-gray-300 hover:text-white hover:scale-105 transition-all"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="mt-8 flex flex-col items-center gap-4"
                            >
                                <a
                                    href={profile.whatsapp}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-2 px-8 py-4 rounded-full border border-green-500/50 text-green-400 text-lg font-semibold hover:bg-green-500/10 transition-colors"
                                >
                                    <Phone size={20} />
                                    {profile.phoneDisplay}
                                </a>
                                <a
                                    href={profile.resumeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-4 bg-white text-black text-lg font-bold rounded-full flex items-center gap-2 hover:bg-gray-200 transition-colors"
                                >
                                    Download Resume
                                    <Download size={20} />
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
