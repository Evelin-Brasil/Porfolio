import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/data/projects";

interface ProjectsProps {
    language: "en" | "pt";
}

export function Projects({ language }: ProjectsProps) {
    const content = {
        en: {
            titlePrefix: "Featured",
            titleSuffix: "Projects",
            subtitle: "A selection of my recent projects showcasing my skills in web design, problem-solving and UX and UI."
        },
        pt: {
            titlePrefix: "Projetos em",
            titleSuffix: "Destaque",
            subtitle: "Uma seleção dos meus projetos recentes mostrando minhas habilidades em web design e UX/UI."
        },
    };

    return (
        <section id="projects" className="py-20 px-6 md:px-20 bg-[#121212]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {content[language].titlePrefix} <span className="text-brand-purple">{content[language].titleSuffix}</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        {content[language].subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projectsData.map((project) => (
                        <Link
                            key={project.id}
                            href={`/projects/${project.slug}`}
                            className="group block bg-[#1E1E1E] rounded-2xl overflow-hidden border border-white/5 hover:border-brand-purple/50 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
                        >
                            {/* Image */}
                            <div className="relative h-64 w-full bg-[#2a2a2a] overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title[language]}
                                    fill
                                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="text-2xl font-bold text-brand-purple">
                                        {project.title[language]}
                                    </h3>
                                    <div
                                        onClick={(e) => {
                                            e.stopPropagation(); // Prevent navigation when clicking Figma link
                                        }}
                                    >
                                        <a
                                            href={project.figmaUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs bg-[#2a2a2a] hover:bg-white hover:text-black text-gray-300 px-3 py-1 rounded-full transition-colors border border-gray-700"
                                        >
                                            Figma
                                        </a>
                                    </div>
                                </div>

                                <p className="text-gray-400 mb-6 leading-relaxed text-sm flex-grow">
                                    {project.description[language]}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="px-3 py-1 text-xs font-medium text-gray-300 border border-gray-700 rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
