import { useState } from "react";
import { Github, Linkedin, Mail, MapPin, ArrowUpRight, Send, Loader2 } from "lucide-react";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().trim().email("Invalid email").max(255, "Email too long"),
  message: z.string().trim().min(5, "Message is too short").max(1000, "Message too long"),
});

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((i) => {
        if (i.path[0]) fieldErrors[i.path[0] as string] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSending(true);

    // Open user's email client with prefilled message (no backend required)
    const subject = encodeURIComponent(`Portfolio inquiry from ${result.data.name}`);
    const body = encodeURIComponent(
      `Hi Raj,\n\n${result.data.message}\n\n— ${result.data.name}\n${result.data.email}`
    );

    setTimeout(() => {
      window.location.href = `mailto:rajsoniit19@gmail.com?subject=${subject}&body=${body}`;
      setSending(false);
      toast({
        title: "Opening your email app ✦",
        description: "Your message is ready to send to Raj.",
      });
      setForm({ name: "", email: "", message: "" });
    }, 600);
  };

  return (
    <section id="contact" className="py-14 md:py-20 relative">
      <div className="container">
        <div className="relative glass-card p-6 sm:p-10 md:p-16 overflow-hidden reveal">
          <div className="absolute -top-20 -right-20 w-72 md:w-96 h-72 md:h-96 bg-primary/30 rounded-full blur-[120px]" />
          <div className="absolute -bottom-20 -left-20 w-72 md:w-96 h-72 md:h-96 bg-accent/20 rounded-full blur-[120px]" />

          <div className="relative grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            {/* Left — pitch + contact links */}
            <div>
              <p className="section-eyebrow">07 — Let's Talk</p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mt-4 tracking-tighter leading-[0.95]">
                Let's build<br />
                <span className="serif italic font-normal text-gradient">something great together.</span>
              </h2>
              <p className="text-muted-foreground text-base md:text-lg mt-6 max-w-md">
                Based in Vadodara, Gujarat, India — working with multinational clients across time zones. I'm currently open to full-time roles and freelance collaborations. Drop a message — I usually reply within 24 hours.
              </p>

              <div className="space-y-3 mt-8">
                {[
                  { Icon: Mail, label: "Email", value: "rajsoniit19@gmail.com", href: "mailto:rajsoniit19@gmail.com" },
                  { Icon: Linkedin, label: "LinkedIn", value: "/in/raj-soni19", href: "https://www.linkedin.com/in/raj-soni19/" },
                  { Icon: Github, label: "GitHub", value: "@RajSoni19", href: "https://github.com/RajSoni19/" },
                  { Icon: MapPin, label: "Location", value: "Vadodara, Gujarat, India · Remote worldwide" },
                ].map(({ Icon, label, value, href }) => {
                  const cls = "group flex items-center gap-4 p-4 rounded-2xl glass hover:border-primary/50 transition-all";
                  const content = (
                    <>
                      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] mono uppercase tracking-wider text-muted-foreground">{label}</div>
                        <div className="font-medium truncate text-sm">{value}</div>
                      </div>
                      {href && (
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0" />
                      )}
                    </>
                  );
                  return href ? (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className={cls}
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={label} className={cls}>
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right — Contact form */}
            <form onSubmit={handleSubmit} className="space-y-5 glass rounded-3xl p-6 sm:p-8">
              <div>
                <label htmlFor="name" className="text-xs mono uppercase tracking-wider text-muted-foreground mb-2 block">
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full bg-transparent border-0 border-b border-border/60 py-3 text-base text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                  maxLength={100}
                />
                {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="text-xs mono uppercase tracking-wider text-muted-foreground mb-2 block">
                  Your Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="example@gmail.com"
                  className="w-full bg-transparent border-0 border-b border-border/60 py-3 text-base text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                  maxLength={255}
                />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="text-xs mono uppercase tracking-wider text-muted-foreground mb-2 block">
                  Tell me your idea
                </label>
                <textarea
                  id="message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="I'd love to hear about your project, role, or just say hi…"
                  rows={5}
                  className="w-full bg-transparent border border-border/60 rounded-xl px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none"
                  maxLength={1000}
                />
                {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={sending}
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-semibold btn-shine shadow-elegant hover:scale-105 transition-transform disabled:opacity-60 disabled:hover:scale-100"
              >
                {sending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                    <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
