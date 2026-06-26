import { useCallback, useEffect, useRef, useState } from "react";

import { $ } from "@/lib/utils";

// Throttle function for scroll events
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

export function useIsHidden() {
  const [isHidden, setIsHidden] = useState(true);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const mountedRef = useRef(false);

  // Throttled update function
  const throttledSetHidden = useCallback(
    throttle((hidden: boolean) => {
      if (mountedRef.current) {
        setIsHidden(hidden);
      }
    }, 100),
    [],
  );

  useEffect(() => {
    mountedRef.current = true;
    // Buscamos el primer div dentro del article o el primer div del main
    const target = ($("article > div:first-child") || $("main > div:first-child")) as HTMLDivElement;
    headerRef.current = target;
  }, []);

  useEffect(() => {
    if (!headerRef.current) {
      // Si no hay un target claro, por defecto no lo ocultamos (o lo ocultamos según preferencia)
      // En este caso, si no se encuentra el target, forzamos isHidden a false para que sea visible
      setIsHidden(false);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          throttledSetHidden(entry.isIntersecting);
        });
      },
      {
        threshold: 0,
        rootMargin: "-10% 0px 0px 0px",
      },
    );

    observer.observe(headerRef.current);

    return () => {
      mountedRef.current = false;
      if (headerRef.current) {
        observer.unobserve(headerRef.current);
      }
    };
  }, [throttledSetHidden]);

  return isHidden;
}
