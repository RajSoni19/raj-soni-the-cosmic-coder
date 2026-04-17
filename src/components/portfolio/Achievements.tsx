import { Trophy, Medal, Award, Star } from "lucide-react";

const items = [
  {
    Icon: Trophy,
    rank: "🥇 1st Place",
    title: "Techno Tesla 1.0",
    sub: "National Level Technical Competition",
  },
  {
    Icon: Medal,
    rank: "Top 50 / 800+",
    title: "Odoo Hackathon",
    sub: "National Level Hackathon",
  },
  {
    Icon: Star,
    rank: "Top 10",
    title: "Nexthon Hackathon",
    sub: "GCET",
  },
  {
    Icon: Award,
    rank: "🥇 Gold Medalist",
    title: "Diploma — IT",
    sub: "Parul University · Highest Academic Honour",
  },
];

export const Achievements = () => {
  return (
    <section id="achievements" className="py-20 md:py-28 relative">
      <div className="container">
        <div className="max-w-2xl mb-10 md:mb-16 reveal">
          <p className="section-eyebrow">05 — Achievements</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mt-3 tracking-tight leading-[1.05]">
            Recognition & <span className="serif italic text-gradient">awards.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {items.map(({ Icon, rank, title, sub }, i) => (
            <div
              key={title}
              className="glass-card p-6 reveal relative overflow-hidden group"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all" />
              <Icon className="w-8 h-8 text-primary mb-4 relative" />
              <div className="mono text-xs text-primary mb-2 relative">{rank}</div>
              <h3 className="font-semibold text-lg relative">{title}</h3>
              <p className="text-sm text-muted-foreground mt-1 relative">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
