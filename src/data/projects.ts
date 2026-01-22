export interface ProjectSection {
    title: { en: string; pt: string };
    content: { en: string; pt: string };
}

export interface ProjectProcessStep {
    id: number;
    title: { en: string; pt: string };
    description: { en: string; pt: string };
}

export interface ProjectDetails {
    overview: { en: string; pt: string };
    about: { en: string; pt: string };
    problem: { en: string; pt: string };
    solution: { en: string; pt: string };
    process: ProjectProcessStep[];
    gallery: string[];
}

export interface Project {
    id: number;
    slug: string;
    title: { en: string; pt: string };
    subtitle: { en: string; pt: string };
    description: { en: string; pt: string };
    tags: string[];
    image: string;
    figmaUrl: string;
    details?: ProjectDetails;
}

export const projectsData: Project[] = [
    {
        id: 1,
        slug: "aurea",
        title: { en: "Áurea", pt: "Áurea" },
        subtitle: { en: "Web and Mobile Design", pt: "Design Web e Mobile" },
        description: {
            en: "A hair care brand focused on products for wavy and curly hair, combining identity, beauty, and self-care with a modern digital experience.",
            pt: "Uma marca de cuidados capilares focada em produtos para cabelos ondulados e cacheados, combinando identidade, beleza e autocuidado com uma experiência digital moderna."
        },
        tags: ["UX/UI Design", "Web Design", "Branding", "Strategy"],
        image: "/real_aurea.png",
        figmaUrl: "https://www.figma.com/design/wOr7yMYuBcjdQLUOfdocYg/%C3%81urea?node-id=113-31734&t=M986bTYomKAXGiF8-1",
        details: {
            overview: {
                en: "Áurea is a hair care brand focused on products for wavy and curly hair, combining identity, beauty, and self-care with a modern digital experience.",
                pt: "Áurea é uma marca de cuidados capilares focada em produtos para cabelos ondulados e cacheados, combinando identidade, beleza e autocuidado com uma experiência digital moderna."
            },
            about: {
                en: "Áurea is a premium hair care brand that celebrates the beauty of natural, wavy, and curly hair. The brand focuses on providing high-quality products specifically formulated for textured hair types, while promoting self-love and authenticity. The digital experience needed to reflect the brand's values of inclusivity, natural beauty, and premium quality.",
                pt: "Áurea é uma marca premium de cuidados capilares que celebra a beleza dos cabelos naturais, ondulados e cacheados. A marca foca em fornecer produtos de alta qualidade formulados especificamente para tipos de cabelo texturizados, promovendo amor-próprio e autenticidade. A experiência digital precisava refletir os valores da marca de inclusividade, beleza natural e qualidade premium."
            },
            problem: {
                en: "Áurea is a premium hair care brand that celebrates the beauty of natural, wavy, and curly hair. The brand focuses on providing high-quality products specifically formulated for textured hair types, while promoting self-love and authenticity. The digital experience needed to reflect the brand's values of inclusivity, natural beauty, and premium quality.",
                pt: "Áurea é uma marca de cuidados capilares premium que celebra a beleza natural. A marca precisava de uma plataforma digital que refletisse seus valores de inclusividade e qualidade, resolvendo a dificuldade de encontrar produtos específicos para cabelos texturizados de forma intuitiva."
            },
            solution: {
                en: "Áurea is a premium hair care brand that celebrates the beauty of natural, wavy, and curly hair. The brand focuses on providing high-quality products specifically formulated for textured hair types, while promoting self-love and authenticity. The digital experience needed to reflect the brand's values of inclusivity, natural beauty, and premium quality.",
                pt: "Áurea é uma marca premium de cuidados capilares que celebra a beleza dos cabelos naturais, ondulados e cacheados. A marca foca em fornecer produtos de alta qualidade formulados especificamente para tipos de cabelo texturizados, promovendo amor-próprio e autenticidade. A experiência digital precisava refletir os valores da marca de inclusividade, beleza natural e qualidade premium."
            },
            process: [
                {
                    id: 1,
                    title: { en: "User Research", pt: "Pesquisa de Usuário" },
                    description: {
                        en: "Searches about people with curly hair to understand their pain points and needs.",
                        pt: "Pesquisas sobre pessoas com cabelo cacheado para entender suas dores e necessidades."
                    }
                },
                {
                    id: 2,
                    title: { en: "Competitive Analysis", pt: "Análise Competitiva" },
                    description: {
                        en: "Analyzed existing hair care apps and e-commerce platforms.",
                        pt: "Análise de aplicativos e plataformas de e-commerce de cuidados capilares existentes."
                    }
                },
                {
                    id: 3,
                    title: { en: "Wireframing", pt: "Wireframing" },
                    description: {
                        en: "Created low-fidelity wireframes to test navigation and content hierarchy.",
                        pt: "Criação de wireframes de baixa fidelidade para testar navegação e hierarquia de conteúdo."
                    }
                },
                {
                    id: 4,
                    title: { en: "Visual Design", pt: "Design Visual" },
                    description: {
                        en: "Developed a warm, earthy color palette that reflects natural beauty and inclusivity.",
                        pt: "Desenvolvimento de uma paleta de cores quentes e terrosas que reflete beleza natural e inclusividade."
                    }
                },
                {
                    id: 5,
                    title: { en: "Prototyping", pt: "Prototipagem" },
                    description: {
                        en: "Built interactive prototypes for usability testing.",
                        pt: "Construção de protótipos interativos para testes de usabilidade."
                    }
                }
            ],
            gallery: [
                "/projects/aurea/gallery_1.png",
                "/projects/aurea/gallery_2.png",
                "/projects/aurea/gallery_3.png",
                "/projects/aurea/gallery_4.png"
            ]
        }
    },
    {
        id: 2,
        slug: "the-wave",
        title: { en: "The Wave", pt: "The Wave" },
        subtitle: { en: "Surf School", pt: "Escola de Surf" },
        description: {
            en: "A surf school in Rio de Janeiro, Brazil. The website was designed to capture the essence of surfing culture while providing essential information about classes, location, and contact.",
            pt: "Uma escola de surf no Rio de Janeiro, Brasil. O site foi projetado para capturar a essência da cultura do surf enquanto fornece informações essenciais sobre aulas, localização e contato."
        },
        tags: ["Web Design", "Surf School", "Rio de Janeiro"],
        image: "/real_the_wave_v2.png",
        figmaUrl: "https://www.figma.com/design/egsnbmB8qAXEOzLWJjgNyh/The-Wave?node-id=23-87&t=0k2cYmjZIDOAFtD6-1",
        details: {
            overview: {
                en: "The Wave is a surf school in Rio de Janeiro, Brazil. The website was designed to capture the essence of surfing culture while providing essential information about classes, location, and contact.",
                pt: "The Wave é uma escola de surf no Rio de Janeiro, Brasil. O site foi projetado para capturar a essência da cultura do surf enquanto fornece informações essenciais sobre aulas, localização e contato."
            },
            about: {
                en: "The Wave is a passionate surf school located at Praia de Itaúna in Saquarema, Rio de Janeiro - one of Brazil's most iconic surf spots. The school offers lessons for all ages and skill levels, from children to professionals. They needed a website that would reflect the vibrant surf culture, make it easy for new students to find information about classes, and showcase their beautiful location.",
                pt: "The Wave é uma escola de surf apaixonada localizada na Praia de Itaúna em Saquarema, Rio de Janeiro - um dos pontos de surf mais icônicos do Brasil. A escola oferece aulas para todas as idades e níveis de habilidade, de crianças a profissionais. Eles precisavam de um site que refletisse a vibrante cultura do surf, facilitasse para novos alunos encontrar informações sobre as aulas e mostrasse sua bela localização."
            },
            problem: {
                en: "The surf school lacked a central online presence where potential students could learn about different class options, pricing, schedules, and how to reach the school. Additionally, many visitors to Saquarema were unaware of the school's existence or couldn't easily find location and transportation information.",
                pt: "A escola de surf carecia de uma presença online central onde alunos em potencial pudessem aprender sobre as diferentes opções de aulas, preços, horários e como chegar à escola. Além disso, muitos visitantes de Saquarema desconheciam a existência da escola ou não conseguiam encontrar facilmente informações de localização e transporte."
            },
            solution: {
                en: "I designed a bright, engaging website that immediately immerses visitors in the surf lifestyle. The solution includes: a hero section with stunning surf photography and clear value proposition, detailed class information organized by age groups (children, adults, professionals), comprehensive location section with map integration and transportation options, easy-to-use contact form with WhatsApp integration.",
                pt: "Projetei um site brilhante e envolvente que imerge imediatamente os visitantes no estilo de vida do surf. A solução inclui: uma seção hero com fotografia de surf deslumbrante e proposta de valor clara, informações detalhadas sobre as aulas organizadas por faixas etárias (crianças, adultos, profissionais), seção de localização abrangente com integração de mapa e opções de transporte, formulário de contato fácil de usar com integração de WhatsApp."
            },
            process: [
                {
                    id: 1,
                    title: { en: "Discovery", pt: "Descoberta" },
                    description: {
                        en: "Visited the surf school websites to understand the culture and how it works.",
                        pt: "Visita aos sites de escolas de surf para entender a cultura e como funciona."
                    }
                },
                {
                    id: 2,
                    title: { en: "Research", pt: "Pesquisa" },
                    description: {
                        en: "Analyzed competitor surf school websites and identified common user needs.",
                        pt: "Análise de sites de escolas de surf concorrentes e identificação das necessidades comuns dos usuários."
                    }
                },
                {
                    id: 3,
                    title: { en: "Visual Design", pt: "Design Visual" },
                    description: {
                        en: "Created a bright, energetic design with cyan and turquoise colors reflecting the ocean.",
                        pt: "Criação de um design brilhante e energético com cores ciano e turquesa refletindo o oceano."
                    }
                },
                {
                    id: 4,
                    title: { en: "Photography", pt: "Fotografia" },
                    description: {
                        en: "Integrated authentic photos of the school, location, and students.",
                        pt: "Integração de fotos autênticas da escola, localização e alunos."
                    }
                },
                {
                    id: 5,
                    title: { en: "Call-to-Actions", pt: "Chamadas para Ação" },
                    description: {
                        en: "Strategically placed contact buttons and WhatsApp integration.",
                        pt: "Posicionamento estratégico de botões de contato e integração com WhatsApp."
                    }
                }
            ],
            gallery: [
                "/projects/the-wave/gallery_1.png",
                "/projects/the-wave/gallery_2.png",
                "/projects/the-wave/gallery_3.png",
                "/projects/the-wave/gallery_4.png"
            ]
        }
    },
    {
        id: 3,
        slug: "subzone",
        title: { en: "SubZone", pt: "SubZone" },
        subtitle: { en: "Streetwear Brand", pt: "Marca de Streetwear" },
        description: {
            en: "A streetwear brand and online store created for people who live and breathe urban culture, style, and attitude.",
            pt: "Uma marca de streetwear e loja online criada para pessoas que vivem e respiram a cultura urbana, estilo e atitude."
        },
        tags: ["E-commerce", "UI Design", "Urban Style"],
        image: "/real_subzone_top.png",
        figmaUrl: "https://www.figma.com/design/eZL7AVSQ0OZZajHrbz9rBP/Subzone?node-id=34-228&t=q6jyFfFYbrHn2IsM-1",
        details: {
            overview: {
                en: "SubZone is a streetwear brand and online store created for people who live and breathe urban culture, style, and attitude.",
                pt: "SubZone é uma marca de streetwear e loja online criada para pessoas que vivem e respiram a cultura urbana, estilo e atitude."
            },
            about: {
                en: "SubZone is a new streetwear brand targeting Gen Z and millennial consumers who are passionate about urban culture, music, and self-expression. The brand needed a complete digital identity from scratch, including brand design, e-commerce platform, and marketing strategy. SubZone aims to be more than just a clothing brand—it's a community and lifestyle.",
                pt: "SubZone é uma nova marca de streetwear voltada para consumidores da Geração Z e millennials apaixonados por cultura urbana, música e autoexpressão. A marca precisava de uma identidade digital completa do zero, incluindo design da marca, plataforma de e-commerce e estratégia de marketing. SubZone visa ser mais do que apenas uma marca de roupas—é uma comunidade e estilo de vida."
            },
            problem: {
                en: "SubZone needed to establish a strong brand identity that resonates with their target audience, create an engaging online shopping experience that matches the energy of streetwear culture, and build a community around the brand.",
                pt: "A SubZone precisava estabelecer uma identidade de marca forte que ressoasse com seu público-alvo, criar uma experiência de compra online envolvente que correspondesse à energia da cultura streetwear e construir uma comunidade em torno da marca."
            },
            solution: {
                en: "A comprehensive brand and digital strategy: created a bold visual identity with graffiti-inspired elements and urban aesthetics, designed an immersive website featuring parallax scrolling, video backgrounds, and dynamic product showcases, implemented a drop culture system for limited releases to create hype.",
                pt: "Uma estratégia de marca e digital abrangente: criação de uma identidade visual ousada com elementos inspirados em grafite e estética urbana, design de um site imersivo com rolagem paralax, fundos de vídeo e vitrines dinâmicas de produtos, implementação de um sistema de 'cultura drop' para lançamentos limitados para criar hype."
            },
            process: [
                {
                    id: 1,
                    title: { en: "Market Research", pt: "Pesquisa de Mercado" },
                    description: {
                        en: "Analyzed successful streetwear brands and their digital strategies.",
                        pt: "Análise de marcas de streetwear de sucesso e suas estratégias digitais."
                    }
                },
                {
                    id: 2,
                    title: { en: "Brand Workshop", pt: "Workshop de Marca" },
                    description: {
                        en: "Defined brand values.",
                        pt: "Definição dos valores da marca."
                    }
                },
                {
                    id: 3,
                    title: { en: "Logo Design", pt: "Design de Logo" },
                    description: {
                        en: "Created versatile logo system that works across various mediums.",
                        pt: "Criação de um sistema de logo versátil que funciona em vários meios."
                    }
                },
                {
                    id: 4,
                    title: { en: "Design System", pt: "Design System" },
                    description: {
                        en: "Built components library for the website.",
                        pt: "Construção de biblioteca de componentes para o site."
                    }
                },
                {
                    id: 5,
                    title: { en: "Prototyping", pt: "Prototipagem" },
                    description: {
                        en: "Built interactive prototypes and clean layout.",
                        pt: "Construção de protótipos interativos e layout limpo."
                    }
                }
            ],
            gallery: [
                "/projects/subzone/gallery_1.png",
                "/projects/subzone/gallery_2.png",
                "/projects/subzone/gallery_3.png",
                "/projects/subzone/gallery_4.png"
            ]
        }
    },
    {
        id: 4,
        slug: "dream-court",
        title: { en: "Dream Court", pt: "Dream Court" },
        subtitle: { en: "Social Project", pt: "Projeto Social" },
        description: {
            en: "A social project that supports teenagers between 12 and 19 who are living in vulnerable conditions, helping them transform their future through basketball, discipline, and education.",
            pt: "Um projeto social que apoia adolescentes entre 12 e 19 anos em condições vulneráveis, ajudando-os a transformar seu futuro através do basquete, disciplina e educação."
        },
        tags: ["Social Impact", "UX Design", "Community"],
        image: "/real_dream_court_new.png",
        figmaUrl: "https://www.figma.com/design/YmbwTC0mOH21nQodJTmsVK/Dream-Court?node-id=16-790&t=y9IJQZiwdgKnTf5N-1",
        details: {
            overview: {
                en: "DreamCourt is a social project that supports teenagers between 12 and 19 who are living in vulnerable conditions, helping them transform their future through basketball, discipline, and education.",
                pt: "DreamCourt é um projeto social que apoia adolescentes entre 12 e 19 anos em condições vulneráveis, ajudando-os a transformar seu futuro através do basquete, disciplina e educação."
            },
            about: {
                en: "DreamCourt is a non-profit organization using basketball as a tool for social change. The project provides free basketball training, mentorship, academic support, and life skills workshops to at-risk youth in underserved communities. They needed a digital presence to raise awareness, attract volunteers and donors, share success stories, and register new participants.",
                pt: "DreamCourt é uma organização sem fins lucrativos que usa o basquete como ferramenta de mudança social. O projeto oferece treinamento gratuito de basquete, mentoria, apoio acadêmico e workshops de habilidades para a vida para jovens em risco em comunidades carentes. Eles precisavam de uma presença digital para aumentar a conscientização, atrair voluntários e doadores, compartilhar histórias de sucesso e registrar novos participantes."
            },
            problem: {
                en: "Social projects often struggle to communicate their impact and attract support. DreamCourt had limited resources for marketing but needed to reach multiple audiences: teenagers who might benefit from the program, parents who need to trust the organization, potential donors, volunteers and coaches, and media outlets for press coverage.",
                pt: "Projetos sociais frequentemente lutam para comunicar seu impacto e atrair apoio. A DreamCourt tinha recursos limitados para marketing, mas precisava alcançar vários públicos: adolescentes que poderiam se beneficiar do programa, pais que precisam confiar na organização, potenciais doadores, voluntários e treinadores, e meios de comunicação para cobertura de imprensa."
            },
            solution: {
                en: "An inspiring website that puts the teenagers' stories at the center: designed an emotional hero section with video of kids playing basketball, developed impact dashboard showing real-time statistics and achievements.",
                pt: "Um site inspirador que coloca as histórias dos adolescentes no centro: design de uma seção hero emocionante com vídeo de crianças jogando basquete, desenvolvimento de painel de impacto mostrando estatísticas e conquistas em tempo real."
            },
            process: [
                {
                    id: 1,
                    title: { en: "Content Strategy", pt: "Estratégia de Conteúdo" },
                    description: {
                        en: "Crafted compelling narratives around the program's mission.",
                        pt: "Criação de narrativas convincentes em torno da missão do programa."
                    }
                },
                {
                    id: 2,
                    title: { en: "Wireframing", pt: "Wireframing" },
                    description: {
                        en: "Created low-fidelity wireframes to test navigation and content hierarchy.",
                        pt: "Criação de wireframes de baixa fidelidade para testar navegação e hierarquia de conteúdo."
                    }
                },
                {
                    id: 3,
                    title: { en: "Prototyping", pt: "Prototipagem" },
                    description: {
                        en: "Built interactive prototypes for usability testing.",
                        pt: "Construção de protótipos interativos para testes de usabilidade."
                    }
                }
            ],
            gallery: [
                "/projects/dream-court/gallery_1.png",
                "/projects/dream-court/gallery_2.png",
                "/projects/dream-court/gallery_3.png",
                "/projects/dream-court/gallery_4.png"
            ]
        }
    },
    {
        id: 5,
        slug: "creamy",
        title: { en: "Creamy", pt: "Creamy" },
        subtitle: { en: "Ice Cream Shop", pt: "Sorveteria" },
        description: {
            en: "A homemade ice-cream online shop that blends tradition and flavor, offering a nostalgic and authentic experience through its digital presence.",
            pt: "Uma sorveteria artesanal online que mistura tradição e sabor, oferecendo uma experiência nostálgica e autêntica através de sua presença digital."
        },
        tags: ["E-commerce", "UI Design", "Playful"],
        image: "/real_creamy_new.png",
        figmaUrl: "https://www.figma.com/design/l5y1l3uNbZqX8DtA8GBXYp/Creamy?node-id=20-12&t=96pzvVArAiLgqwAG-1",
        details: {
            overview: {
                en: "Creamy is a homemade ice-cream online shop that blends tradition and flavor, offering a nostalgic and authentic experience through its digital presence.",
                pt: "Creamy é uma sorveteria artesanal online que mistura tradição e sabor, oferecendo uma experiência nostálgica e autêntica através de sua presença digital."
            },
            about: {
                en: "Creamy is a local artisanal ice cream shop that has been serving handcrafted, small-batch ice cream for over many years. Known for their unique flavors and commitment to using only natural ingredients, Creamy wanted to expand their reach by creating an online ordering platform while maintaining their warm, nostalgic brand identity.",
                pt: "Creamy é uma sorveteria artesanal local que serve sorvetes feitos à mão e em pequenos lotes há muitos anos. Conhecida por seus sabores únicos e compromisso em usar apenas ingredientes naturais, a Creamy queria expandir seu alcance criando uma plataforma de pedidos online, mantendo sua identidade de marca calorosa e nostálgica."
            },
            problem: {
                en: "Creamy had a loyal local customer base but was missing out on potential customers who preferred online ordering. Their existing website was outdated and didn't reflect the quality and charm of their physical store.",
                pt: "A Creamy tinha uma base de clientes locais leais, mas estava perdendo clientes em potencial que preferiam pedidos online. Seu site existente estava desatualizado e não refletia a qualidade e o charme de sua loja física."
            },
            solution: {
                en: "A warm and inviting e-commerce website that captures the essence of walking into Creamy's physical store. The site features: beautiful product photography showcasing the ice cream's texture and colors, flavor calendar showing seasonal and limited-edition offerings, story section highlighting the family behind the brand and their process.",
                pt: "Um site de e-commerce caloroso e convidativo que captura a essência de entrar na loja física da Creamy. O site apresenta: bela fotografia de produtos mostrando a textura e as cores do sorvete, calendário de sabores mostrando ofertas sazonais e de edição limitada, seção de história destacando a família por trás da marca e seu processo."
            },
            process: [
                {
                    id: 1,
                    title: { en: "Content Strategy", pt: "Estratégia de Conteúdo" },
                    description: {
                        en: "Developed engaging copy that tells the Creamy story.",
                        pt: "Desenvolvimento de textos envolventes que contam a história da Creamy."
                    }
                },
                {
                    id: 2,
                    title: { en: "Visual Design", pt: "Design Visual" },
                    description: {
                        en: "Created a nostalgic yet modern design language with warm colors.",
                        pt: "Criação de uma linguagem de design nostálgica, mas moderna, com cores quentes."
                    }
                },
                {
                    id: 3,
                    title: { en: "E-commerce Setup", pt: "Configuração de E-commerce" },
                    description: {
                        en: "Designed intuitive product pages and checkout flow.",
                        pt: "Design de páginas de produtos intuitivas e fluxo de checkout."
                    }
                },
                {
                    id: 4,
                    title: { en: "Mobile Optimization", pt: "Otimização Mobile" },
                    description: {
                        en: "Ensured seamless experience across all devices.",
                        pt: "Garantia de uma experiência perfeita em todos os dispositivos."
                    }
                }
            ],
            gallery: [
                "/projects/creamy/gallery_1.png",
                "/projects/creamy/gallery_2.png",
                "/projects/creamy/gallery_3.png",
                "/projects/creamy/gallery_4.png",
            ]
        }
    },
    {
        id: 6,
        slug: "bkmount",
        title: { en: "BkMount", pt: "BkMount" },
        subtitle: { en: "Bike Store", pt: "Loja de Bicicletas" },
        description: {
            en: "An online store specialized in handmade trail bikes, developed for high performance, durability, and customization.",
            pt: "Uma loja online especializada em bicicletas de trilha artesanais, desenvolvidas para alto desempenho, durabilidade e personalização."
        },
        tags: ["E-commerce", "UI Design", "Trail Bikes"],
        image: "/real_bkmount.png",
        figmaUrl: "https://www.figma.com/design/wYOe5qsyeskTUfjXBZZkYx/BkMount?node-id=13-36&t=sVmbL0YJtyAf6DT9-1",
        details: {
            overview: {
                en: "BkMount is an online store specialized in handmade trail bikes, developed for high performance, durability, and customization. The brand combines precision engineering, robust design, and smart support technology to offer a complete experience — from purchase to after-sales.",
                pt: "BkMount é uma loja online especializada em bicicletas de trilha artesanais, desenvolvidas para alto desempenho, durabilidade e personalização. A marca combina engenharia de precisão, design robusto e tecnologia de suporte inteligente para oferecer uma experiência completa — da compra ao pós-venda."
            },
            about: {
                en: "BkMount is a premium handmade trail bike brand, created for cyclists who value performance, safety, and reliability on any terrain. Beyond handcrafted manufacturing, the project stands out by offering benefit plans that include bike tracking, dedicated technical support, and extended warranties. The digital experience needed to reflect these values, conveying strength, technology, and trust, while facilitating the choice of the ideal model and protection plans.",
                pt: "BkMount é uma marca premium de bicicletas de trilha feitas à mão, criada para ciclistas que valorizam performance, segurança e confiabilidade em qualquer terreno. Além da fabricação artesanal, o projeto se diferencia por oferecer planos de benefícios que incluem rastreamento da bicicleta, suporte técnico dedicado e garantias estendidas. A experiência digital precisava refletir esses valores, transmitindo força, tecnologia e confiança, ao mesmo tempo em que facilitasse a escolha do modelo ideal e dos planos de proteção."
            },
            problem: {
                en: "Trail cyclists face challenges beyond choosing the ideal bike: Lack of real customization in models; Little transparency about maintenance and support; Insecurity regarding theft, damage, and warranty; Confusing and unreliable online shopping experiences. The challenge was to create a platform that communicated artisanal quality, technology, and safety, without losing clarity and usability.",
                pt: "Ciclistas de trilha enfrentam desafios que vão além da escolha da bicicleta ideal: Falta de personalização real nos modelos; Pouca transparência sobre manutenção e suporte; Insegurança em relação a furtos, danos e garantia; Experiências de compra online confusas e pouco confiáveis. O desafio era criar uma plataforma que comunicasse qualidade artesanal, tecnologia e segurança, sem perder clareza e usabilidade."
            },
            solution: {
                en: "A robust and intuitive digital experience was developed, highlighting the artisanal process of BkMount bikes and clearly presenting the benefit plans, allowing the user to choose not just a bike, but a complete support ecosystem. The interface values impactful images, well-organized technical information, and clear calls to action, reinforcing trust in the brand and the investment made by the client.",
                pt: "Foi desenvolvida uma experiência digital robusta e intuitiva, que destaca o processo artesanal das bicicletas BkMount e apresenta de forma clara os planos de benefícios, permitindo que o usuário escolha não apenas uma bicicleta, mas um ecossistema completo de suporte. A interface valoriza imagens de impacto, informações técnicas bem organizadas e chamadas claras para ação, reforçando a confiança na marca e no investimento feito pelo cliente."
            },
            process: [
                {
                    id: 1,
                    title: { en: "User Research", pt: "Pesquisa de Usuário" },
                    description: {
                        en: "Research on the behavior of trail cyclists, their pains, expectations, and concerns related to safety, maintenance, and performance.",
                        pt: "Pesquisa sobre o comportamento de ciclistas de trilha, suas dores, expectativas e preocupações relacionadas a segurança, manutenção e desempenho."
                    }
                },
                {
                    id: 2,
                    title: { en: "Competitive Analysis", pt: "Análise Competitiva" },
                    description: {
                        en: "Analysis of premium bike e-commerce, artisanal brands, and tracking and warranty services.",
                        pt: "Análise de e-commerces de bicicletas premium, marcas artesanais e serviços de rastreamento e garantia."
                    }
                },
                {
                    id: 3,
                    title: { en: "Wireframing", pt: "Wireframing" },
                    description: {
                        en: "Creation of wireframes focused on information hierarchy, model comparison, and clear visualization of benefit plans.",
                        pt: "Criação de wireframes focados em hierarquia de informações, comparação de modelos e visualização clara dos planos de benefícios."
                    }
                },
                {
                    id: 4,
                    title: { en: "Visual Design", pt: "Design Visual" },
                    description: {
                        en: "Development of a dark and sophisticated visual identity, with strong contrasts, solid typography, and highlighting technical and artisanal details.",
                        pt: "Desenvolvimento de uma identidade visual escura e sofisticada, com contrastes fortes, tipografia sólida e destaque para detalhes técnicos e artesanais."
                    }
                },
                {
                    id: 5,
                    title: { en: "Prototyping", pt: "Prototipagem" },
                    description: {
                        en: "Interactive prototypes to validate navigation, understanding of plans, and purchasing journey.",
                        pt: "Protótipos interativos para validar navegação, compreensão dos planos e jornada de compra."
                    }
                }
            ],
            gallery: [
                "/projects/bkmount/gallery_2.png",
                "/projects/bkmount/gallery_3.png",
                "/projects/bkmount/gallery_4.png",
                "/projects/bkmount/gallery_1.png"
            ]
        }
    },
];
