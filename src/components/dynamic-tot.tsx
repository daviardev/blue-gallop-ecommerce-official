import { lazy, Suspense } from "react";

import { AnimatePresence, motion } from "motion/react";
import { MdKeyboardArrowDown } from "react-icons/md";

import { useActiveSections, useExpanded, useIsHidden } from "@/hooks";
import { cn } from "@/lib/utils";

const TocContent = lazy(() => import("./TocContent.tsx"));

interface DynamicTocProps {
  title: string;
}

export default function DynamicToc({ title }: DynamicTocProps) {
  const isHidden = useIsHidden();

  const { rootRef, expanded, setExpanded } = useExpanded();
  const { allSections, activeSectionId, handleSectionClick } = useActiveSections();

  return (
    <div className="fixed top-4 left-1/2 z-50 -translate-x-1/2" aria-label={title}>
      <AnimatePresence initial={false} mode="wait">
        {!isHidden && (
          <motion.div
            variants={{
              visible: {
                y: 0,
                opacity: 1,
                transition: {
                  delay: 0.15,
                  y: { type: "spring", bounce: 0.4, duration: 0.5 },
                  opacity: { duration: 0.3 },
                },
              },
              hidden: {
                y: -68,
                opacity: 0,
                transition: {
                  delay: 0.3,
                  y: { type: "spring", bounce: 0.4, duration: 0.5 },
                  opacity: { duration: 0.3 },
                },
              },
            }}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <motion.div
              aria-expanded={expanded}
              tabIndex={0}
              ref={rootRef}
              layout
              className="relative max-w-[300px] min-w-[150px] border border-white/10 bg-slate-900/80 shadow-2xl backdrop-blur-xl select-none sm:max-w-[400px]"
              style={{
                borderRadius: expanded ? 16 : 300,
                padding: expanded ? "12px 16px" : "8px 12px",
                width: expanded ? "400px" : "fit-content",
                cursor: expanded ? "default" : "pointer",
              }}
              transition={{
                type: "spring",
                bounce: expanded ? 0.3 : 0.25,
                duration: 0.4,
              }}
              whileTap={{ scale: expanded ? 1 : 0.9 }}
              whileHover={{ scale: expanded ? 1 : 1.02 }}
              onClick={() => setExpanded(!expanded)}
            >
              <motion.div layout="position" className="flex items-center justify-between">
                <span className="ml-1.5 inline-block truncate text-sm font-semibold text-slate-200 sm:ml-1">
                  {title}
                </span>
                <MdKeyboardArrowDown
                  className={cn(
                    "ml-0.5 inline-block size-4 cursor-pointer transition-transform duration-300 ease-in-out",
                    expanded ? "translate-y-[2px]" : "translate-y-px rotate-180"
                  )}
                />
              </motion.div>

              {expanded && (
                <Suspense fallback={<div className="mt-2 text-xs text-gray-500">Cargando...</div>}>
                  <TocContent
                    allSections={allSections}
                    activeSectionId={activeSectionId}
                    expanded={expanded}
                    handleSectionClick={handleSectionClick}
                  />
                </Suspense>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
