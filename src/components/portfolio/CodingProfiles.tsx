import { Github, Code2, ArrowUpRight, Flame, GitBranch } from "lucide-react";

const profiles = [
  {
    Icon: Github,
    name: "GitHub",
    handle: "@RajSoni19",
    desc: "Open-source projects, full-stack builds and everything I ship in public.",
    href: "https://github.com/RajSoni19/",
    tags: [
      { Icon: GitBranch, label: "Full-stack repos" },
      { Icon: Code2, label: "MERN · AI · Next.js" },
    ],
    accent: "from-purple-500/25 to-fuchsia-500/20",
  },
  {
    Icon: Code2,
    name: "LeetCode",
    handle: "@raj-soni19",
    desc: "Sharpening data structures, algorithms and problem-solving — one challenge at a time.",
    href: "https://leetcode.com/u/rs4755524/",
    tags: [
      { Icon: Flame, label: "Consistent streak" },
      { Icon: Code2, label: "DSA · Problem solving" },
    ],
    accent: "from-amber-500/20 to-orange-500/15",
  },
];

export const CodingProfiles = () => {
  return (
    <section id="profiles" className="py-14 md:py-20 relative">
      <div className="container">
        <div className="max-w-2xl mb-10 md:mb-16 reveal">
          <p className="section-eyebrow">06 — Coding Profiles</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mt-3 tracking-tight leading-[1.05]">
            Where I <span className="serif italic text-gradient">code & compete.</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-base sm:text-lg">
            Proof of work over promises — follow along with what I build and solve.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
          {profiles.map((p, i) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="Open"
              className="group relative glass-card p-6 sm:p-8 overflow-hidden reveal"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all" />

              <div className="relative flex items-start justify-between">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
                  <p.Icon className="w-7 h-7" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
              </div>

              <div className="relative mt-6">
                <h3 className="text-2xl font-bold tracking-tight">{p.name}</h3>
                <p className="mono text-sm text-primary mt-1">{p.handle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">{p.desc}</p>
              </div>

              <div className="relative flex flex-wrap gap-2 mt-6 pt-5 border-t border-border/50">
                {p.tags.map(({ Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 text-[11px] mono px-2.5 py-1 rounded-md bg-secondary/60 border border-border text-muted-foreground"
                  >
                    <Icon className="w-3 h-3 text-primary" /> {label}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
