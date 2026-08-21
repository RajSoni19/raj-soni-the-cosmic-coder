import { useEffect, useState } from "react";

export const SplashScreen = () => {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const skip =
      sessionStorage.getItem("splash_seen") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (skip) {
      setHidden(true);
      return;
    }
    const start = performance.now();
    const duration = 1300;
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min(100, ((t - start) / duration) * 100);
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        setTimeout(() => {
          sessionStorage.setItem("splash_seen", "1");
          setHidden(true);
        }, 500);
      }
    };
    raf = requestAnimationFrame(tick);
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (hidden) document.body.style.overflow = "";
  }, [hidden]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-all duration-500 ${
        leaving ? "opacity-0 scale-110 pointer-events-none" : "opacity-100"
      }`}
      aria-hidden={leaving}
    >
      {/* Ambient glows */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/30 blur-[140px] animate-pulse-glow" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accent/20 blur-[120px] animate-float" />

      {/* Center content */}
      <div className="relative flex flex-col items-center gap-8 px-6">
        {/* Animated monogram */}
        <div className="relative">
          <div className="absolute -inset-6 rounded-full bg-gradient-primary blur-2xl opacity-50 animate-pulse-glow" />
          <div className="relative w-28 h-28 rounded-3xl bg-gradient-primary flex items-center justify-center shadow-elegant">
            <span className="text-4xl font-extrabold text-primary-foreground tracking-tighter">
              RS
            </span>
            {/* Rotating ring */}
            <svg
              className="absolute inset-0 w-full h-full animate-[spin_4s_linear_infinite]"
              viewBox="0 0 100 100"
              fill="none"
            >
              <circle
                cx="50"
                cy="50"
                r="48"
                stroke="hsl(var(--primary))"
                strokeWidth="0.5"
                strokeDasharray="4 6"
                opacity="0.6"
              />
            </svg>
          </div>
        </div>

        {/* Name */}
        <div className="text-center space-y-2 animate-fade-in">
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tighter">
            Raj <span className="text-gradient">Soni</span>
          </p>
          <p className="mono text-xs uppercase tracking-[0.4em] text-muted-foreground">
            Full Stack Developer
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-64 sm:w-80 space-y-2">
          <div className="h-[2px] w-full bg-border/40 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-primary transition-[width] duration-150 ease-out shadow-[0_0_10px_hsl(var(--primary))]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>Initializing</span>
            <span>{Math.floor(progress)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
