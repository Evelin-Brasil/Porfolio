import Link from "next/link";
import { Mail, Linkedin } from "lucide-react";

interface FooterProps {
    language: "en" | "pt";
}

export function Footer({ language }: FooterProps) {
    const content = {
        en: {
            titlePrefix: "Let's",
            titleSuffix: "Connect",
            subtitle: "I'm always open to discussing new projects, creative ideas, or opportunities.",
            email: "evelinreis402@gmail.com",
            rights: "© 2025 Evelin Brasil. All rights reserved."
        },
        pt: {
            titlePrefix: "Vamos",
            titleSuffix: "Conversar",
            subtitle: "Estou sempre aberta a discutir novos projetos, ideias criativas ou oportunidades.",
            email: "evelinreis402@gmail.com",
            rights: "© 2025 Evelin Brasil. Todos os direitos reservados."
        },
    };

    return (
        <footer id="contact" className="relative py-20 px-6 bg-[#1a1a1a] overflow-hidden">
            {/* Background blobs for footer */}
            <div className="blob blob-purple w-64 h-64 bottom-0 left-0 blur-[100px]" />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    {content[language].titlePrefix} <span className="text-brand-purple">{content[language].titleSuffix}</span>
                </h2>

                <p className="text-gray-400 mb-12">
                    {content[language].subtitle}
                </p>

                <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-20">
                    <a
                        href={`mailto:${content[language].email}`}
                        className="flex items-center gap-3 bg-brand-purple hover:bg-violet-700 text-white px-8 py-4 rounded-lg font-medium transition-all"
                    >
                        <Mail size={20} />
                        {content[language].email}
                    </a>

                    <a
                        href="https://www.linkedin.com/in/evelin-brasil-105b9b308"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 border border-gray-600 rounded-lg text-gray-400 hover:text-white hover:border-white transition-all"
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={20} />
                    </a>
                </div>

                <div className="border-t border-gray-800 pt-8 text-sm text-gray-500">
                    {content[language].rights}
                </div>
            </div>
        </footer>
    );
}
