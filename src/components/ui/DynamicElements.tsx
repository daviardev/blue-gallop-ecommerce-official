import { useRef, useState } from "react";

import { motion, useMotionValue, useTransform } from "motion/react";

interface FloatingElement {
  id: number;
  emoji: string;
  color: string;
  initialX: number;
  initialY: number;
}

const FLOATING_ELEMENTS: FloatingElement[] = [
  { id: 1, emoji: "✨", color: "#fbbf24", initialX: 10, initialY: 20 },
  { id: 2, emoji: "🎨", color: "#3b82f6", initialX: 80, initialY: 15 },
  { id: 3, emoji: "🔥", color: "#ef4444", initialX: 15, initialY: 70 },
  { id: 4, emoji: "⚡", color: "#8b5cf6", initialX: 85, initialY: 65 },
  { id: 5, emoji: "🌟", color: "#10b981", initialX: 50, initialY: 10 },
  { id: 6, emoji: "💫", color: "#ec4899", initialX: 45, initialY: 85 },
  { id: 7, emoji: "🎯", color: "#14b8a6", initialX: 25, initialY: 45 },
  { id: 8, emoji: "🚀", color: "#f59e0b", initialX: 70, initialY: 50 },
];

function DraggableElement({ element }: { element: FloatingElement }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [30, -30]);
  const rotateY = useTransform(x, [-100, 100], [-30, 30]);

  return (
    <motion.div
      drag
      dragElastic={0.6}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
      whileHover={{ scale: 1.2, rotate: 10 }}
      whileTap={{ scale: 0.9, rotate: -10 }}
      whileDrag={{ scale: 1.1, zIndex: 100 }}
      style={{
        x,
        y,
        rotateX,
        rotateY,
        position: "absolute",
        left: `${element.initialX}%`,
        top: `${element.initialY}%`,
      }}
      className="cursor-grab active:cursor-grabbing"
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: 1,
        scale: 1,
        transition: {
          delay: element.id * 0.1,
          type: "spring",
          stiffness: 200,
        },
      }}
    >
      <motion.div
        className="relative"
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 2 + element.id * 0.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div
          className="border-primary/10 flex h-16 w-16 items-center justify-center rounded-2xl border text-3xl shadow-lg md:h-20 md:w-20 md:text-4xl"
          style={{
            backgroundColor: `${element.color}20`,
            boxShadow: `0 10px 40px ${element.color}30`,
          }}
        >
          {element.emoji}
        </div>

        {/* Subtle glow effect */}
        <div
          className="absolute inset-0 -z-10 rounded-2xl opacity-20 blur-xl"
          style={{ backgroundColor: element.color }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function DynamicElements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  return (
    <section className="border-primary/10 relative overflow-hidden border-t py-24 md:py-32">
      {/* Subtle Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl"></div>
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-primary/40 mb-4 block text-xs font-medium tracking-widest uppercase">
            Interactivo y Divertido
          </span>
          <h2 className="text-primary mb-6 text-3xl font-medium tracking-tight uppercase md:text-4xl lg:text-5xl">
            Experimenta la <span className="text-primary/40 font-bold">creatividad</span>
            <br />
            en movimiento
          </h2>
          <p className="text-primary/50 mx-auto max-w-2xl leading-relaxed">
            Arrastra, mueve y juega con los elementos. Cada interacción está diseñada para ser
            fluida y divertida.
          </p>
        </motion.div>

        {/* Interactive Area */}
        <motion.div
          ref={containerRef}
          className="border-primary/10 bg-primary/2 relative mx-auto max-w-5xl overflow-hidden rounded-2xl border shadow-xl"
          style={{ height: "600px" }}
          onMouseEnter={() => setIsInteracting(true)}
          onMouseLeave={() => setIsInteracting(false)}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                linear-gradient(currentColor 1px, transparent 1px),
                linear-gradient(90deg, currentColor 1px, transparent 1px)
              `,
                backgroundSize: "50px 50px",
              }}
            ></div>
          </div>

          {/* Floating Elements */}
          {FLOATING_ELEMENTS.map(element => (
            <DraggableElement key={element.id} element={element} />
          ))}

          {/* Center Message */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: isInteracting ? 0.3 : 0.6,
                scale: isInteracting ? 0.95 : 1,
              }}
              className="text-center"
            >
              <div className="mb-4 text-6xl">🎨</div>
              <div className="text-primary/40 text-2xl font-medium">Arrastra los elementos</div>
              <div className="text-primary/30 mt-2">
                Experimenta con la física y las animaciones
              </div>
            </motion.div>
          </div>

          {/* Subtle Particle Effects on Interaction */}
          {isInteracting && (
            <motion.div
              className="pointer-events-none absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  className="bg-primary/20 absolute h-1 w-1 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 0.5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="border-primary/10 bg-primary/5 inline-flex items-center gap-2 rounded-full border px-6 py-3">
            <span className="text-xl text-emerald-400">●</span>
            <span className="text-primary/60">
              Todas las interacciones son fluidas y responsivas
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
