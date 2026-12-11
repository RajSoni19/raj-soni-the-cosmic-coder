import { Briefcase, GraduationCap } from "lucide-react";

const work = [
  {
    role: "AI Full Stack Engineer",
    company: "Cloudus Infotech Pvt. Ltd.",
    location: "Full-time",
    period: "Present",
    current: true,
    points: [
      "Building AI-powered, full-stack products from the ground up — owning everything from database schema and API design to the final pixel of the UI.",
      "Shipping LLM features into real product workflows using structured prompt engineering, guaranteeing reliable JSON outputs and graceful fallbacks.",
      "Designing scalable Nest.js + Next.js services with secure authentication, real-time data and a clean, modular architecture teams can build on.",
      "Collaborating directly with the team to turn product ideas into production releases on tight, iterative cycles.",
    ],
    tech: ["Next.js", "Nest.js", "React", "Node.js", "AI / LLMs", "TypeScript"],
  },
  {
    role: "Freelance Full Stack Developer",
    company: "VET THE VAT (UK client)",
    location: "Remote",
    period: "2026",
    points: [
      "Built VET THE VAT end to end as the sole developer: a VAT and purchasing SaaS for UK small businesses, from database design to the final UI.",
      "Shipped AI invoice and bank-statement extraction with Gemini structured outputs, a model fallback and Tesseract OCR for scanned documents.",
      "Designed multi-tenant PostgreSQL with row-level security, custom authentication, team roles and Stripe subscription billing.",
      "Delivered bank payment matching, UK VAT number validation, supplier price comparison and Excel/PDF VAT reports.",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Gemini AI", "Stripe", "Docker"],
  },
  {
    role: "Frontend Developer Intern",
    company: "Param Group of Companies",
    location: "Vadodara, Gujarat · Onsite",
    period: "May – Jun 2025",
    points: [
      "Built responsive React.js + Tailwind UIs for UChatGlobal & Param Academy.",
      "Designed dashboard, SMS analytics & campaign management interfaces.",
      "Implemented robust form validation with Formik & Yup.",
      "Developed Classroom, Batches & Streams modules for the student portal.",
    ],
    tech: ["React.js", "Tailwind", "Formik", "Yup"],
  },
  {
    role: "Teaching Intern",
    company: "Coding Jr",
    location: "Remote",
    period: "Dec 2022 – Mar 2023",
    points: [
      "Mentored 80+ students in programming fundamentals & Java.",
      "Designed structured curriculum that improved comprehension by 75%.",
      "Facilitated collaborative coding exercises across diverse groups.",
    ],
    tech: ["Java", "Web Dev", "Mentoring"],
  },
];

const education = [
  {
    degree: "B.Tech — Information Technology",
    school: "Charusat University, Anand",
    period: "2024 – 2027",
  },
  {
    degree: "Diploma — Information Technology",
    school: "Parul University · 🥇 Gold Medalist",
    period: "2021 – 2024",
  },
 
];

export const Experience = () => {
  return (
    <section id="experience" className="py-14 md:py-20 relative">
      <div className="container">
        <div className="max-w-2xl mb-10 md:mb-16 reveal">
          <p className="section-eyebrow">03 — Journey</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mt-3 tracking-tight leading-[1.05]">
The road <span className="serif italic text-gradient">so far.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Work timeline */}
          <div className="reveal">
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Experience</h3>
            </div>
            <div className="relative pl-8 border-l border-border/60 space-y-8">
              {work.map((w, i) => (
                <div key={i} className="relative">
                  <span className="absolute -left-[34px] top-2 w-3 h-3 rounded-full bg-gradient-primary ring-4 ring-background">
                    {w.current && (
                      <span className="absolute inset-0 rounded-full bg-primary animate-ping" />
                    )}
                  </span>
                  <div className="glass-card p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h4 className="text-base sm:text-lg font-semibold flex items-center gap-2">
                        {w.role}
                        {w.current && (
                          <span className="text-[10px] mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                            Now
                          </span>
                        )}
                      </h4>
                      <span className="text-xs mono text-primary">{w.period}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      {w.company} · <span className="text-foreground/70">{w.location}</span>
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {w.points.map((p, j) => (
                        <li key={j} className="flex gap-2">
                          <span className="text-primary mt-1.5">▸</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border/50">
                      {w.tech.map((t) => (
                        <span key={t} className="text-[11px] mono px-2 py-1 rounded-md bg-primary/10 text-primary">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education timeline */}
          <div className="reveal" style={{ transitionDelay: "150ms" }}>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Education</h3>
            </div>
            <div className="relative pl-8 border-l border-border/60 space-y-8">
              {education.map((e, i) => (
                <div key={i} className="relative">
                  <span className="absolute -left-[34px] top-2 w-3 h-3 rounded-full bg-gradient-primary ring-4 ring-background" />
                  <div className="glass-card p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h4 className="text-base sm:text-lg font-semibold">{e.degree}</h4>
                      <span className="text-xs mono text-primary">{e.period}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{e.school}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
