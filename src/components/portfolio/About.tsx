import { GraduationCap, Award, Code2 } from "lucide-react";

const stats = [
  { label: "Years Coding", value: "4+" },
  { label: "Projects Shipped", value: "15+" },
  { label: "Students Mentored", value: "80+" },
  { label: "Hackathons Won", value: "4" },
];

export const About = () => {
  return (
    <section id="about" className="py-28 relative">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 reveal">
            <p className="section-eyebrow">01 — About</p>
            <h2 className="text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              A developer who treats <span className="text-gradient">code as craft.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 reveal">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm <span className="text-foreground font-medium">Raj Soni</span>, a Full Stack Developer based in Vadodara, India. I specialize in the MERN stack and love building products that blend smart engineering with thoughtful design — from real-time mock interview platforms to enterprise inventory systems.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm currently completing my <span className="text-foreground">B.Tech in Information Technology</span> at Charusat University, after earning a <span className="text-primary">Gold Medal</span> in my Diploma at Parul University. When I'm not shipping code, I'm mentoring students or sharpening my skills on hackathon arenas.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {stats.map((s, i) => (
                <div key={s.label} className="glass-card p-5 text-center reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="text-3xl font-bold text-gradient">{s.value}</div>
                  <div className="text-xs mono text-muted-foreground mt-1 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-3 gap-4 pt-6">
              {[
                { Icon: Code2, title: "Engineering", desc: "Clean architecture & SOLID principles." },
                { Icon: GraduationCap, title: "Learning", desc: "NPTEL DBMS · DSA in Java." },
                { Icon: Award, title: "Recognition", desc: "Gold Medalist & Hackathon Winner." },
              ].map(({ Icon, title, desc }) => (
                <div key={title} className="glass-card p-5">
                  <Icon className="w-6 h-6 text-primary mb-3" />
                  <div className="font-semibold">{title}</div>
                  <div className="text-sm text-muted-foreground mt-1">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
