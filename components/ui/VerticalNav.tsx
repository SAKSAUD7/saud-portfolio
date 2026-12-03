"use client";

import { motion } from "framer-motion";
import { Home, User, Briefcase, Code, FolderOpen, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const navItems = [
    { icon: Home, label: "Home", href: "#home" },
    { icon: User, label: "About", href: "#about" },
    { icon: Briefcase, label: "Experience", href: "#experience" },
    { icon: Code, label: "Skills", href: "#skills" },
    { icon: FolderOpen, label: "Projects", href: "#projects" },
    { icon: Mail, label: "Contact", href: "/contact", isRoute: true },
];

export default function VerticalNav() {
    const [activeSection, setActiveSection] = useState("home");
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + window.innerHeight / 3;

            for (const item of navItems) {
                if (item.isRoute) continue;
                const element = document.getElementById(item.href.substring(1));
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(item.href.substring(1));
                        break;
                    }
                }
            }
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleClick = (href: string, isRoute?: boolean) => {
        if (isRoute) {
            router.push(href);
        } else {
            document.getElementById(href.substring(1))?.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            {/* Desktop dock (fixed anchor for the liquid glass canvas) */}
            <nav
                className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden md:block"
                aria-label="Sections"
            >
                <div data-liquid-glass className="glass-surface z-50 rounded-[28px] p-2.5">
                    <div className="glass-content flex flex-col gap-2">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeSection === item.href.substring(1);

                            return (
                                <motion.button
                                    key={item.href}
                                    onClick={() => handleClick(item.href, item.isRoute)}
                                    aria-label={item.label}
                                    aria-current={isActive ? "true" : undefined}
                                    className={`group relative w-11 h-11 rounded-2xl flex items-center justify-center transition-colors ${isActive
                                        ? "bg-gradient-to-br from-purple-500 to-blue-500 shadow-lg shadow-purple-500/40"
                                        : "hover:bg-white/10"
                                        }`}
                                    whileHover={{ scale: 1.08 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Icon
                                        size={19}
                                        className={isActive ? "text-white" : "text-gray-300 group-hover:text-white"}
                                    />

                                    {/* Tooltip */}
                                    <span className="absolute left-full ml-4 px-3 py-1.5 bg-black/90 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
                                        {item.label}
                                    </span>
                                </motion.button>
                            );
                        })}
                    </div>
                </div>
            </nav>

            {/* Mobile bottom tab bar */}
            <nav
                className="fixed bottom-3 inset-x-3 z-50 md:hidden"
                aria-label="Sections"
            >
                <div data-liquid-glass className="glass-surface z-50 rounded-3xl">
                    <div className="glass-content flex justify-around items-center px-2 py-2">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeSection === item.href.substring(1);

                            return (
                                <button
                                    key={item.href}
                                    onClick={() => handleClick(item.href, item.isRoute)}
                                    aria-current={isActive ? "true" : undefined}
                                    className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-2xl min-w-[48px] transition-colors ${isActive ? "text-white bg-white/10" : "text-gray-400"
                                        }`}
                                >
                                    <Icon size={19} />
                                    <span className="text-[10px] leading-tight">{item.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </nav>
        </>
    );
}
