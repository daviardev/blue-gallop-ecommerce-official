import { materialData } from "@/Editor/types/material.types";

import { motion } from "motion/react";
import { FaArrowRight } from "react-icons/fa";

export default function MaterialSection() {
  return (
    <section className="border-primary/10 relative overflow-hidden border-t py-12 md:py-24">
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
            Calidad Premium
          </span>
          <h2 className="text-primary mb-6 text-3xl font-medium tracking-tight uppercase md:text-4xl lg:text-5xl">
            Materiales de la mas <h2 className="text-primary/40">alta calidad</h2>
          </h2>
          <p className="text-primary/50 mx-auto max-w-xl leading-relaxed">
            Cada camiseta está fabricada con materiales cuidadosamente seleccionados para garantizar
            comodidad, durabilidad y un acabado perfecto.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {materialData.map((material, index) => {
            const Icon = material.icon;

            return (
              <motion.div
                key={material.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group cursor-pointer"
              >
                <div className="border-primary/10 bg-primary/2 hover:bg-primary/5 hover:border-primary/20 h-full rounded-xl border p-6 transition-all duration-300">
                  <div className="bg-primary/10 group-hover:bg-primary/15 mb-5 flex h-12 w-12 items-center justify-center rounded-lg transition-colors">
                    <Icon size={24} className="text-primary h-6 w-6" />
                  </div>
                  <h3 className="text-primary mb-3 text-lg font-medium">{material.title}</h3>
                  <p className="text-primary/50 mb-5 text-sm leading-relaxed">
                    {material.description}
                  </p>
                  <button className="text-primary/60 hover:text-primary group/btn flex items-center gap-2 text-sm transition-colors">
                    Conocer mas
                    <FaArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
