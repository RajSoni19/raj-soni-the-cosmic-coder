import { Github, Linkedin, Mail, MapPin, ArrowUpRight } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-28 relative">
      <div className="container">
        <div className="relative glass-card p-10 md:p-16 overflow-hidden reveal">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/30 rounded-full blur-[120px]" />
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />

          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-eyebrow">06 — Let's Connect</p>
              <h2 className="text-5xl md:text-6xl font-extrabold mt-4 tracking-tighter leading-[0.95]">
                Have a project<br />
                <span className="text-gradient">in mind?</span>
              </h2>
              <p className="text-muted-foreground text-lg mt-6 max-w-md">
                I'm currently open to full-time roles, internships and freelance collaborations. Whether it's an idea, a job offer, or just a hello — my inbox is always open.
              </p>

              <a
                href="mailto:rajsoniit@gmail.com"
                className="group inline-flex items-center gap-3 mt-8 px-7 py-4 rounded-full bg-gradient-primary text-primary-foreground font-semibold btn-shine shadow-elegant hover:scale-105 transition-transform"
              >
                <Mail className="w-5 h-5" />
                rajsoniit@gmail.com
                <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </a>
            </div>

            <div className="space-y-3">
              {[
                { Icon: Mail, label: "Email", value: "rajsoniit@gmail.com", href: "mailto:rajsoniit@gmail.com" },
                { Icon: Linkedin, label: "LinkedIn", value: "/in/raj-soni19", href: "https://www.linkedin.com/in/raj-soni19/" },
                { Icon: Github, label: "GitHub", value: "@RajSoni19", href: "https://github.com/RajSoni19/" },
                { Icon: MapPin, label: "Location", value: "Vadodara, India · Open to relocation", href: "#" },
              ].map(({ Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-4 p-5 rounded-2xl glass hover:border-primary/50 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs mono uppercase tracking-wider text-muted-foreground">{label}</div>
                    <div className="font-medium truncate">{value}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <footer className="mt-16 pt-8 border-t border-border/50 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Raj Soni. Crafted with React, Tailwind & ✦ ambition.</p>
          <p className="mono text-xs">Designed and built in Vadodara, India.</p>
        </footer>
      </div>
    </section>
  );
};
