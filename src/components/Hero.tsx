import Link from "next/link";

interface HeroProps {
    language: "en" | "pt";
}

export function Hero({ language }: HeroProps) {
    const content = {
        en: {
            greeting: "Hi, I'm",
            role: "I'm a passionate UX/UI Designer. I love turning ideas into reality through and thoughtful ux and ui design.",
            ctaProjects: "View Projects",
            ctaContact: "Get In Touch",
        },
        pt: {
            greeting: "Olá, sou",
            role: "Sou uma UX/UI Designer apaixonada. Adoro transformar ideias em realidade através de um design ux e ui atencioso.",
            ctaProjects: "Ver Projetos",
            ctaContact: "Entrar em Contato",
        },
    };

    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 overflow-hidden">
            {/* Background Blobs */}
            <div className="blob blob-purple w-96 h-96 top-0 right-[-100px] blur-[120px]" />
            <div className="blob bg-purple-900/30 w-[500px] h-[500px] bottom-0 left-[-200px] blur-[100px]" />

            <div className="max-w-4xl w-full text-center z-10">
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                    {content[language].greeting} <span className="text-brand-purple">Evelin Brasil</span>
                </h1>

                <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                    {content[language].role}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="#projects"
                        className="w-full sm:w-auto px-8 py-3.5 bg-brand-purple hover:bg-violet-700 text-white font-medium rounded-lg transition-all shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]"
                    >
                        {content[language].ctaProjects}
                    </Link>

                    <Link
                        href="#contact"
                        className="w-full sm:w-auto px-8 py-3.5 border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-medium rounded-lg transition-all"
                    >
                        {content[language].ctaContact}
                    </Link>
                </div>
            </div>
        </section>
    );
}
