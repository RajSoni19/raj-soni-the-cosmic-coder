import { ExternalLink, Github, Lock, Sparkles } from "lucide-react";

type Project = {
  name: string;
  tag: string;
  description: string;
  tech: string[];
  highlights: string[];
  accent: string;
  github?: string;
  live?: string;
  role?: string;
  privateLabel?: string;
};

const projects: Project[] = [
  {
    name: "VET THE VAT",
    tag: "Freelance · UK Client SaaS",
    role: "Sole full-stack developer, end to end",
    description:
      "A VAT and purchasing SaaS for UK businesses, built for a UK client and live in production. Owners scan a PDF or photo of an invoice and Gemini reads the supplier, dates, line items and VAT, with Tesseract OCR as a fallback. Bank statements are matched to invoices, UK VAT numbers are validated with a one-click link to HMRC's official checker, supplier prices are compared across invoices, and accountant-ready Excel and PDF reports export by period. Each company's data is isolated with PostgreSQL row-level security, with team roles, Stripe subscriptions and a platform admin console.",
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Gemini AI", "Tesseract.js", "Stripe", "Tailwind CSS", "Docker"],
    live: "https://vet-thevat.vercel.app/",
    accent: "from-emerald-500/30 to-purple-500/30",
    highlights: ["AI Invoice Extraction", "Bank Matching", "Row-Level Security", "Stripe Billing"],
  },
  {
    name: "Livio",
    tag: "Company Project · 30K+ Users",
    role: "Backend developer (NestJS) at Cloudus Infotech",
    description:
      "A live random video-chat app with 30K+ users, 10K+ Google Play downloads and 150+ new users joining every day. Users tap once to meet someone new in a 1-on-1 video call, filter matches by gender and country, watch and host live streams, chat with 100+ AI characters, and send gifts with in-app coins. I work on the NestJS backend behind the app: real-time matchmaking, live streaming, AI chat, in-app coin purchases and the APIs for the admin panel.",
    tech: ["NestJS", "TypeScript", "Socket.IO", "WebRTC", "MySQL", "Redis", "Gemini AI"],
    live: "https://livioapp.live/",
    privateLabel: "Company project · private code",
    accent: "from-sky-500/30 to-purple-500/30",
    highlights: ["30K+ Users", "10K+ Downloads", "Real-time Matching", "AI Chat"],
  },
  {
    name: "PrepBridge",
    tag: "Featured · AI Platform",
    description:
      "A full-stack placement-preparation platform (MERN + Socket.IO) where students track DSA/CS/Aptitude roadmaps, build streaks and badges, collaborate in an anonymous community, and analyze their resume against job descriptions via a FastAPI + Groq LLM microservice. Includes a full admin panel with moderation, company management, and analytics dashboards.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "FastAPI", "Groq AI", "Gemini"],
    github: "https://github.com/RajSoni19/PrepBridge",
    accent: "from-purple-500/30 to-fuchsia-500/30",
    highlights: ["Real-time AI", "Resume Scoring", "OAuth + OTP"],
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-14 md:py-20 relative">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-6 mb-10 md:mb-16 reveal">
          <div className="max-w-2xl">
            <p className="section-eyebrow">02 — Selected Work</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl mt-3 tracking-tight leading-[1.05]">
              Things I've <span className="serif italic text-gradient">shipped.</span>
            </h2>
          </div>
          <a
            href="https://github.com/RajSoni19/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            See all on GitHub <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="space-y-8">
          {projects.map((p, i) => (
            <div key={p.name} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="group relative glass-card overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

                <div className="relative grid md:grid-cols-12 gap-6 md:gap-8 p-6 sm:p-8 md:p-10">
                  {/* Left: visual */}
                  <div className="md:col-span-5">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-secondary to-background border border-border/50 grid-bg flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                      <div className="relative text-center p-4 sm:p-6">
                        <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-primary mx-auto mb-3 animate-float" />
                        <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gradient break-words">
                          {p.name}
                        </div>
                        <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground mt-3">
                          {p.tag}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: content */}
                  <div className="md:col-span-7 flex flex-col">
                    <div className="flex items-baseline gap-3 mb-3">
                      <span className="mono text-xs text-primary">0{i + 1}</span>
                      <h3 className="text-2xl sm:text-3xl font-bold">{p.name}</h3>
                      {p.live && (
                        <span className="inline-flex items-center gap-1.5 self-center px-2.5 py-0.5 rounded-full text-[10px] mono uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Live
                        </span>
                      )}
                    </div>
                    {p.role && (
                      <p className="mono text-xs uppercase tracking-wider text-primary/80 mb-3">{p.role}</p>
                    )}
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">{p.description}</p>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {p.highlights.map((h) => (
                        <span key={h} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/30">
                          {h}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {p.tech.map((t) => (
                        <span key={t} className="text-[11px] mono px-2.5 py-1 rounded-md bg-secondary/60 border border-border text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 mt-auto">
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="Visit"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-primary text-primary-foreground text-sm font-medium btn-shine hover:scale-105 transition-transform"
                        >
                          Visit Live Site <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      {p.github ? (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="Code"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass hover:border-primary/50 text-sm font-medium transition-all"
                        >
                          Source Code <Github className="w-4 h-4" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-sm font-medium text-muted-foreground">
                          {p.privateLabel ?? "Client project · private code"} <Lock className="w-4 h-4" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
