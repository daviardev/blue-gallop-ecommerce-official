import { useEffect, useRef, useState } from "react";

export function useExpanded() {
  const rootRef = useRef<HTMLDivElement>(null);

  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (expanded && !rootRef.current?.contains(event.target as Node)) setExpanded(false);
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && expanded) setExpanded(false);
    };

    document.addEventListener("click", handleClickOutside as EventListener);
    document.addEventListener("keydown", handleEscape as EventListener);

    return () => {
      document.removeEventListener("click", handleClickOutside as EventListener);
      document.removeEventListener("keydown", handleEscape as EventListener);
    };
  }, [expanded]);

  return { rootRef, expanded, setExpanded };
}
