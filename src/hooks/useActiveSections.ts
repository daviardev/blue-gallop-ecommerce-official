import { useCallback, useEffect, useRef, useState } from "react";

import { $ } from "@/lib/utils";

function throttle<T extends (...args: any[]) => any>(func: T, limit: number): T {
  let inThrottle: boolean;
  return function (this: any, ...args: any[]) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  } as T;
}

export function useActiveSections() {
  const [allSections, setAllSections] = useState<HTMLElement[]>([]);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const isScrollingByClick = useRef(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const mountedRef = useRef(false);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    let headings: HTMLElement[] = [];
    const article = $("article") as HTMLDivElement;
    if (article) {
      headings = Array.from(article.querySelectorAll<HTMLElement>("h1, h2, h3, h4, h5, h6")).filter(
        el => el.id,
      );
    } else {
      headings = Array.from(
        document.querySelectorAll<HTMLElement>("h1, h2, h3, h4, h5, h6"),
      ).filter(el => el.id);
    }
    setAllSections(headings);
    if (observerRef.current) {
      observerRef.current.disconnect();
    }
    if (headings.length === 0) return; // <-- Si no hay headings, no crear observer
    const observer = new IntersectionObserver(
      entries => {
        if (isScrollingByClick.current) return;
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const mostVisible = visible[0].target as HTMLElement;
          setActiveSectionId(mostVisible.id);
        }
      },
      {
        root: null,
        rootMargin: "0px 0px -60% 0px",
        threshold: [0.1, 0.5, 0.9],
      },
    );
    headings.forEach(heading => observer.observe(heading));
    observerRef.current = observer;
    return () => {
      mountedRef.current = false;
      observer.disconnect();
    };
  }, []);

  const handleSectionClick = (id: string) => {
    isScrollingByClick.current = true;
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      isScrollingByClick.current = false;
    }, 700);
  };

  return { allSections, activeSectionId, handleSectionClick };
}
