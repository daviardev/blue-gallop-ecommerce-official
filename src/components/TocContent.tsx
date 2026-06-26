import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";

interface TocContentProps {
  allSections: HTMLElement[];
  activeSectionId: string | null;
  expanded: boolean;
  handleSectionClick: (id: string) => void;
}

export default function TocContent({
  allSections,
  activeSectionId,
  expanded,
  handleSectionClick,
}: TocContentProps) {
  return (
    <motion.div
      layout="size"
      initial={{ opacity: 0, filter: "blur(2px)" }}
      animate={{
        opacity: 1,
        filter: "blur(0px)",
        transition: { delay: 0.2, duration: 0.4 },
      }}
      transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
      key="toc-list"
    >
      <nav className={cn("mt-2 text-xs", !expanded && "hidden")}>
        {Array.from(allSections).map((section: Element) => {
          const isActive = section.id === activeSectionId;

          return (
            <div key={section.id} className="relative flex items-center pl-3">
              <AnimatePresence mode="popLayout">
                {isActive && (
                  <motion.div
                    layoutId="active-section-dot"
                    className="absolute left-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", bounce: 0.3, duration: 0.3 }}
                  >
                    <div className="size-1.5 shrink rounded-full bg-blue-500 shadow-sm" />
                  </motion.div>
                )}
              </AnimatePresence>
              <a
                href={`#${section.id}`}
                onClick={e => {
                  e.stopPropagation();
                  e.preventDefault();
                  handleSectionClick(section.id);
                }}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "inline-block rounded-md px-2 py-1.5 text-slate-400 transition-all duration-250 ease-in-out hover:text-slate-100",
                  isActive ? "bg-blue-500/10 font-semibold text-blue-400" : "hover:bg-white/5"
                )}
              >
                {section.textContent}
              </a>
            </div>
          );
        })}
      </nav>
    </motion.div>
  );
}
