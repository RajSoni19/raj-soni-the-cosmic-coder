import { Code2, Sparkles, MapPin, GraduationCap } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-14 md:py-20 relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/15 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/15 blur-[140px] pointer-events-none" />

      <div className="container relative">
        {/* Heading */}
        <div className="text-center mb-10 md:mb-14 reveal max-w-3xl mx-auto">
          <p className="section-eyebrow justify-center">01 — About Me</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mt-4 tracking-tighter leading-[1.02]">
            Engineer by craft, <br className="hidden sm:block" />
            <span className="serif italic font-normal text-gradient">creator by nature.</span>
          </h2>
        </div>

        {/* Story */}
        <div className="max-w-3xl mx-auto reveal space-y-6">
          <p className="section-eyebrow">My Story</p>
          <h3 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
            Curious mind, <span className="serif italic font-normal text-gradient">relentless builder.</span>
          </h3>
          <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
            <p>
              My journey started with a simple itch: I didn't just want to use software — I wanted to understand exactly how it worked, then build it better. That curiosity carried me from a <span className="text-foreground font-medium">gold-medal Diploma</span> to a <span className="text-foreground font-medium">B.Tech in IT at Charusat University</span>.
            </p>
            <p>
              Today I work as an <span className="text-foreground font-medium">AI Full Stack Engineer at Cloudus Infotech</span> in <span className="text-foreground font-medium">Vadodara, Gujarat, India</span>, shipping real, AI-powered products end to end for <span className="text-foreground font-medium">multinational clients across India, the US and the Middle East</span>. As a freelancer I built <span className="text-foreground font-medium">VET THE VAT</span>, a VAT and invoicing SaaS for UK businesses, end to end. At Cloudus I work on the backend of <span className="text-foreground font-medium">Livio</span>, a live random video-chat app on Android, and on my own I built <span className="text-foreground font-medium">PrepBridge</span>, an AI interview-prep engine.
            </p>
            <p>
              I move fast, sweat the details, and treat every project like it has my name on it — because it does. Hackathon wins, side projects, late-night refactors: it's all the same drive to <span className="text-foreground font-medium">build things people genuinely love to use</span>.
            </p>
            <p className="text-foreground italic">
              Give me an idea — I'll give you a working prototype by the weekend.
            </p>
          </div>

          {/* Quick facts */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
            <div className="flex items-center gap-3 p-3 rounded-xl glass">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <div className="text-xs mono text-muted-foreground">Vadodara, Gujarat, India</div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl glass">
              <GraduationCap className="w-4 h-4 text-primary shrink-0" />
              <div className="text-xs mono text-muted-foreground">B.Tech IT · '27</div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl glass">
              <Code2 className="w-4 h-4 text-primary shrink-0" />
              <div className="text-xs mono text-muted-foreground">Full Stack + AI</div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl glass">
              <Sparkles className="w-4 h-4 text-primary shrink-0" />
              <div className="text-xs mono text-muted-foreground">Open to relocate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
