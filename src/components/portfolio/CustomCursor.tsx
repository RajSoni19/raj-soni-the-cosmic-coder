import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, input, textarea, select, label, [role='button'], [data-cursor]";
const TRAIL = 6; // number of comet-trail particles

/**
 * Cosmic comet cursor.
 * - A glowing core dot that tracks the pointer 1:1.
 * - A fading particle trail streaming behind it (chained spring-lerp = comet tail).
 * - An eased ring with a slowly rotating dashed orbit.
 * - Morphs into a gradient label pill over interactive elements (data-cursor="View").
 *
 * Hover state is derived from elementFromPoint in the animation loop so it stays
 * correct during fast movement and scrolling. Disabled on coarse (touch) pointers.
 */
export const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([]);

  const mouse = useRef({ x: -100, y: -100, moved: false });
  const ring = useRef({ x: -100, y: -100 });
  const trail = useRef(Array.from({ length: TRAIL }, () => ({ x: -100, y: -100 })));
  const hoverKey = useRef("");

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = reduce ? 1 : 0.2;
    document.documentElement.classList.add("has-custom-cursor");

    const dot = dotRef.current;
    const ringEl = ringRef.current;
    const labelEl = labelRef.current;
    const trailEls = trailRefs.current;
    if (!dot || !ringEl || !labelEl) return;
    let raf = 0;

    const show = (v: string) => {
      dot.style.opacity = v;
      ringEl.style.opacity = v;
      trailEls.forEach((t) => t && (t.style.opacity = v === "0" ? "0" : t.dataset.o || "0"));
    };

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      mouse.current.moved = true;
      show("1");
    };
    const onDown = () => ringEl.classList.add("cursor-ring--down");
    const onUp = () => ringEl.classList.remove("cursor-ring--down");
    const onLeave = () => show("0");

    const render = () => {
      const { x, y } = mouse.current;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      // Comet trail: each particle chases the previous one.
      let px = x;
      let py = y;
      for (let i = 0; i < trail.current.length; i++) {
        const t = trail.current[i];
        t.x += (px - t.x) * (reduce ? 1 : 0.32);
        t.y += (py - t.y) * (reduce ? 1 : 0.32);
        const el = trailEls[i];
        if (el) el.style.transform = `translate3d(${t.x}px, ${t.y}px, 0)`;
        px = t.x;
        py = t.y;
      }

      // Eased ring
      ring.current.x += (x - ring.current.x) * ease;
      ring.current.y += (y - ring.current.y) * ease;
      ringEl.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0)`;

      if (mouse.current.moved) {
        mouse.current.moved = false;
        const el = document.elementFromPoint(x, y) as HTMLElement | null;
        const hit = el?.closest<HTMLElement>(INTERACTIVE) ?? null;
        const label = hit?.getAttribute("data-cursor") ?? "";
        const key = hit ? `${hit.tagName}:${label}` : "";
        if (key !== hoverKey.current) {
          hoverKey.current = key;
          ringEl.classList.toggle("cursor-ring--hover", !!hit);
          ringEl.classList.toggle("cursor-ring--labeled", !!label);
          if (label) labelEl.textContent = label;
        }
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      {Array.from({ length: TRAIL }).map((_, i) => {
        const f = 1 - i / TRAIL; // 1 → near head, smaller toward tail
        const size = 4 + f * 4;
        const opacity = (0.5 * f).toFixed(2);
        return (
          <div
            key={i}
            ref={(el) => (trailRefs.current[i] = el)}
            className="cursor-trail"
            data-o={opacity}
            aria-hidden
            style={{
              width: `${size}px`,
              height: `${size}px`,
              marginLeft: `${-size / 2}px`,
              marginTop: `${-size / 2}px`,
            }}
          />
        );
      })}
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <div ref={ringRef} className="cursor-ring" aria-hidden>
        <span className="cursor-ring__orbit" aria-hidden />
        <span ref={labelRef} className="cursor-label" />
      </div>
    </>
  );
};
