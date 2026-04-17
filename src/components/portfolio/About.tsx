import { Code2, Cpu, Rocket, Sparkles, MapPin, GraduationCap, Trophy, Zap } from "lucide-react";

const stats = [
  { value: "15+", label: "Projects Shipped", Icon: Rocket },
  { value: "3+", label: "Hackathon Wins", Icon: Trophy },
  { value: "10+", label: "Technologies", Icon: Cpu },
  { value: "∞", label: "Cups of Chai", Icon: Zap },
];

const principles = [
  {
    Icon: Code2,
    title: "Clean Architecture",
    desc: "I write code that other engineers actually want to read — modular, typed, and built to scale.",
  },
  {
    Icon: Sparkles,
    title: "Design-Obsessed",
    desc: "Pixels matter. I sweat micro-interactions, spacing, and motion until the product feels alive.",
  },
  {
    Icon: Cpu,
    title: "AI-Native Mindset",
    desc: "I build with LLMs as first-class citizens — RAG, agents, and real-time inference baked in.",
  },
  {
    Icon: Rocket,
    title: "Ship, Then Iterate",
    desc: "Velocity beats perfection. I ship working slices fast, then refine with real user feedback.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/15 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/15 blur-[140px] pointer-events-none" />

      <div className="container relative">
        {/* Heading */}
        <div className="text-center mb-14 md:mb-20 reveal max-w-3xl mx-auto">
          <p className="section-eyebrow justify-center">01 — About Me</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mt-4 tracking-tighter leading-[1.02]">
            Engineer by craft, <br className="hidden sm:block" />
            <span className="text-gradient">creator by nature.</span>
          </h2>
        </div>

        {/* Manifesto — big editorial quote */}
        <div className="reveal max-w-5xl mx-auto mb-16 md:mb-24">
          <div className="relative">
            <div className="absolute -left-2 -top-6 md:-left-6 md:-top-10 text-7xl md:text-9xl text-primary/20 mono leading-none select-none">"</div>
            <p className="relative text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light leading-[1.25] tracking-tight text-foreground/95">
              I'm a <span className="text-gradient font-semibold">builder</span> who believes great software is part engineering, part art. I obsess over <span className="text-foreground font-medium italic">how things feel</span> — the loading states, the hover micro-interactions, the moment a user smiles and thinks <span className="text-primary">"damn, this is good."</span>
            </p>
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-24 reveal">
          {stats.map(({ value, label, Icon }) => (
            <div
              key={label}
              className="group relative glass-card p-5 md:p-7 text-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity" />
              <Icon className="w-5 h-5 md:w-6 md:h-6 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-3xl md:text-5xl font-extrabold text-gradient tracking-tighter">
                {value}
              </div>
              <div className="text-[10px] md:text-xs mono uppercase tracking-widest text-muted-foreground mt-2">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Two-column: Story + Principles */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Story */}
          <div className="lg:col-span-5 reveal lg:sticky lg:top-28 space-y-6">
            <p className="section-eyebrow">My Story</p>
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
              From a <span className="text-gradient">Gold Medal</span> to building AI products.
            </h3>
            <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                I started with a Diploma in IT at <span className="text-foreground font-medium">Parul University</span>, where I graduated as a <span className="text-primary font-semibold">🥇 Gold Medalist</span>. Now I'm pursuing my <span className="text-foreground font-medium">B.Tech in IT at Charusat University</span>, going deeper into systems, AI, and product design.
              </p>
              <p>
                Along the way I've built <span className="text-foreground font-medium">PrepBridge</span> — an AI mock-interview engine — and <span className="text-foreground font-medium">Invenza</span>, a full inventory SaaS. I've competed in hackathons, mentored juniors, and shipped side projects almost every month.
              </p>
              <p className="text-foreground italic">
                Give me an idea — I'll give you a prototype by the weekend.
              </p>
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              <div className="flex items-center gap-3 p-3 rounded-xl glass">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <div className="text-xs mono text-muted-foreground">Vadodara, India</div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl glass">
                <GraduationCap className="w-4 h-4 text-primary shrink-0" />
                <div className="text-xs mono text-muted-foreground">B.Tech IT · '25</div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl glass">
                <Trophy className="w-4 h-4 text-primary shrink-0" />
                <div className="text-xs mono text-muted-foreground">Gold Medalist</div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl glass">
                <Sparkles className="w-4 h-4 text-primary shrink-0" />
                <div className="text-xs mono text-muted-foreground">Open to relocate</div>
              </div>
            </div>
          </div>

          {/* Principles */}
          <div className="lg:col-span-7 reveal space-y-4">
            <p className="section-eyebrow">How I Build</p>
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-6">
              Four principles I <span className="text-gradient">live by.</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              {principles.map(({ Icon, title, desc }, i) => (
                <div
                  key={title}
                  className="group relative glass-card p-6 overflow-hidden"
                >
                  <div className="absolute top-3 right-4 mono text-[10px] text-muted-foreground/60">
                    0{i + 1}
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-lg mb-2 tracking-tight">{title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
