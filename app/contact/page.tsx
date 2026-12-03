"use client";

import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import AmbientBackground from "@/components/fx/AmbientBackground";
import ContactForm from "@/components/ui/ContactForm";
import { Mail, MapPin, Phone, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";

export default function ContactPage() {
    return (
        <main className="relative isolate min-h-screen flex flex-col">
            <AmbientBackground variant="short" />
            <Navbar />

            <div className="flex-1 container mx-auto px-6 pt-32 pb-20">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <span className="text-purple-500 font-mono text-sm tracking-widest uppercase mb-4 block">Get in Touch</span>
                        <h1 className="text-5xl md:text-6xl font-bold font-outfit mb-6">Let&apos;s Work Together</h1>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            I&apos;m open to full-time Full Stack and Backend roles. If you&apos;re building scalable,
                            production-grade web applications, I&apos;d love to hear from you.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-2xl font-bold font-outfit mb-6">Send Me a Message</h2>
                            <ContactForm />
                        </div>

                        {/* Contact Information */}
                        <div>
                            <h2 className="text-2xl font-bold font-outfit mb-6">Contact Information</h2>
                            <div className="grid grid-cols-1 gap-6">
                                <a href={`mailto:${profile.email}`} className="group bg-[#111] p-6 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-all">
                                    <Mail className="text-purple-500 mb-3" />
                                    <h3 className="text-lg font-bold text-white mb-1">Email</h3>
                                    <p className="text-gray-400 group-hover:text-white transition-colors break-all">{profile.email}</p>
                                </a>

                                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="group bg-[#111] p-6 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all">
                                    <Linkedin className="text-blue-500 mb-3" />
                                    <h3 className="text-lg font-bold text-white mb-1">LinkedIn</h3>
                                    <p className="text-gray-400 group-hover:text-white transition-colors">Connect with me</p>
                                </a>

                                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group bg-[#111] p-6 rounded-2xl border border-white/5 hover:border-gray-400/30 transition-all">
                                    <Github className="text-gray-300 mb-3" />
                                    <h3 className="text-lg font-bold text-white mb-1">GitHub</h3>
                                    <p className="text-gray-400 group-hover:text-white transition-colors">github.com/SAKSAUD7</p>
                                </a>

                                <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="group bg-[#111] p-6 rounded-2xl border border-white/5 hover:border-green-500/30 transition-all">
                                    <Phone className="text-green-500 mb-3" />
                                    <h3 className="text-lg font-bold text-white mb-1">WhatsApp</h3>
                                    <p className="text-gray-400 group-hover:text-white transition-colors">{profile.phoneDisplay}</p>
                                </a>

                                <div className="bg-[#111] p-6 rounded-2xl border border-white/5">
                                    <MapPin className="text-red-500 mb-3" />
                                    <h3 className="text-lg font-bold text-white mb-1">Location</h3>
                                    <p className="text-gray-400">{profile.location} · Open to remote &amp; on-site roles</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
