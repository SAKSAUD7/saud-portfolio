"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";

const experience = [
    {
        company: "ARN & Co",
        role: "Full Stack Developer",
        period: "Feb 2025 – Present",
        location: "Bengaluru, India",
        points: [
            "Design, develop, and maintain production full-stack web applications with a backend-first focus using Django/DRF and Next.js.",
            "Build REST APIs powering booking systems, CMS modules, internal tools, and workflow-driven applications.",
            "Design PostgreSQL schemas and optimize queries; implement transaction-safe workflows with data-integrity checks.",
            "Implement authentication and authorization (JWT/OAuth2, RBAC) across services.",
            "Deploy and troubleshoot applications on Microsoft Azure; own production debugging end to end.",
            "Drive API quality with Postman-based testing, validation, and response optimization across the SDLC."
        ],
        tech: ["Django", "DRF", "Next.js", "PostgreSQL", "Azure", "JWT / OAuth2", "RBAC"]
    },
    {
        company: "The Metakey",
        role: "Backend Developer",
        period: "May 2023 – Sep 2025",
        location: "Remote",
        points: [
            "Developed backend systems and scalable REST APIs for interactive and digital-asset platforms using Django.",
            "Integrated third-party APIs and external data providers, owning validation, debugging, and response optimization.",
            "Built backend services for game-related platforms; collaborated with frontend engineers on end-to-end delivery.",
            "Implemented web scraping and structured data-extraction pipelines for large datasets."
        ],
        tech: ["Django", "Python", "Node.js", "REST APIs", "OpenSea API", "Docker", "Web Scraping"]
    },
    {
        company: "AiRobosoft",
        role: "AI / ML Intern",
        period: "Sep 2021 – Nov 2021",
        location: "Bengaluru, India",
        points: [
            "Built a real-time driver drowsiness detection system in Python using computer vision (OpenCV, Eye Aspect Ratio).",
            "Developed a desktop AI voice assistant for task automation, gaining hands-on ML/automation exposure.",
        ],
        tech: ["Python", "OpenCV", "Computer Vision"]
    }
];

export default function ExperienceTimeline() {
    return (
        <div className="space-y-12 relative border-l border-white/10 ml-3 md:ml-6 pl-8 md:pl-12 py-4">
            {experience.map((item, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                >
                    {/* Dot */}
                    <div className="absolute -left-[41px] md:-left-[59px] top-1 w-5 h-5 rounded-full bg-black border border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]" />

                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold font-outfit text-white">{item.role}</h3>
                        <span className="hidden sm:block text-gray-600">•</span>
                        <span className="text-lg text-purple-400 font-medium">{item.company}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 mb-4 font-mono">
                        <span className="flex items-center gap-2">
                            <Calendar size={14} />
                            {item.period}
                        </span>
                        <span className="flex items-center gap-2">
                            <MapPin size={14} />
                            {item.location}
                        </span>
                    </div>

                    <ul className="text-gray-400 leading-relaxed mb-4 max-w-2xl list-disc pl-5 space-y-2">
                        {item.points.map((point, i) => (
                            <li key={i}>{point}</li>
                        ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                        {item.tech.map(t => (
                            <span key={t} className="text-xs px-2 py-1 bg-white/5 rounded text-gray-500 border border-white/5">
                                {t}
                            </span>
                        ))}
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
