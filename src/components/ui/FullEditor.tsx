import { useState } from "react";

import { motion } from "motion/react";

import { FaArrowUpRightDots } from "react-icons/fa6";

interface DesignElement {
  id: string;
  type: "text" | "shape" | "preset";
  content: string;
  position: { x: number; y: number };
  color: string;
  label?: string;
}

const PRESET_ELEMENTS = [
  { id: "A", color: "#fb923c", label: "A" },
  { id: "B", color: "#14b8a6", label: "B" },
  { id: "C", color: "#a855f7", label: "C" },
  { id: "D", color: "#ec4899", label: "D" },
  { id: "E", color: "#3b82f6", label: "E" },
  { id: "F", color: "#84cc16", label: "F" },
];

const TOOLS = [
  { name: "Textos", icon: "📝", status: "Activo" },
  { name: "Formas", icon: "⬛", status: "Listo" },
  { name: "Colores", icon: "🎨", status: "Listo" },
  { name: "Plantillas", icon: "📋", status: "12 íconos" },
];

export default function FullEditor() {
  const [elements] = useState<DesignElement[]>([
    {
      id: "initial",
      type: "text",
      content: "COOL",
      position: { x: 50, y: 50 },
      color: "#ffffff",
    },
  ]);

  return (
    <section className="border-primary/10 relative overflow-hidden border-t py-24 md:py-32">
      <div className="absolute top-0 left-1/4 h-100 w-150 rounded-full bg-blue-500/5 blur-3xl" />
      <div className="absolute right-1/4 bottom-0 h-75 w-125 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-primary mb-6 text-3xl leading-tight font-medium tracking-tight uppercase md:text-4xl lg:text-5xl">
            Creado para hacer <span className="text-primary/40 font-bold">tu creatividad</span>
            <br />
            extraordinariamente única
          </h2>
          <p className="text-primary/50 mx-auto max-w-3xl leading-relaxed">
            Blue Gallop es la mejor manera de diseñar camisetas con herramientas intuitivas.
            Personaliza, crea y lleva contigo prendas tan únicas como tú.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button className="text-button hover:bg-primary group inline-flex items-center gap-2 bg-[#d7d6d5] px-6 py-3 font-medium transition-colors">
              Comenzar a Diseñar
              <FaArrowUpRightDots className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button className="border-primary/10 bg-primary/5 hover:bg-primary/10 text-primary rounded-lg border px-6 py-3 font-medium transition-all">
              Ver Galería
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="border-primary/10 bg-primary/2 mx-auto max-w-6xl overflow-hidden rounded-2xl border shadow-xl"
        >
          <div className="border-primary/10 bg-primary/5 flex items-center justify-between border-b px-6 py-4">
            <div className="flex gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500/60"></div>
              <div className="h-3 w-3 rounded-full bg-yellow-500/60"></div>
              <div className="h-3 w-3 rounded-full bg-green-500/60"></div>
            </div>
            <span className="text-primary/40 text-sm font-medium">Blue Gallop Editor</span>
            <div className="w-16"></div>
          </div>

          <div className="grid gap-0 lg:grid-cols-[250px_1fr_300px]">
            <div className="border-primary/10 bg-primary/5 border-r p-6">
              <h3 className="text-primary/40 mb-4 text-xs font-semibold tracking-wider uppercase">
                Herramientas
              </h3>
              <div className="space-y-2">
                {TOOLS.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`cursor-pointer rounded-lg p-4 transition-all ${
                      index === 0
                        ? "border-primary/20 bg-primary/10 text-primary border"
                        : "bg-primary/5 hover:bg-primary/10 text-primary/60"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{tool.icon}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{tool.name}</div>
                        <div className="text-primary/40 text-xs">{tool.status}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-primary/2 relative flex items-center justify-center p-12">
              <div className="relative">
                <svg viewBox="0 0 400 500" className="w-full max-w-md">
                  <path
                    d="M 100 80 L 120 50 L 140 60 L 160 50 L 180 55 L 200 50 L 220 60 L 240 50 L 260 60 L 280 50 L 300 80 L 300 450 L 100 450 Z"
                    fill="rgba(148, 163, 184, 0.1)"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary/20"
                  />
                  <path
                    d="M 100 80 L 60 120 L 80 180 L 100 150 Z"
                    fill="rgba(148, 163, 184, 0.08)"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary/20"
                  />
                  <path
                    d="M 300 80 L 340 120 L 320 180 L 300 150 Z"
                    fill="rgba(148, 163, 184, 0.08)"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary/20"
                  />
                  <ellipse
                    cx="200"
                    cy="60"
                    rx="30"
                    ry="20"
                    fill="rgba(148, 163, 184, 0.05)"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary/20"
                  />

                  <rect
                    x="130"
                    y="120"
                    width="140"
                    height="200"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="5,5"
                    rx="8"
                    className="text-primary/10"
                  />
                </svg>

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-primary text-6xl font-bold"
                  >
                    COOL
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-center"
                >
                  <div className="text-primary/40 text-sm">Arrastra elementos aquí</div>
                </motion.div>
              </div>
            </div>

            <div className="border-primary/10 bg-primary/5 border-l p-6">
              <h3 className="text-primary/40 mb-4 text-xs font-semibold tracking-wider uppercase">
                Elementos
              </h3>

              <div className="mb-6 grid grid-cols-3 gap-3">
                {PRESET_ELEMENTS.map((preset, index) => (
                  <motion.div
                    key={preset.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex aspect-square cursor-move items-center justify-center rounded-xl text-2xl font-bold text-white shadow-lg"
                    style={{
                      backgroundColor: preset.color,
                      boxShadow: `0 4px 20px ${preset.color}40`,
                    }}
                  >
                    {preset.label}
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="border-primary/10 bg-primary/5 hover:bg-primary/10 text-primary mb-4 w-full rounded-xl border py-4 font-medium transition-all"
              >
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xl">+</span>
                  <span>Nuevo elemento agregado</span>
                </div>
              </motion.button>

              <div className="border-primary/10 bg-primary/5 rounded-xl border p-4">
                <div className="text-primary/40 mb-2 text-xs">Texto: "COOL" - incluido</div>
                <div className="text-primary/60 text-sm">
                  Arrastra los elementos de colores hacia la camiseta para crear tu diseño único
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
