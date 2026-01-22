"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { projectsData } from "@/data/projects";
import { ArrowLeft, Linkedin, Mail } from "lucide-react";

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const [language, setLanguage] = useState<"en" | "pt">("en");

    // In Next.js 15+, params is a Promise even in Client Components if passed as prop, 
    // but useParams hook is safer for client-side logic regarding unwrapping.
    const unwrappedParams = use(params);
    const slug = unwrappedParams.slug;

    const project = projectsData.find((p) => p.slug === slug);

    if (!project) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
                    <Link href="/" className="text-brand-purple hover:underline">
                        Return Home
                    </Link>
                </div>
            </div>
        );
    }

    // Fallback content if details are missing (for other projects)
    const details = project.details || {
        overview: { en: project.description.en, pt: project.description.pt },
        about: { en: "Content coming soon...", pt: "Conteúdo em breve..." },
        problem: { en: "Content coming soon...", pt: "Conteúdo em breve..." },
        solution: { en: "Content coming soon...", pt: "Conteúdo em breve..." },
        process: [],
        gallery: [project.image]
    };

    const content = {
        en: {
            back: "Back To Projects",
            overview: "Overview",
            about: "About the project",
            problem: "The Problem",
            solution: "The Solution",
            process: "Design Process",
            connect: {
                title: "Let's Connect",
                subtitle: "I'm always open to discussing new projects, creative ideas or opportunities.",
                email: "evelynreis402@gmail.com"
            }
        },
        pt: {
            back: "Voltar para Projetos",
            overview: "Visão Geral",
            about: "Sobre o projeto",
            problem: "O Problema",
            solution: "A Solução",
            process: "Processo de Design",
            connect: {
                title: "Vamos Conversar",
                subtitle: "Estou sempre aberta para discutir novos projetos, ideias criativas ou oportunidades.",
                email: "evelynreis402@gmail.com"
            }
        }
    };

    const t = content[language];

    return (
        <main className="min-h-screen bg-[#0F0F0F] text-white selection:bg-brand-purple selection:text-white">
            <Navbar language={language} setLanguage={setLanguage} />

            {/* Hero Section */}
            <div className="relative w-full h-[65vh] md:h-[85vh] w-full">
                <Image
                    src={project.image}
                    alt={project.title[language]}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-black/40 to-black/30" />

                <div className="absolute bottom-0 left-0 w-full px-6 md:px-20 pb-12 md:pb-16 max-w-7xl mx-auto">
                    <Link
                        href="/#projects"
                        className="inline-flex items-center text-gray-300 hover:text-white transition-colors mb-6 group"
                    >
                        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                        {t.back}
                    </Link>
                    <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white">{project.title[language]}</h1>
                    <p className="text-xl md:text-3xl text-gray-200 mb-6 max-w-2xl">{project.subtitle[language]}</p>
                    <div className="flex flex-wrap gap-3">
                        {project.tags.map((tag) => (
                            <span key={tag} className="px-4 py-1.5 text-sm font-medium text-white border border-white/30 bg-white/10 backdrop-blur-sm rounded-full">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="py-20 px-6 md:px-20 max-w-7xl mx-auto">
                <div className="space-y-20">

                    {/* Gallery Grid - Moved down structure since main image is hero */}
                    {/* Only show gallery images here, not the main one if it's redundant, but user asked for "photos from top" so maybe hero is enough for main image */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {details.gallery.map((img, idx) => (
                            <div key={idx} className="relative aspect-square md:aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#1E1E1E] border border-white/5">
                                <Image
                                    src={img}
                                    alt={`${project.title[language]} highlight ${idx + 1}`}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        ))}
                    </div>

                    {/* Overview & About */}
                    <div className="grid grid-cols-1 md:grid-cols-1 gap-12">
                        <div>
                            <h2 className="text-2xl font-bold text-brand-purple mb-4">{t.overview}</h2>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                {details.overview[language]}
                            </p>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-brand-purple mb-4">{t.about}</h2>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                {details.about[language]}
                            </p>
                        </div>
                    </div>

                    {/* Problem & Solution Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
                        {/* Problem - Dark Grey */}
                        <div className="bg-[#1E1E1E] p-8 md:p-10 rounded-2xl border border-white/5">
                            <h3 className="text-2xl font-bold text-brand-purple mb-4">{t.problem}</h3>
                            <p className="text-gray-300 leading-relaxed">
                                {details.problem[language]}
                            </p>
                        </div>

                        {/* Solution - Purple */}
                        <div className="bg-[#4C2889] bg-opacity-40 p-8 md:p-10 rounded-2xl border border-brand-purple/20">
                            <h3 className="text-2xl font-bold text-white mb-4">{t.solution}</h3>
                            <p className="text-white/90 leading-relaxed">
                                {details.solution[language]}
                            </p>
                        </div>
                    </div>

                    {/* Process */}
                    {details.process && details.process.length > 0 && (
                        <div>
                            <h2 className="text-3xl font-bold text-brand-purple mb-12">{t.process}</h2>
                            <div className="space-y-8">
                                {details.process.map((step) => (
                                    <div key={step.id} className="flex gap-6">
                                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-purple flex items-center justify-center font-bold text-white">
                                            {step.id}
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-white mb-2">{step.title[language]}</h4>
                                            <p className="text-gray-400 leading-relaxed">{step.description[language]}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}


                </div>
            </div>

            <Footer language={language} />
        </main>
    );
}
