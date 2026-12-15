import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "./PrintButton";
import { hasPublicRepo, ROLE, SUMMARY, AVAILABILITY, LANGUAGES, CONTACTS, EDUCATION, AI_USAGE, EXPERIENCE, PROJECTS } from "@/lib/profile";

import { featured } from "./projects";

export const metadata: Metadata = {
  title: "Владимир — резюме (Frontend / Full-Stack Developer)",
  description: SUMMARY,
  robots: { index: true },
};

export default function CvPage() {
  return (
    <main className="cv mx-auto max-w-[210mm] bg-white px-5 py-8 text-[15px] print:text-[10pt] leading-relaxed text-[#172b38] sm:px-10 print:px-0 print:py-0">
      <style>{`
        @media print {
          @page { margin: 14mm; }
          .no-print { display: none !important; }
          .cv-entry { break-inside: avoid; }
          .cv h2 { break-after: avoid; }
        }
        html, body {
          background: #fff !important;
          height: auto !important;
          min-height: 100%;
          overflow: visible !important;
        }
        body { display: block !important; }
        .cv a { color: #00685e; text-decoration: none; overflow-wrap: anywhere; }
        .cv li { margin-bottom: 0.32em; }
        .cv li::marker { color: #00685e; }
        .cv a:hover { text-decoration: underline; }
        .cv h2 { color: #00685e; border-bottom: 1px solid #bed3d4; }
      `}</style>
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3">
        <Link href="/">← Портфолио</Link>
        <div className="flex flex-wrap items-center gap-4">
          <a href="/Vladimir-CV.pdf" download>Скачать PDF · 2 страницы</a>
          <PrintButton />
        </div>
      </div>
      <header className="mb-5">
        <h1 className="text-[26px] font-bold">Владимир</h1>
        <p className="text-[15px] text-neutral-700">{ROLE} · React / TypeScript / Next.js / Node.js</p>
        <p className="mt-1 text-neutral-600">{AVAILABILITY}</p>
        <p className="mt-1 flex flex-wrap gap-x-4">
          {CONTACTS.map((link) => <a key={link.href} href={link.href}>{link.label === "Email" ? "bigboyvova01@gmail.com" : link.label === "GitHub" ? "github.com/YpCIIIaK" : link.label}</a>)}
        </p>
        <p className="mt-1 text-neutral-600">{LANGUAGES}</p>
      </header>
      <Section title="Кратко"><p>{SUMMARY}</p></Section>
      <Section title="Опыт">
        {EXPERIENCE.map((job) => (
          <div key={job.id} className="cv-entry mb-4">
            <h3 className="font-semibold">{job.title}</h3>
            <p className="text-sm text-neutral-600">{job.period}</p>
            <ul className="mt-1 list-disc pl-5">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
        ))}
      </Section>
      <Section title="Технологии">
        <p>React, TypeScript, JavaScript, Next.js, Redux Toolkit, Zustand, HTML, CSS, WordPress.</p>
        <p>Node.js, NestJS, PHP, Symfony, Python, PostgreSQL, Redis, OpenSearch, Docker, GitHub Actions.</p>
      </Section>
      <Section title="Избранные проекты">
        {featured.map((project) => (
          <article key={project.repo} className="cv-entry mb-5">
            <h3 className="font-semibold">
              {hasPublicRepo(project.repo) ? (
                <a href={`https://github.com/YpCIIIaK/${project.repo}`}>{project.title}</a>
              ) : project.title}
            </h3>
            <p className="text-sm text-neutral-600">{project.tech}</p>
            <p className="mt-2">{project.points[0]}</p>
            <ul className="mt-2 list-disc pl-5">{project.points.slice(1).map((point) => <li key={point}>{point}</li>)}</ul>
          </article>
        ))}
      </Section>
      <Section title="Другие проекты">
        <ul className="list-disc pl-5">
          {PROJECTS.filter((p) => !featured.some((item) => item.repo === p.repo)).map((p) => (
            <li key={p.id}><a href={`/?file=${encodeURIComponent(p.id)}`}>{p.title}</a> — {p.tech.slice(0, 3).join(", ")}</li>
          ))}
        </ul>
      </Section>
      <Section title="Образование и дополнительные сведения">
        <p>{EDUCATION}</p>
        <p className="mt-2">{AI_USAGE}</p>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="mb-5"><h2 className="mb-2 pb-1 text-[18px] font-semibold tracking-wide text-neutral-800">{title}</h2>{children}</section>;
}
