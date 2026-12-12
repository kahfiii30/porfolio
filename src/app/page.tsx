import { getDictionary } from "@/utils/dictionary";
import { cookies } from "next/headers";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ReactNode } from "react";
import ForceScrollToTop from "@/components/ForceScrollToTop";

const copy = {
  en: {
    intro:
      "I'm Kahfi, Head of Social Media at OG Store Samarinda. I connect content, Meta Ads and customer chats into one system that can be measured.",
    seeWork: "See my work",
    chat: "Chat on WhatsApp",
    results: [
      { value: "8.74M", label: "impressions" },
      { value: "1.95M", label: "accounts reached" },
      { value: "+2,740", label: "net followers" },
      { value: "97–98%", label: "chat response rate" },
    ],
    source: "OG Store Samarinda, August 2026. Reach, impressions and follower data from Instagram Insights and Meta Business Suite.",
    caseStudy: "Read the case study",
    work: "Selected work",
    visit: "Visit the site",
    side: "Side projects",
    experience: "Experience",
    skills: "Skills",
    tools: "Tools",
    about: "About",
    lab: "Notes from the lab",
    contact: "Have a problem worth solving?",
    email: "Email me",
    insightAlt: "Instagram Insights for August 2026: 8,740,681 views, +2,740 net followers, 247,529 interactions",
    auditAlt: "Home page of Kahfi Audit Marketing",
  },
  id: {
    intro:
      "Saya Kahfi, Head of Social Media di OG Store Samarinda. Saya menghubungkan konten, Meta Ads, dan chat pelanggan jadi satu sistem yang bisa diukur.",
    seeWork: "Lihat karya saya",
    chat: "Chat di WhatsApp",
    results: [
      { value: "8,74 jt", label: "tayangan" },
      { value: "1,95 jt", label: "akun terjangkau" },
      { value: "+2.740", label: "pengikut bersih" },
      { value: "97–98%", label: "chat dibalas" },
    ],
    source: "OG Store Samarinda, Agustus 2026. Data jangkauan, tayangan, dan pengikut dari Instagram Insights dan Meta Business Suite.",
    caseStudy: "Baca studi kasus",
    work: "Karya pilihan",
    visit: "Buka situsnya",
    side: "Proyek sampingan",
    experience: "Pengalaman",
    skills: "Keahlian",
    tools: "Alat",
    about: "Tentang",
    lab: "Catatan dari lab",
    contact: "Punya masalah yang perlu dipecahkan?",
    email: "Kirim email",
    insightAlt: "Instagram Insights Agustus 2026: 8.740.681 tayangan, +2.740 pengikut bersih, 247.529 interaksi",
    auditAlt: "Halaman depan Kahfi Audit Marketing",
  },
};

const textLink = "font-medium text-accent underline-offset-4 hover:underline";

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-line">
      <div className="mx-auto grid max-w-[1080px] gap-6 px-6 py-16 md:grid-cols-[200px_1fr] md:gap-10">
        <h2 className="text-base font-semibold">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

export default async function Home() {
  const data: any = await getDictionary();
  const isId = (await cookies()).get("NEXT_LOCALE")?.value === "id";
  const t = isId ? copy.id : copy.en;
  const { hero, about, coreCompetencies, projects, toolsConfig, experience, lab, contact, principles } = data;

  const byId = (id: string) => projects.find((p: any) => p.id === id);
  const featured = [
    {
      name: "OG Store Samarinda",
      project: byId("og-store"),
      href: "/projects/og-store",
      cta: t.caseStudy,
      alt: t.insightAlt,
    },
    {
      name: "Kahfi Audit Marketing",
      project: byId("kahfi-audit"),
      href: "/projects/kahfi-audit",
      cta: t.caseStudy,
      alt: t.auditAlt,
    },
  ];

  const whatsapp = `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`;

  return (
    <main className="w-full">
      <ForceScrollToTop />

      <section className="mx-auto max-w-[1080px] px-6 pb-14 pt-20 md:pt-28">
        <h1 className="max-w-[720px] text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
          {hero.headline.replace("\n", " ")}
        </h1>
        <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-muted">{t.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#work" className="rounded-lg bg-ink px-5 py-3 text-sm font-medium text-paper hover:bg-accent">
            {t.seeWork}
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-line px-5 py-3 text-sm font-medium hover:border-ink"
          >
            {t.chat}
          </a>
          <span className="w-full text-sm text-muted sm:ml-3 sm:w-auto">{hero.status}</span>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 md:grid-cols-4">
          {t.results.map((result) => (
            <div key={result.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-muted">{result.label}</dt>
              <dd className="text-3xl font-semibold tabular-nums tracking-tight md:text-4xl">{result.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm text-muted">{t.source}</p>
      </section>

      <Section id="work" title={t.work}>
        <div className="flex flex-col gap-14">
          {featured.map(({ name, project, href, cta, alt }) => (
            <article key={name} className="grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
              <Link href={href} className="block overflow-hidden rounded-xl border border-line bg-soft">
                <img
                  src={project.image}
                  alt={alt}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </Link>
              <div>
                <p className="text-sm text-muted">{project.category.replaceAll("•", "·")}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{name}</h3>
                <p className="mt-3 leading-relaxed text-muted">{project.shortDescription.replaceAll("\n", " ")}</p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <Link href={href} className={textLink}>
                    {cta} →
                  </Link>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className={textLink}>
                      {t.visit}
                      <ArrowUpRight className="ml-0.5 inline h-4 w-4" aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <h3 className="mb-2 mt-14 text-sm font-semibold">{t.side}</h3>
        <ul>
          {lab
            .filter((item: any) => item.isSideProject)
            .map((item: any) => (
              <li key={item.slug} className="border-b border-line">
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="group grid gap-1 py-4 md:grid-cols-[180px_1fr]">
                  <span className="font-medium group-hover:text-accent">
                    {item.slug === "wealthpilot" ? "WealthPilot" : "Hitoshi Studio"}
                    <ArrowUpRight className="ml-0.5 inline h-4 w-4" aria-hidden />
                  </span>
                  <span className="text-muted">{item.subtitle}</span>
                </a>
              </li>
            ))}
        </ul>
      </Section>

      <Section id="experience" title={t.experience}>
        <ol className="flex flex-col gap-10">
          {experience.map((job: any) => (
            <li key={job.title} className="grid gap-2 md:grid-cols-[200px_1fr] md:gap-6">
              <p className="text-sm tabular-nums text-muted">{titleCase(job.period)}</p>
              <div>
                <h3 className="font-semibold">{job.role}</h3>
                <p className="text-muted">{titleCase(job.title)}</p>
                <p className="mt-3 max-w-[560px] leading-relaxed">{job.responsibilities}</p>
                {job.highlight && <p className="mt-2 max-w-[560px] leading-relaxed">{job.highlight}</p>}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={t.skills}>
        <dl className="flex flex-col gap-6">
          {coreCompetencies.groups.map((group: any) => (
            <div key={group.id} className="grid gap-1 md:grid-cols-[200px_1fr] md:gap-6">
              <dt className="font-medium">{titleCase(group.name)}</dt>
              <dd className="leading-relaxed text-muted">{group.skills.join(", ")}</dd>
            </div>
          ))}
          <div className="grid gap-1 md:grid-cols-[200px_1fr] md:gap-6">
            <dt className="font-medium">{t.tools}</dt>
            <dd className="leading-relaxed text-muted">
              {Array.from(new Set(toolsConfig.categories.flatMap((c: any) => c.tools.map((tool: string) => tool.split(" — ")[0])))).join(", ")}
            </dd>
          </div>
        </dl>
      </Section>

      <Section id="about" title={t.about}>
        <p className="max-w-[640px] text-lg leading-relaxed">{about.description}</p>
        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
          {principles.map((principle: any) => (
            <div key={principle.title}>
              <dt className="font-semibold">{sentenceCase(principle.title)}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">
                {(principle.description ?? principle.desc ?? "").replaceAll("\n", " ")}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="lab" title={t.lab}>
        <ul className="-mt-4">
          {lab
            .filter((item: any) => !item.isSideProject)
            .map((item: any) => (
              <li key={item.slug} className="border-b border-line">
                <Link href={item.link || `/lab/${item.slug}`} className="group grid gap-1 py-4 md:grid-cols-[240px_1fr]">
                  <span className="font-medium group-hover:text-accent">{item.title.replace(/^\d+ — /, "")}</span>
                  <span className="text-muted">{item.subtitle}</span>
                </Link>
              </li>
            ))}
        </ul>
      </Section>

      <section id="contact" className="scroll-mt-16 border-t border-line bg-soft">
        <div className="mx-auto max-w-[1080px] px-6 py-20">
          <h2 className="max-w-[560px] text-3xl font-semibold tracking-tight md:text-4xl">{t.contact}</h2>
          <p className="mt-4 max-w-[520px] leading-relaxed text-muted">{contact.subheading.replaceAll("\n", " ")}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium">
            <a href={`mailto:${contact.email}`} className="rounded-lg bg-ink px-5 py-3 text-paper hover:bg-accent">
              {t.email}
            </a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-line bg-paper px-5 py-3 hover:border-ink">
              WhatsApp
            </a>
            {contact.github && (
              <a href={contact.github} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-line bg-paper px-5 py-3 hover:border-ink">
                GitHub
              </a>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

/* Data lama ditulis huruf kapital semua; di beranda ditampilkan normal. */
const keepUpper = new Set(["OG", "RM", "PT", "AI"]);

function titleCase(text: string) {
  return text.replace(/\p{Lu}{2,}/gu, (word) => (keepUpper.has(word) ? word : word[0] + word.slice(1).toLowerCase()));
}

function sentenceCase(text: string) {
  return text[0] + text.slice(1).toLowerCase();
}
