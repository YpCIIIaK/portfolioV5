import Link from "next/link";
import { PrintButton } from "./PrintButton";
import { SOLUTIONS, hasPublicRepo, ROLE, SUMMARY, AVAILABILITY, LANGUAGES, CONTACTS, EDUCATION, AI_USAGE, EXPERIENCE, PROJECTS } from "@/lib/profile";

import { featured } from "./projects";

import { enJobs, enProjects, enSummary, enEducation } from "./english";
import { PROFILE_EN } from "@/lib/profile";

export function Resume({ en }: { en: boolean }) {
  const l = (ru: string, english: string) => en ? english : ru;
  const tr = (text: string) => en ? PROFILE_EN[text] ?? text : text;
  const jobs = en ? enJobs : EXPERIENCE;
  const extra = (repo: string) => PROJECTS.filter((p) => p.repo === repo).map((p) => ({
    title: p.title, tech: p.tech.join(", "), repo: p.repo, points: [p.summary, ...p.points].map(tr),
  }));
  const selected = [...extra("JobSearchTool"), ...(en ? enProjects : featured), ...extra("ARGUS"), ...extra("portfolioV5")];
  const names: Record<string, string> = {
    "projects/yasen-store.js": "Yasen · 3D furniture store",
    "projects/physlab-3d.js": "Physlab 3D · Physics sandbox",
  };
  return (
    <main lang={l("ru", "en")} className="cv mx-auto max-w-[210mm] bg-white px-5 py-8 text-[15px] print:text-[10pt] leading-relaxed text-[#172b38] sm:px-10 print:px-0 print:py-0">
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
        <Link href="/">{l("← Портфолио", "← Portfolio")}</Link>
        <div className="flex flex-wrap items-center gap-4">
          <Link href={en ? "/cv" : "/cv/en"} hrefLang={en ? "ru" : "en"}>{en ? "Русский" : "English"}</Link>
          <a href={l("/Vladimir-CV.pdf", "/Vladimir-CV-EN.pdf")} download>{l("Скачать PDF · 3 страницы", "Download PDF · 3 pages")}</a>
          <PrintButton en={en} />
        </div>
      </div>
      <header className="mb-5">
        <h1 className="text-[26px] font-bold">{l("Владимир", "Vladimir")}</h1>
        <p className="text-[15px] text-neutral-700">{l(ROLE, "Frontend Engineer")} · React / TypeScript / Next.js / Node.js</p>
        <p className="mt-1 text-neutral-600">{tr(AVAILABILITY)}</p>
        <p className="mt-1 flex flex-wrap gap-x-4">
          {CONTACTS.map((link) => <a key={link.href} href={link.href}>{link.label === "Email" ? "bigboyvova01@gmail.com" : link.label === "GitHub" ? "github.com/YpCIIIaK" : link.label}</a>)}
        </p>
        <p className="mt-1 text-neutral-600">{tr(LANGUAGES)}</p>
      </header>
      <Section title={l("Кратко", "Summary")}><p>{en ? enSummary : SUMMARY}</p></Section>
      <Section title={l("Опыт", "Experience")}>
        {jobs.map((job) => (
          <div key={job.id} className="cv-entry mb-4">
            <h3 className="font-semibold">{job.title}</h3>
            <p className="text-sm text-neutral-600">{job.period}</p>
            <ul className="mt-1 list-disc pl-5">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
        ))}
      </Section>
      <div id="solutions" />
      <Section title={l("Инженерные решения", "Engineering solutions")}>
        {SOLUTIONS.map(({ title, body }) => (
          <article key={title} className="cv-entry mb-4">
            <h3 className="font-semibold">{tr(title)}</h3>
            <p className="mt-1">{tr(body)}</p>
          </article>
        ))}
      </Section>
      <Section title={l("Технологии", "Technical skills")}>
        <p>React, TypeScript, JavaScript, Next.js, Redux Toolkit, Zustand, HTML, CSS, WordPress.</p>
        <p>Node.js, NestJS, PHP, Symfony, Python, PostgreSQL, Redis, OpenSearch, Docker, GitHub Actions.</p>
      </Section>
      <Section title={l("Избранные проекты", "Selected projects")}>
        {selected.map((project) => (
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
      <Section title={l("Другие проекты", "Other projects")}>
        <ul className="list-disc pl-5">
          {PROJECTS.filter((p) => !selected.some((item) => item.repo === p.repo)).map((p) => (
            <li key={p.id}><a href={`/?file=${encodeURIComponent(p.id)}`}>{en ? names[p.id] ?? p.title : p.title}</a> — {p.tech.slice(0, 3).join(", ")}</li>
          ))}
        </ul>
      </Section>
      <Section title={l("Образование и дополнительные сведения", "Education and additional information")}>
        <p>{en ? enEducation : EDUCATION}</p>
        <p className="mt-2">{tr(AI_USAGE)}</p>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="mb-5"><h2 className="mb-2 pb-1 text-[18px] font-semibold tracking-wide text-neutral-800">{title}</h2>{children}</section>;
}
