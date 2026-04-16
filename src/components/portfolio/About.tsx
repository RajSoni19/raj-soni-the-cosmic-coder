import { MapPin, Sparkles } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />

      <div className="container relative">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 reveal lg:sticky lg:top-32">
            <p className="section-eyebrow">01 — About</p>
            <h2 className="text-4xl lg:text-6xl font-bold mt-3 tracking-tight leading-[1.05]">
              A developer who treats{" "}
              <span className="text-gradient">code as craft.</span>
            </h2>
            <div className="flex items-center gap-2 mt-6 text-sm mono text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              Vadodara, India · Open to relocation
            </div>
          </div>

          <div className="lg:col-span-7 reveal">
            <div className="relative">
              {/* Vertical accent line */}
              <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent" />

              <div className="space-y-8 pl-8">
                <div className="relative">
                  <span className="absolute -left-[34px] top-2 w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_15px_hsl(var(--primary))]" />
                  <p className="text-xl lg:text-2xl text-foreground/90 leading-relaxed font-light">
                    Hey, I'm <span className="text-gradient font-semibold">Raj Soni</span> — a Full Stack Developer obsessed with turning complex problems into <span className="text-foreground italic">elegant, shippable products.</span>
                  </p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[34px] top-2 w-2.5 h-2.5 rounded-full bg-primary/60" />
                  <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                    I live in the <span className="text-foreground font-medium">MERN ecosystem</span> — architecting real-time platforms, AI-powered tools, and enterprise dashboards. From{" "}
                    <span className="text-primary">PrepBridge</span> (an AI mock-interview engine) to{" "}
                    <span className="text-primary">Invenza</span> (an inventory SaaS), I build with intent: clean architecture, SOLID principles, and pixel-honest UI.
                  </p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[34px] top-2 w-2.5 h-2.5 rounded-full bg-primary/40" />
                  <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                    Currently wrapping my <span className="text-foreground">B.Tech in IT at Charusat University</span>, after earning a{" "}
                    <span className="text-primary font-medium">🥇 Gold Medal</span> in my Diploma at Parul University. Off the keyboard, I mentor 80+ students, chase hackathon podiums, and study systems that scale.
                  </p>
                </div>
              </div>
            </div>

            {/* Signature tag */}
            <div className="mt-10 flex items-center gap-3 pl-8">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="mono text-sm text-muted-foreground">
                Engineering · Design · Mentorship
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
