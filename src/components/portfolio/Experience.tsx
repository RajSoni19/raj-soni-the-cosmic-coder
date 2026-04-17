import { Briefcase, GraduationCap } from "lucide-react";

const work = [
  {
    role: "Frontend Developer Intern",
    company: "Param Group of Companies",
    location: "Vadodara · Onsite",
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
    period: "2021 – 2025",
    points: [
      "Specializing in systems design, AI/ML, and full-stack product engineering.",
      "Active member of coding clubs; consistent academic performer across semesters.",
      "Built capstone projects integrating MERN stack with real-time and AI features.",
    ],
    tags: ["CGPA: 8.5+", "IT Core", "AI Electives"],
  },
  {
    degree: "Diploma — Information Technology",
    school: "Parul University",
    period: "2018 – 2021",
    points: [
      "Awarded 🥇 Gold Medal for the highest academic performance across the IT batch.",
      "Built strong foundations in DSA, DBMS, OOP, and web technologies.",
      "Led multiple mini-projects in Java and web development during the program.",
    ],
    tags: ["Gold Medalist", "Top of Batch", "Distinction"],
  },
  {
    degree: "Certifications",
    school: "NPTEL — IIT / IISc Programme",
    period: "Verified",
    points: [
      "NPTEL — Database Management Systems (DBMS) — Elite certified.",
      "NPTEL — Data Structures & Algorithms with Java — Elite certified.",
      "Continuously upskilling in System Design, Cloud (AWS), and AI engineering.",
    ],
    tags: ["DBMS", "DSA · Java", "Elite"],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="container">
        <div className="max-w-2xl mb-10 md:mb-16 reveal">
          <p className="section-eyebrow">03 — Journey</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
            Where I've <span className="text-gradient">learned & built.</span>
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
                  <span className="absolute -left-[34px] top-2 w-3 h-3 rounded-full bg-gradient-primary ring-4 ring-background" />
                  <div className="glass-card p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h4 className="text-base sm:text-lg font-semibold">{w.role}</h4>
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
                    <p className="text-sm text-muted-foreground mb-4">{e.school}</p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {e.points.map((p, j) => (
                        <li key={j} className="flex gap-2">
                          <span className="text-primary mt-1.5">▸</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border/50">
                      {e.tags.map((t) => (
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
        </div>
      </div>
    </section>
  );
};
