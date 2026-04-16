import { MapPin, Sparkles } from "lucide-react";
import portrait from "@/assets/about-portrait.jpg";

export const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] md:w-[500px] h-[400px] md:h-[500px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[300px] md:w-[400px] h-[300px] md:h-[400px] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />

      <div className="container relative">
        <div className="text-center mb-12 md:mb-16 reveal">
          <p className="section-eyebrow justify-center">01 — About</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mt-3 tracking-tighter leading-[1.05]">
            A brief intro, <span className="text-gradient">who am I?</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Portrait card */}
          <div className="lg:col-span-5 reveal">
            <div className="relative group">
              <div className="absolute -inset-3 bg-gradient-primary rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity" />
              <div className="relative overflow-hidden rounded-3xl glass-card p-2">
                <img
                  src={portrait}
                  alt="Raj Soni presenting at a tech event"
                  className="w-full h-[380px] sm:h-[460px] lg:h-[560px] object-cover rounded-2xl group-hover:scale-[1.02] transition-transform duration-700"
                  loading="lazy"
                />
                {/* Floating tag */}
                <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0">
                    RS
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm truncate">Raj Soni</div>
                    <div className="text-xs text-muted-foreground mono truncate">Building · Speaking · Mentoring</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Narrative */}
          <div className="lg:col-span-7 reveal space-y-6">
            <p className="text-2xl md:text-3xl font-light leading-snug text-foreground/95">
              I am a <span className="text-gradient font-semibold">builder, a creator</span> and love to turn ideas into reality.
            </p>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              I have set up my path to pursue the things that excite me the most. Working on code has become my passion — and I look forward to converting it into my profession. I obsess over <span className="text-foreground font-medium">clean architecture</span>, real-time systems, and shipping products that <span className="text-foreground italic">actually feel good to use.</span>
            </p>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Currently pursuing my <span className="text-foreground font-medium">B.Tech in Information Technology at Charusat University</span>, after earning a <span className="text-primary font-medium">🥇 Gold Medal</span> in my Diploma at Parul University. Deeply interested in <span className="text-primary">AI, the MERN stack, and working with LLMs</span> — from{" "}
              <span className="text-primary">PrepBridge</span> (an AI mock-interview engine) to{" "}
              <span className="text-primary">Invenza</span> (an inventory SaaS).
            </p>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              I love to build anything and everything — <span className="text-foreground italic">just give me an idea.</span>
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-border/40">
              <div className="flex items-center gap-2 text-sm mono text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                Vadodara, India · Open to relocation
              </div>
              <div className="flex items-center gap-2 text-sm mono text-muted-foreground">
                <Sparkles className="w-4 h-4 text-primary" />
                Engineering · Design · Mentorship
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
