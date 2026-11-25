"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = "main section, .site-footer";

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (CSS.supports("animation-timeline: view()")) return;

    const nodes = document.querySelectorAll(SELECTOR);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-shown");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
      node.classList.add("rise");
      if (inView) node.classList.add("is-shown");
      else observer.observe(node);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
