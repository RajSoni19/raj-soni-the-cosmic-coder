import { useEffect } from "react";

export const useReveal = () => {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const observed = new WeakSet<Element>();
    const observe = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        io.observe(el);
      });
    };

    observe(document);

    // Sections are code-split, so they mount after this hook runs. Pick them up
    // as their chunks resolve.
    const mo = new MutationObserver((records) => {
      records.forEach((r) => {
        r.addedNodes.forEach((n) => {
          if (n.nodeType === Node.ELEMENT_NODE) {
            const el = n as HTMLElement;
            if (el.classList.contains("reveal") && !observed.has(el)) {
              observed.add(el);
              io.observe(el);
            }
            observe(el);
          }
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);
};
