import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import ProjectDetailClient from "@/components/projects/ProjectDetailClient";
import type { Metadata } from "next";

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.id,
    }));
}

// Only the slugs above exist; anything else is a 404.
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
    const project = projects.find((p) => p.id === params.slug);
    if (!project) return {};

    const image = encodeURI(project.images.main);
    return {
        title: project.title,
        description: project.shortDescription,
        alternates: { canonical: `/projects/${project.id}` },
        openGraph: {
            title: project.title,
            description: project.shortDescription,
            url: `/projects/${project.id}`,
            images: [{ url: image, alt: project.title }],
        },
        twitter: {
            card: "summary_large_image",
            title: project.title,
            description: project.shortDescription,
            images: [image],
        },
    };
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
    const project = projects.find((p) => p.id === params.slug);

    if (!project) {
        notFound();
    }

    return <ProjectDetailClient project={project} />;
}
