import { ExternalLink, Github, Sparkles } from "lucide-react";

const projects = [
  {
    name: "PrepBridge",
    tag: "Featured · AI Platform",
    description:
      "Full-stack AI placement preparation platform with real-time mock interviews powered by Socket.IO and intelligent feedback from Groq Llama 3.3 + Google Gemini. Features a FastAPI ML microservice for resume scoring and a complete JWT + OTP + OAuth auth system, built on a 3-tier SOLID architecture.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "FastAPI", "Groq AI", "Gemini"],
    live: "https://prepbridge-pb4nax6yy-rajs-projects-585e61b7.vercel.app/",
    github: "https://github.com/RajSoni19/PrepBridge",
    accent: "from-purple-500/30 to-fuchsia-500/30",
    highlights: ["Real-time AI", "Resume Scoring", "OAuth + OTP"],
  },
  {
    name: "Invenza",
    tag: "Enterprise · SaaS",
    description:
      "An enterprise-grade inventory management SaaS built on the PERN stack. Real-time stock tracking with low-stock alerts, advanced search & filter, and an analytics dashboard. PostgreSQL via Supabase replaces fragile manual stock sheets for growing businesses.",
    tech: ["React", "Node.js", "Express", "PostgreSQL", "Supabase"],
    github: "https://github.com/RajSoni19/Inventory-Management-System",
    accent: "from-indigo-500/30 to-purple-500/30",
    highlights: ["Real-time Stock", "Analytics", "Multi-tenant Ready"],
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-6 mb-10 md:mb-16 reveal">
          <div className="max-w-2xl">
            <p className="section-eyebrow">04 — Selected Work</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl mt-3 tracking-tight leading-[1.05]">
              Projects I'm <span className="serif italic text-gradient">proud of.</span>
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
                    </div>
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
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-primary text-primary-foreground text-sm font-medium btn-shine hover:scale-105 transition-transform"
                        >
                          Live Demo <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass hover:border-primary/50 text-sm font-medium transition-all"
                      >
                        Source Code <Github className="w-4 h-4" />
                      </a>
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
