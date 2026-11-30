import { Reveal } from "./Reveal";
import { Terminal } from "./Terminal";
import { useLanguage } from "@/context/LanguageContext";
import { Text } from "./DecryptText";

type Group = {
  titlePt: string;
  titleEn: string;
  itemsPt: string[];
  itemsEn: string[];
};

const groups: Group[] = [
  {
    titlePt: "IA aplicada & LLMs",
    titleEn: "Applied AI & LLMs",
    itemsPt: [
      "Integração e avaliação de LLMs",
      "Extração estruturada e guardrails",
      "Benchmarking e datasets",
      "Agentes e automação",
    ],
    itemsEn: [
      "LLM integration and evaluation",
      "Structured extraction and guardrails",
      "Benchmarking and datasets",
      "Agents and automation",
    ],
  },
  {
    titlePt: "Backend & engenharia",
    titleEn: "Backend & engineering",
    itemsPt: [
      "Python / FastAPI",
      "Node.js / TypeScript / NestJS",
      "PostgreSQL / Prisma ORM",
      "APIs REST / testes E2E",
    ],
    itemsEn: [
      "Python / FastAPI",
      "Node.js / TypeScript / NestJS",
      "PostgreSQL / Prisma ORM",
      "REST APIs / E2E testing",
    ],
  },
  {
    titlePt: "Frontend & Full Stack",
    titleEn: "Frontend & Full Stack",
    itemsPt: [
      "React / Next.js",
      "JavaScript / TypeScript",
      "HTML / CSS / Tailwind",
      "Integração frontend/backend",
    ],
    itemsEn: [
      "React / Next.js",
      "JavaScript / TypeScript",
      "HTML / CSS / Tailwind",
      "Frontend/backend integration",
    ],
  },
  {
    titlePt: "Infraestrutura & DevOps",
    titleEn: "Infrastructure & DevOps",
    itemsPt: [
      "Docker / Linux / Git",
      "CI/CD e deployment",
      "Bancos de dados gerenciados",
      "Integração de serviços",
    ],
    itemsEn: [
      "Docker / Linux / Git",
      "CI/CD and deployment",
      "Managed databases",
      "Service integration",
    ],
  },
];

export function StackSection() {
  const { language } = useLanguage();

  return (
    <section id="stack" className="relative border-b border-[var(--border-default)] py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 md:grid-cols-2 md:px-10">
        <Reveal>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-teal">
                // 03 — <Text pt="Perfil" en="Profile" />
              </span>
              <h2
                className="display-tight text-[var(--text)]"
                style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
              >
                <Text pt="Técnico." en="Technical." />
                <br />
                <span className="text-muted-2">
                  <Text pt="Orientado a negócio." en="Business-oriented." />
                </span>
              </h2>
              <p className="max-w-lg text-[1rem] leading-relaxed text-muted-2">
                <Text
                  pt="Minha experiência combina desenvolvimento de software, IA aplicada e operações comerciais. Trabalho da modelagem de dados e APIs às interfaces, integrações e avaliação de soluções de IA."
                  en="My experience combines software engineering, applied AI, and business operations. I build from data modeling and APIs to interfaces, integrations, and AI evaluation."
                />
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {groups.map((g, idx) => {
                const items = language === "pt" ? g.itemsPt : g.itemsEn;
                return (
                  <div key={idx} className="flex flex-col gap-3">
                    <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-teal">
                      <Text pt={g.titlePt} en={g.titleEn} />
                    </h3>
                    <ul className="flex flex-col">
                      {items.map((item, itemIdx) => (
                        <li
                          key={itemIdx}
                          className="group cursor-default border-l-2 border-[var(--border-default)] py-1.5 pl-3 text-[0.85rem] text-muted-2 transition-all duration-200 hover:border-[var(--accent-teal)] hover:text-[var(--text)]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="md:sticky md:top-24">
            <Terminal />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
