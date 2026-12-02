"use client";

import { motion } from "framer-motion";
import SkillBar from "../ui/SkillBar";
import GlassCard from "../ui/GlassCard";

const skillCategories = [
    {
        title: "Languages",
        color: "purple" as const,
        skills: [
            { name: "Python", level: 92 },
            { name: "JavaScript", level: 92 },
            { name: "TypeScript", level: 88 },
            { name: "SQL", level: 88 },
            { name: "Java", level: 75 },
            { name: "Go", level: 65 },
            { name: "HTML5 / CSS3", level: 92 },
        ],
    },
    {
        title: "Backend",
        color: "cyan" as const,
        skills: [
            { name: "Django", level: 92 },
            { name: "Django REST Framework", level: 92 },
            { name: "Node.js / Express", level: 85 },
            { name: "Flask", level: 80 },
            { name: "FastAPI", level: 75 },
            { name: "Spring Boot", level: 70 },
            { name: "REST API Design", level: 92 },
        ],
    },
    {
        title: "Frontend",
        color: "blue" as const,
        skills: [
            { name: "React.js", level: 92 },
            { name: "Next.js", level: 88 },
            { name: "Tailwind CSS", level: 92 },
            { name: "Responsive UI", level: 90 },
            { name: "Framer Motion", level: 78 },
            { name: "React Native", level: 75 },
        ],
    },
    {
        title: "Data",
        color: "green" as const,
        skills: [
            { name: "PostgreSQL", level: 90 },
            { name: "Query Optimization", level: 85 },
            { name: "Data Modeling", level: 88 },
            { name: "MongoDB", level: 78 },
            { name: "MySQL / SQLite", level: 85 },
            { name: "Redis", level: 70 },
        ],
    },
    {
        title: "Cloud & DevOps",
        color: "purple" as const,
        skills: [
            { name: "Azure (App Service, SWA)", level: 85 },
            { name: "AWS (EC2, S3, Lambda)", level: 78 },
            { name: "Docker", level: 80 },
            { name: "Git / GitHub", level: 95 },
            { name: "CI/CD (GitHub Actions)", level: 80 },
            { name: "Vercel", level: 90 },
        ],
    },
    {
        title: "AI & Automation",
        color: "pink" as const,
        skills: [
            { name: "LLM API Integration", level: 85 },
            { name: "AI-Assisted Development", level: 90 },
            { name: "Web Scraping", level: 88 },
            { name: "Workflow Automation", level: 85 },
            { name: "Computer Vision (OpenCV)", level: 72 },
        ],
    },
    {
        title: "Security & Engineering",
        color: "cyan" as const,
        skills: [
            { name: "JWT / OAuth2", level: 88 },
            { name: "Role-Based Access (RBAC)", level: 90 },
            { name: "Production Troubleshooting", level: 88 },
            { name: "Technical SEO", level: 82 },
            { name: "SDLC Practices", level: 85 },
        ],
    },
    {
        title: "Testing & QA",
        color: "green" as const,
        skills: [
            { name: "API Testing (Postman)", level: 92 },
            { name: "Debugging & Validation", level: 90 },
            { name: "Data Integrity Checks", level: 90 },
            { name: "Web App Testing", level: 88 },
            { name: "Performance Profiling", level: 78 },
        ],
    },
];

export default function SkillsGrid() {
    return (
        <section className="py-20 bg-black" id="skills">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4">
                            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Skills</span>
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
                            Proficiency levels based on hands-on production experience.
                        </p>
                    </motion.div>

                    {/* Skills Grid - 8 categories: 1 / 2 / 4 columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                        {skillCategories.map((category, categoryIndex) => (
                            <motion.div
                                key={category.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: categoryIndex * 0.1 }}
                            >
                                <GlassCard className="p-6 h-full" hover>
                                    <h3 className="text-xl font-bold font-outfit mb-4 text-white border-b border-white/5 pb-2">
                                        {category.title}
                                    </h3>
                                    <div className="space-y-3">
                                        {category.skills.map((skill, skillIndex) => (
                                            <SkillBar
                                                key={skill.name}
                                                name={skill.name}
                                                level={skill.level}
                                                color={category.color}
                                                delay={categoryIndex * 0.1 + skillIndex * 0.05}
                                            />
                                        ))}
                                    </div>
                                </GlassCard>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
