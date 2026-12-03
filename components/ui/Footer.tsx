import { profile } from "@/data/profile";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black/40 backdrop-blur-sm py-12 mt-20" id="contact">
            <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
                <div>
                    <h2 className="text-2xl font-bold font-outfit">{profile.name}</h2>
                    <p className="text-gray-400 text-sm mt-2">{profile.title} · {profile.location}</p>
                </div>

                <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                    <a href={`mailto:${profile.email}`} className="hover:text-white transition-colors">Email</a>
                    <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
                    <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Resume</a>
                </div>

                <p className="text-xs text-gray-600">
                    © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind.
                </p>
            </div>
        </footer>
    );
}
