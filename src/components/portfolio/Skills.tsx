const skillGroups = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "Java", "Python", "SQL"] },
  { title: "Frontend", items: ["React.js", "Next.js", "Redux Toolkit", "Tailwind CSS", "HTML5", "CSS3", "Responsive UI"] },
  { title: "Backend", items: ["Node.js", "Express.js", "Nest.js", "FastAPI", "REST APIs", "Socket.IO", "JWT / OAuth"] },
  { title: "Databases", items: ["MongoDB", "PostgreSQL", "Supabase"] },
  { title: "Cloud & DevOps", items: ["AWS", "Docker"] },
  { title: "Tools", items: ["Git", "GitHub", "GitLab", "Postman"] },
];

const marqueeItems = [
  "React", "Next.js", "Node.js", "Nest.js", "TypeScript", "MongoDB", "PostgreSQL",
  "Express", "Socket.IO", "FastAPI", "Tailwind", "AWS", "Docker", "Java", "Python",
  "Redux", "Supabase", "GitLab",
];

export const Skills = () => {
  return (
    <section id="skills" className="py-14 md:py-20 relative">
      <div className="container">
        <div className="max-w-2xl mb-10 md:mb-16 reveal">
          <p className="section-eyebrow">02 — Tech Stack</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mt-3 tracking-tight leading-[1.05]">
The stack behind <span className="serif italic text-gradient">every build.</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-base sm:text-lg">
            A polyglot developer comfortable across the stack — from low-level data design to delightful interfaces.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((g, i) => (
            <div key={g.title} className="glass-card p-6 reveal group" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-semibold text-lg">{g.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="px-3 py-1.5 text-xs mono rounded-full bg-secondary/60 border border-border hover:border-primary/50 hover:text-primary hover:bg-primary/10 transition-all cursor-default"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Marquee */}
        <div className="mt-12 md:mt-16 relative overflow-hidden py-6 reveal">
          <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex gap-6 sm:gap-8 animate-marquee whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((it, i) => (
              <span key={i} className="text-xl sm:text-2xl md:text-3xl font-bold mono text-muted-foreground/40 hover:text-primary transition-colors">
                {it} <span className="text-primary/40 mx-2">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
