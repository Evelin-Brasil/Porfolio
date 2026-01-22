"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [language, setLanguage] = useState<"en" | "pt">("en");

  return (
    <main className="min-h-screen bg-black text-white selection:bg-brand-purple selection:text-white">
      <Navbar language={language} setLanguage={setLanguage} />
      <Hero language={language} />
      <Projects language={language} />
      <Footer language={language} />
    </main>
  );
}
