import Navbar from "@/components/ui/Navbar";
import VerticalNav from "@/components/ui/VerticalNav";
import Hero from "@/components/ui/Hero";
import StatsCards from "@/components/ui/StatsCards";
import ProjectGrid from "@/components/sections/ProjectGrid";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import SkillsGrid from "@/components/sections/SkillsGrid";
import TechnicalAreas from "@/components/sections/TechnicalAreas";
import Certifications from "@/components/sections/Certifications";
import Footer from "@/components/ui/Footer";
import AmbientBackground from "@/components/fx/AmbientBackground";
import PourText from "@/components/fx/PourText";
import PhotoTrail from "@/components/sections/PhotoTrail";
import { Download, Mail, MapPin, Phone, Linkedin, Github } from "lucide-react";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative min-h-screen pb-24 md:pb-0">
      {/* main is deliberately not `isolate`: the hero glass badge must stack above liquidGL's canvas */}
      <AmbientBackground />
      <Navbar />
      <VerticalNav />
      <Hero />

      {/* About Section */}
      <section className="py-24" id="about">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            {/* Pour scroll statement */}
            <PourText
              className="font-outfit text-3xl md:text-5xl font-bold leading-tight mb-20 max-w-4xl"
              text="I design, build and ship production web apps end to end, from REST APIs and secure auth to cloud deployments and the interfaces people use every day."
              highlight={["production", "secure", "cloud", "interfaces"]}
            />

            {/* Stats Cards */}
            <StatsCards />

            <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16">
              <div className="flex-1">
                <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-6">About Me</h2>
                <h3 className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 font-medium mb-6">
                  Full Stack Developer
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg mb-6">
                  Full Stack Developer with <span className="text-white font-semibold">{profile.yearsExperience} years</span> of experience designing, building, and
                  maintaining production web applications end to end. Currently at <span className="text-purple-400 font-semibold">ARN &amp; Co</span>, previously
                  a Backend Developer at <span className="text-purple-400 font-semibold">The Metakey</span>.
                </p>
                <p className="text-gray-300 leading-relaxed text-lg mb-6">
                  Backend-strong across <span className="text-white font-semibold">Python/Django, Node.js, and Java/Spring Boot</span>, with React/Next.js on the
                  frontend and PostgreSQL under the hood. I&apos;ve shipped booking platforms, marketplaces, an LMS, and SaaS products — owning REST API design,
                  authentication/RBAC, cloud deployment on <span className="text-white font-semibold">Azure and AWS</span>, and production troubleshooting.
                </p>
                <p className="text-gray-300 leading-relaxed text-lg mb-8">
                  Comfortable integrating <span className="text-white font-semibold">AI/LLM APIs</span> and automating operational workflows, and working across
                  the full SDLC with cross-functional teams to deliver <span className="text-white font-semibold">secure, scalable applications</span>.
                </p>

                <div className="flex flex-wrap gap-6 text-gray-400 text-sm mb-8">
                  <span className="flex items-center gap-2"><MapPin size={16} className="text-purple-400" /> {profile.location}</span>
                  <a href={`mailto:${profile.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                    <Mail size={16} className="text-purple-400" /> {profile.email}
                  </a>
                  <a href={profile.phoneHref} className="flex items-center gap-2 hover:text-white transition-colors">
                    <Phone size={16} className="text-purple-400" /> {profile.phoneDisplay}
                  </a>
                </div>

                <div className="flex flex-wrap gap-4">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600/20 border border-blue-500/30 text-white rounded-full hover:bg-blue-600/30 transition-colors text-sm"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-600/20 border border-gray-500/30 text-white rounded-full hover:bg-gray-600/30 transition-colors text-sm"
                  >
                    <Github size={16} /> GitHub
                  </a>
                </div>
              </div>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-6 py-3 bg-white text-black font-semibold rounded-full flex items-center gap-2 hover:bg-gray-200 transition-colors"
              >
                Download Resume <Download size={18} />
              </a>
            </div>

            {/* Education */}
            <div className="bg-white/[0.03] backdrop-blur-sm border border-white/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold font-outfit mb-6">Education</h3>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">B.E. – Information Science &amp; Engineering</h4>
                <p className="text-purple-400 mb-2">HKBK College of Engineering, Bengaluru</p>
                <p className="text-gray-500 text-sm mb-1">Visvesvaraya Technological University (VTU)</p>
                <p className="text-gray-500 text-sm">2018 – 2022</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Areas */}
      <TechnicalAreas />

      {/* Experience Timeline */}
      <section className="py-24" id="experience">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-12">Professional Experience</h2>
            <ExperienceTimeline />
          </div>
        </div>
      </section>

      {/* Skills */}
      <SkillsGrid />

      {/* Projects */}
      <ProjectGrid />

      {/* Photo trail showcase */}
      <PhotoTrail />

      {/* Certifications */}
      <Certifications />

      {/* Contact/Footer */}
      <Footer />
    </main>
  );
}
