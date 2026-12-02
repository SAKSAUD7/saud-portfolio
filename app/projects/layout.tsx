import type { Metadata } from "next";

export const metadata: Metadata = {
  // Object form keeps the "%s | Name" template flowing down to /projects/[slug]
  title: { default: "Projects", template: "%s | Saud Ali Khan" },
  description:
    "Production projects by Saud Ali Khan — booking platforms, multi-portal marketplaces, an enterprise LMS, Web3 backends, and SaaS tools built with Django, Next.js, and PostgreSQL.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
