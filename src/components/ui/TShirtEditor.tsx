import { useState, useRef } from "react";

import { motion, AnimatePresence } from "motion/react";

interface DesignElement {
  id: string;
  type: "text" | "shape" | "icon";
  content: string;
  position: { x: number; y: number };
  rotation: number;
  scale: number;
  color: string;
}

const PRESET_COLORS = [
  "#ffffff",
  "#fbbf24",
  "#ef4444",
  "#3b82f6",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ec4899",
];

const PRESET_SHAPES = ["●", "■", "▲", "★", "♥", "◆"];
const PRESET_ICONS = ["🎨", "✨", "🔥", "⚡", "🌟", "💫"];

// Floating elements around the editor
const FLOATING_DECORATIONS = [
  { emoji: "✨", x: 5, y: 15, delay: 0, duration: 3 },
  { emoji: "🎨", x: 95, y: 20, delay: 0.5, duration: 3.5 },
  { emoji: "⭐", x: 10, y: 80, delay: 1, duration: 4 },
  { emoji: "💫", x: 90, y: 75, delay: 1.5, duration: 3.2 },
  { emoji: "🌟", x: 50, y: 5, delay: 0.8, duration: 3.8 },
  { emoji: "✏️", x: 15, y: 50, delay: 1.2, duration: 3.3 },
  { emoji: "🖌️", x: 85, y: 45, delay: 0.3, duration: 3.6 },
];

export default function TShirtEditor() {
  const [elements, setElements] = useState<DesignElement[]>([
    {
      id: "1",
      type: "text",
      content: "CREATIVE",
      position: { x: 50, y: 45 },
      rotation: 0,
      scale: 1,
      color: "#fbbf24",
    },
  ]);
  const [selectedElement, setSelectedElement] = useState<string | null>("1");
  const [activeTools, setActiveTools] = useState({
    text: true,
    shape: false,
    icon: false,
    pattern: false,
  });
  const [currentColor, setCurrentColor] = useState("#fbbf24");
  const canvasRef = useRef<HTMLDivElement>(null);

  const addElement = (type: "text" | "shape" | "icon", content: string) => {
    const newElement: DesignElement = {
      id: Date.now().toString(),
      type,
      content,
      position: { x: 50, y: 50 },
      rotation: 0,
      scale: 1,
      color: currentColor,
    };
    setElements([...elements, newElement]);
    setSelectedElement(newElement.id);
  };

  const updateElement = (id: string, updates: Partial<DesignElement>) => {
    setElements(elements.map(el => (el.id === id ? { ...el, ...updates } : el)));
  };

  const deleteElement = (id: string) => {
    setElements(elements.filter(el => el.id !== id));
    if (selectedElement === id) setSelectedElement(null);
  };

  const toggleTool = (tool: keyof typeof activeTools) => {
    setActiveTools({ ...activeTools, [tool]: !activeTools[tool] });
  };

  return (
    <section className="relative overflow-hidden py-12 md:py-16">
      <div className="absolute top-1/2 left-1/2 h-100 w-200 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-primary/40 mb-4 block text-xs font-medium tracking-widest uppercase">
            Explora las posibilidades
          </span>
          <h2 className="text-primary mb-6 text-3xl font-bold tracking-tight uppercase md:text-4xl lg:text-5xl">
            Diseña en <span className="text-primary/40">tiempo real</span>
          </h2>
          <p className="text-primary/50 mx-auto max-w-2xl leading-relaxed">
            Observa cómo tu diseño cobra vida al instante. Cada cambio se refleja inmediatamente,
            permitiéndote experimentar sin límites.
          </p>
        </motion.div>

        {/* Editor Container with Floating Elements */}
        <div className="relative mx-auto max-w-6xl">
          {/* Floating Decorative Elements */}
          {FLOATING_DECORATIONS.map((decoration, index) => (
            <motion.div
              key={index}
              className="pointer-events-none absolute z-0 text-4xl opacity-30"
              style={{
                left: `${decoration.x}%`,
                top: `${decoration.y}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0.2, 0.4, 0.2],
                scale: [1, 1.2, 1],
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: decoration.duration,
                delay: decoration.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {decoration.emoji}
            </motion.div>
          ))}

          {/* Animated Sparkles */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`sparkle-${i}`}
              className="pointer-events-none absolute z-0"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 0.6, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                delay: i * 0.3,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            >
              <div className="h-2 w-2 rounded-full bg-blue-400/40" />
            </motion.div>
          ))}

          <div className="relative z-10 grid gap-8 lg:grid-cols-2">
            {/* Left Panel - T-Shirt Canvas */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border-primary/10 bg-primary/2 relative rounded-xl border p-8 shadow-lg"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 -z-10 rounded-xl bg-blue-500/5 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="mb-6 flex items-center justify-between">
                <span className="text-primary/40 text-sm">vista previa</span>
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/60"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-500/60"></div>
                  <div className="h-3 w-3 rounded-full bg-green-500/60"></div>
                </div>
              </div>

              {/* T-Shirt Canvas */}
              <div
                ref={canvasRef}
                className="bg-primary/5 relative aspect-3/4 overflow-hidden rounded-xl"
              >
                {/* T-Shirt Outline */}
                <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full opacity-20">
                  <path
                    d="M 80 60 L 100 40 L 120 50 L 140 40 L 150 50 L 160 40 L 180 50 L 200 40 L 220 60 L 220 380 L 80 380 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary/30"
                  />
                  {/* Neck */}
                  <ellipse
                    cx="150"
                    cy="50"
                    rx="20"
                    ry="15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary/30"
                  />
                </svg>

                {/* Design Elements */}
                <AnimatePresence>
                  {elements.map(element => (
                    <motion.div
                      key={element.id}
                      drag
                      dragMomentum={false}
                      dragElastic={0}
                      dragConstraints={canvasRef}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ scale: element.scale * 1.05 }}
                      whileTap={{ scale: element.scale * 0.95 }}
                      onDragEnd={(_, info) => {
                        const canvas = canvasRef.current;
                        if (canvas) {
                          const rect = canvas.getBoundingClientRect();
                          const x = ((info.point.x - rect.left) / rect.width) * 100;
                          const y = ((info.point.y - rect.top) / rect.height) * 100;
                          updateElement(element.id, { position: { x, y } });
                        }
                      }}
                      onClick={() => setSelectedElement(element.id)}
                      style={{
                        position: "absolute",
                        left: `${element.position.x}%`,
                        top: `${element.position.y}%`,
                        transform: `translate(-50%, -50%) rotate(${element.rotation}deg) scale(${element.scale})`,
                        color: element.color,
                        cursor: "move",
                        userSelect: "none",
                        zIndex: selectedElement === element.id ? 10 : 1,
                      }}
                      className={`text-2xl font-bold transition-all ${
                        selectedElement === element.id
                          ? "ring-primary/30 rounded-lg p-2 ring-2 ring-offset-2 ring-offset-transparent"
                          : ""
                      }`}
                    >
                      {element.content}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Color Palette */}
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-primary/40 text-sm">Colores</span>
                  <button
                    onClick={() => selectedElement && deleteElement(selectedElement)}
                    className="text-primary/40 hover:text-primary/60 text-xs transition-colors"
                    disabled={!selectedElement}
                  >
                    Eliminar seleccionado
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {PRESET_COLORS.map(color => (
                    <motion.button
                      key={color}
                      onClick={() => {
                        setCurrentColor(color);
                        if (selectedElement) {
                          updateElement(selectedElement, { color });
                        }
                      }}
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                      className={`border-primary/10 h-10 w-10 rounded-full border-2 transition-all ${
                        currentColor === color ? "border-primary/30 scale-110" : ""
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Save Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="text-button hover:bg-primary mt-6 w-full rounded-lg bg-[#d7d6d5] py-3 font-medium transition-colors"
              >
                Guardar Diseño
              </motion.button>
            </motion.div>

            {/* Right Panel - Controls */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="border-primary/10 bg-primary/2 rounded-xl border p-8">
                <h3 className="text-primary mb-6 text-lg font-medium">Herramientas</h3>

                {/* Tool Toggles */}
                <div className="space-y-4">
                  <div className="border-primary/10 bg-primary/5 flex items-center justify-between rounded-lg border p-4">
                    <span className="text-primary/60">Texto</span>
                    <button
                      onClick={() => toggleTool("text")}
                      className={`relative h-6 w-12 rounded-full transition-colors ${
                        activeTools.text ? "bg-primary/30" : "bg-primary/10"
                      }`}
                    >
                      <motion.div
                        animate={{ x: activeTools.text ? 24 : 0 }}
                        className="bg-primary absolute top-1 left-1 h-4 w-4 rounded-full"
                      />
                    </button>
                  </div>

                  <div className="border-primary/10 bg-primary/5 flex items-center justify-between rounded-lg border p-4">
                    <span className="text-primary/60">Forma</span>
                    <button
                      onClick={() => toggleTool("shape")}
                      className={`relative h-6 w-12 rounded-full transition-colors ${
                        activeTools.shape ? "bg-primary/30" : "bg-primary/10"
                      }`}
                    >
                      <motion.div
                        animate={{ x: activeTools.shape ? 24 : 0 }}
                        className="bg-primary absolute top-1 left-1 h-4 w-4 rounded-full"
                      />
                    </button>
                  </div>

                  <div className="border-primary/10 bg-primary/5 flex items-center justify-between rounded-lg border p-4">
                    <span className="text-primary/60">Icono</span>
                    <button
                      onClick={() => toggleTool("icon")}
                      className={`relative h-6 w-12 rounded-full transition-colors ${
                        activeTools.icon ? "bg-primary/30" : "bg-primary/10"
                      }`}
                    >
                      <motion.div
                        animate={{ x: activeTools.icon ? 24 : 0 }}
                        className="bg-primary absolute top-1 left-1 h-4 w-4 rounded-full"
                      />
                    </button>
                  </div>

                  <div className="border-primary/10 bg-primary/5 flex items-center justify-between rounded-lg border p-4">
                    <span className="text-primary/60">Patrón</span>
                    <button
                      onClick={() => toggleTool("pattern")}
                      className={`relative h-6 w-12 rounded-full transition-colors ${
                        activeTools.pattern ? "bg-primary/30" : "bg-primary/10"
                      }`}
                    >
                      <motion.div
                        animate={{ x: activeTools.pattern ? 24 : 0 }}
                        className="bg-primary absolute top-1 left-1 h-4 w-4 rounded-full"
                      />
                    </button>
                  </div>
                </div>

                {/* Add Elements */}
                {activeTools.text && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6"
                  >
                    <label className="text-primary/40 mb-2 block text-sm">Agregar Texto</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Escribe aquí..."
                        className="text-primary placeholder-primary/30 border-primary/10 bg-primary/5 focus:border-primary/30 flex-1 rounded-lg border px-4 py-2 focus:outline-none"
                        onKeyDown={e => {
                          if (e.key === "Enter" && e.currentTarget.value) {
                            addElement("text", e.currentTarget.value);
                            e.currentTarget.value = "";
                          }
                        }}
                      />
                      <button
                        onClick={e => {
                          const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                          if (input.value) {
                            addElement("text", input.value);
                            input.value = "";
                          }
                        }}
                        className="text-button hover:bg-primary rounded-lg bg-[#d7d6d5] px-4 py-2 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </motion.div>
                )}

                {activeTools.shape && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6"
                  >
                    <label className="text-primary/40 mb-2 block text-sm">Formas</label>
                    <div className="grid grid-cols-6 gap-2">
                      {PRESET_SHAPES.map(shape => (
                        <button
                          key={shape}
                          onClick={() => addElement("shape", shape)}
                          className="border-primary/10 bg-primary/5 hover:bg-primary/10 text-primary aspect-square rounded-lg border text-2xl transition-all hover:scale-110"
                        >
                          {shape}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTools.icon && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6"
                  >
                    <label className="text-primary/40 mb-2 block text-sm">Iconos</label>
                    <div className="grid grid-cols-6 gap-2">
                      {PRESET_ICONS.map(icon => (
                        <button
                          key={icon}
                          onClick={() => addElement("icon", icon)}
                          className="border-primary/10 bg-primary/5 hover:bg-primary/10 aspect-square rounded-lg border text-2xl transition-all hover:scale-110"
                        >
                          {icon}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="border-primary/10 bg-primary/5 hover:bg-primary/10 text-primary w-full rounded-xl border py-4 font-medium transition-all"
              >
                Abrir editor completo →
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
