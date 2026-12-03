"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">

            {/* no z-index here: as a flex item it would create a stacking context
                below liquidGL's canvas and hide the glass badge's text */}
            <div className="container mx-auto px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Left Side - Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="order-2 lg:order-1"
                        >
                            {/* Name */}
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-outfit mb-4 leading-none"
                            >
                                <span className="text-white">SAUD</span>
                                <br />
                                <span className="text-white">ALI KHAN</span>
                            </motion.h1>

                            {/* Title */}
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-xl md:text-2xl text-gray-400 mb-4 font-light tracking-wide"
                            >
                                {profile.title}
                            </motion.p>

                            {/* Availability + location */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.35 }}
                                className="flex flex-wrap items-center gap-3 mb-8 text-sm"
                            >
                                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                                    </span>
                                    Open to opportunities
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-gray-500">
                                    <MapPin size={14} /> {profile.location}
                                </span>
                            </motion.div>

                            {/* Description */}
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="text-gray-400 text-base md:text-lg mb-10 max-w-xl leading-relaxed"
                            >
                                Full Stack Developer with {profile.yearsExperience} years building and running production web applications end to end.
                                Backend-strong across Python/Django, Node.js and Java/Spring Boot, with React/Next.js on the frontend and
                                PostgreSQL underneath — shipping booking platforms, marketplaces, an LMS and SaaS products on Azure and AWS.
                            </motion.p>

                            {/* CTA Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="flex flex-wrap gap-4 mb-10"
                            >
                                <Link
                                    href="/projects"
                                    className="px-8 py-4 bg-white text-black font-semibold rounded-md hover:bg-gray-200 transition-all flex items-center gap-2"
                                >
                                    View Projects
                                    <ArrowRight size={20} />
                                </Link>

                                <a
                                    href={profile.resumeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-md hover:bg-white/5 transition-all flex items-center gap-2"
                                >
                                    Download Resume
                                    <Download size={18} />
                                </a>
                            </motion.div>

                            {/* Social Links */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="flex gap-4"
                            >
                                <a
                                    href={profile.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 flex items-center justify-center border border-white/20 rounded-md hover:bg-white/5 hover:border-white/40 transition-all"
                                    aria-label="GitHub"
                                >
                                    <Github size={20} className="text-gray-400" />
                                </a>
                                <a
                                    href={profile.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 flex items-center justify-center border border-white/20 rounded-md hover:bg-white/5 hover:border-white/40 transition-all"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin size={20} className="text-gray-400" />
                                </a>
                                <a
                                    href={`mailto:${profile.email}`}
                                    className="w-10 h-10 flex items-center justify-center border border-white/20 rounded-md hover:bg-white/5 hover:border-white/40 transition-all"
                                    aria-label="Email"
                                >
                                    <Mail size={20} className="text-gray-400" />
                                </a>
                            </motion.div>
                        </motion.div>

                        {/* Right Side - Professional Photo */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="order-1 lg:order-2 flex justify-center lg:justify-end"
                        >
                            <div className="relative w-full max-w-md lg:max-w-lg">
                                {/* Photo container */}
                                <div id="hero-visual" className="relative aspect-[3/4] w-[85%] sm:w-[90%] md:w-full mx-auto overflow-hidden rounded-2xl md:rounded-3xl">
                                    <Image
                                        src={profile.profileImage}
                                        alt={`${profile.name} - ${profile.title}`}
                                        fill
                                        className="object-cover"
                                        priority
                                        quality={100}
                                    />

                                    {/* Liquid glass badge refracting the photo behind it */}
                                    <div
                                        data-liquid-glass="local"
                                        data-lg-snapshot="#hero-visual"
                                        data-lg-z="20"
                                        className="glass-surface z-20 absolute left-4 right-4 bottom-4 sm:left-6 sm:right-6 sm:bottom-6 rounded-2xl px-5 py-4"
                                    >
                                        <div className="glass-content flex items-center justify-between gap-4">
                                            <div>
                                                <p className="font-outfit text-2xl font-bold leading-none text-white">{profile.yearsExperience}</p>
                                                <p className="mt-1 text-xs uppercase tracking-wider text-white/70">Years shipping</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm font-semibold text-white">{profile.title}</p>
                                                <p className="mt-1 text-xs text-white/70">{profile.location}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
