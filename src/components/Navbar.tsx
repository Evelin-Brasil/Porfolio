import Link from "next/link";

interface NavbarProps {
    language: "en" | "pt";
    setLanguage: (lang: "en" | "pt") => void;
}

export function Navbar({ language, setLanguage }: NavbarProps) {
    const content = {
        en: {
            projects: "Projects",
            contact: "Contact",
        },
        pt: {
            projects: "Projetos",
            contact: "Contato",
        },
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-20 backdrop-blur-sm bg-black/20">
            <div className="text-xl font-bold tracking-wider text-white">
                PORTFOLIO
            </div>

            <div className="flex items-center gap-8">
                <Link href="#projects" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                    {content[language].projects}
                </Link>
                <Link href="#contact" className="bg-brand-purple px-5 py-2 rounded-full text-sm font-medium text-white hover:bg-violet-700 transition-colors">
                    {content[language].contact}
                </Link>

                {/* Language Toggle */}
                <button
                    onClick={() => setLanguage(language === "en" ? "pt" : "en")}
                    className="ml-4 flex items-center gap-1 text-xs font-semibold uppercase border border-gray-700 rounded-lg px-3 py-1 text-gray-400 hover:text-white hover:border-gray-500 transition-all"
                >
                    <span className={language === "en" ? "text-white" : ""}>EN</span>
                    <span className="text-gray-600">|</span>
                    <span className={language === "pt" ? "text-white" : ""}>BR</span>
                </button>
            </div>
        </nav>
    );
}
