import { useEffect, useState } from "react";
import { ArrowDown, Code2, Github, Linkedin, Mail, MapPin } from "lucide-react";
import nebula from "@/assets/hero-nebula.jpg";

const roles = ["Full Stack Developer", "Problem Solver","Software Developer"];

export const Hero = () => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    const speed = deleting ? 50 : 90;
    const timeout = setTimeout(() => {
      if (!deleting && text === current) {
        setTimeout(() => setDeleting(true), 1600);
      } else if (deleting && text === "") {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      } else {
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIdx]);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-20">
      {/* background */}
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div
        className="absolute inset-0 opacity-30 mix-blend-screen"
        style={{ backgroundImage: `url(${nebula})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-float" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[140px] animate-float" style={{ animationDelay: "2s" }} />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass animate-fade-in">
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                <span className="relative rounded-full w-2 h-2 bg-primary" />
              </span>
              <span className="text-xs mono text-muted-foreground">Open to freelance projects &amp; full-time roles</span>
            </div>

            <div className="space-y-4">
              <p className="section-eyebrow animate-fade-in" style={{ animationDelay: "0.1s" }}>
                Hello world, I am
              </p>
              <h1 className="text-[2.75rem] xs:text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tighter leading-[0.95] animate-fade-in" style={{ animationDelay: "0.2s" }}>
                Raj <span className="serif italic font-normal text-gradient animate-gradient">Soni.</span>
              </h1>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-light text-muted-foreground animate-fade-in" style={{ animationDelay: "0.3s" }}>
                I am{" "}
                <span className="text-foreground font-medium">
                  {text}
                  <span className="animate-blink text-primary">|</span>
                </span>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed animate-fade-in" style={{ animationDelay: "0.4s" }}>
              Crafting end-to-end web experiences with the MERN stack and AI. From scalable backends to pixel-perfect interfaces — I turn complex ideas into elegant, production-ready products.
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4 animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <a
                href="#projects"
                data-cursor="View"
                className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gradient-primary text-primary-foreground text-sm sm:text-base font-semibold btn-shine hover:scale-105 transition-transform shadow-elegant"
              >
                View My Work
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full glass hover:border-primary/50 transition-all text-sm sm:text-base font-medium"
              >
                Get In Touch
              </a>
            </div>

            <div className="flex items-center flex-wrap gap-4 sm:gap-6 pt-2 sm:pt-4 animate-fade-in" style={{ animationDelay: "0.6s" }}>
              <a href="https://github.com/RajSoni19/" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 inline-block">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/raj-soni19/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 inline-block">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://leetcode.com/u/rs4755524/" target="_blank" rel="noreferrer" aria-label="LeetCode" className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 inline-block">
                <Code2 className="w-5 h-5" />
              </a>
              <a href="mailto:rajsoniit19@gmail.com" aria-label="Email" className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 inline-block">
                <Mail className="w-5 h-5" />
              </a>
              <span className="h-4 w-px bg-border" />
              <span className="text-xs mono text-muted-foreground inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" /> Vadodara, Gujarat, India · Multinational clients
              </span>
            </div>
          </div>

          {/* Right - terminal card */}
          <div className="lg:col-span-5 animate-scale-in w-full max-w-full overflow-hidden" style={{ animationDelay: "0.4s" }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-primary rounded-3xl blur-2xl opacity-30 animate-pulse-glow" />
              <div className="relative glass-card p-4 sm:p-6 mono text-sm overflow-x-auto">
                <div className="flex items-center gap-2 pb-4 border-b border-border/50">
                  <span className="w-3 h-3 rounded-full" style={{ background: "hsl(0 70% 60%)" }} />
                  <span className="w-3 h-3 rounded-full" style={{ background: "hsl(45 90% 60%)" }} />
                  <span className="w-3 h-3 rounded-full" style={{ background: "hsl(140 60% 55%)" }} />
                  <span className="text-xs text-muted-foreground ml-3">~/raj-soni — zsh</span>
                </div>
                <div className="pt-4 space-y-2 text-xs sm:text-sm leading-relaxed">
                  <p><span className="text-primary">$</span> <span className="text-muted-foreground">whoami</span></p>
                  <p className="text-foreground pl-3">raj_soni</p>
                  <p><span className="text-primary">$</span> <span className="text-muted-foreground">cat profile.json</span></p>
                  <pre className="pl-3 text-foreground/90 text-[11px] sm:text-xs">{`{
  "role": "AI Full Stack Developer",
  "stack": ["Next.js", "NestJS", "PostgreSQL"],
  "focus": ["AI", "Real-time", "Scale"],
  "education": "B.Tech IT '27",
  "honors": "🥇 Gold Medalist"
}`}</pre>
                  <p><span className="text-primary">$</span> <span className="text-muted-foreground">status</span></p>
                  <p className="pl-3 text-primary">● Available · Open to relocate<span className="animate-blink">_</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] mono uppercase tracking-widest">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </div>
      </a>
    </section>
  );
};
