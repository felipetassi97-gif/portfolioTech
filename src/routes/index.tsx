import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Nav } from "@/components/portfolio/Nav";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { StackSection } from "@/components/portfolio/StackSection";
import { useLanguage } from "@/context/LanguageContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Felipe Tassi | Software Engineer — Backend & Applied AI" },
      {
        name: "description",
        content:
          "Software engineer em São Paulo: backend, desenvolvimento full stack, IA aplicada e automação.",
      },
      { property: "og:title", content: "Felipe Tassi | Software Engineer — Backend & Applied AI" },
      {
        property: "og:description",
        content: "Projetos de software, backend, IA aplicada e automação.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://portfolio-tech-nine.vercel.app/" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://portfolio-tech-nine.vercel.app/" }],
  }),
  component: Index,
});

function Index() {
  const { language } = useLanguage();
  const [matrixReady, setMatrixReady] = useState(false);
  const [showLoadingScreen, setShowLoadingScreen] = useState(true);

  useEffect(() => {
    const fallbackTimer = window.setTimeout(() => setShowLoadingScreen(false), 3000);
    return () => window.clearTimeout(fallbackTimer);
  }, []);

  useEffect(() => {
    if (!matrixReady) return;
    const hideTimer = window.setTimeout(() => setShowLoadingScreen(false), 220);
    return () => window.clearTimeout(hideTimer);
  }, [matrixReady]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Felipe Tassi",
            jobTitle: "Software Engineer — Backend & Applied AI",
            url: "https://portfolio-tech-nine.vercel.app/",
            sameAs: ["https://www.linkedin.com/in/felipe-tassi-a72910102"],
          }),
        }}
      />
      <CustomCursor />
      {showLoadingScreen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center gap-5 bg-[var(--bg)]"
        >
          <span className="font-display text-4xl font-bold tracking-tight text-teal">FT</span>
          <span
            aria-hidden="true"
            className="h-px w-24 origin-left animate-[loadingLine_900ms_ease-in-out_infinite] bg-[var(--accent-teal)]"
          />
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted-2">
            {language === "pt" ? "Carregando portfólio" : "Loading portfolio"}
          </span>
          <style>{`
            @keyframes loadingLine {
              0%, 100% { transform: scaleX(0.25); opacity: 0.45; }
              50% { transform: scaleX(1); opacity: 1; }
            }
          `}</style>
        </div>
      )}
      <Nav />
      <main className="relative">
        <Hero onMatrixReady={() => setMatrixReady(true)} />
        <ProjectsSection />
        <StackSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
