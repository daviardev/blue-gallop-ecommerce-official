import { motion } from "motion/react";

import { FaArrowRight, FaStar } from "react-icons/fa";
import { LuQuote } from "react-icons/lu";
import { IoSparkles } from "react-icons/io5";

import { testimonials } from "@/contents/const/testimonials";

export default function Testimonials() {
  return (
    <section className="border-primary/10 relative overflow-hidden border-t py-24 md:py-32">
      <div className="absolute bottom-0 left-1/3 h-75 w-150 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-primary/40 mb-4 block text-xs font-medium tracking-widest uppercase">
            Testimonios
          </span>

          <h2 className="text-primary mb-6 text-3xl font-medium tracking-tight md:text-4xl lg:text-5xl">
            Lo que dicen nuestros clientes{" "}
            <IoSparkles className="ml-2 inline-block text-yellow-400" />
          </h2>

          <p className="text-primary/50 mx-auto max-w-xl leading-relaxed">
            Miles de creativos confían en nosotros para dar vida a sus ideas. Aquí tienes algunas de
            sus opiniones:
          </p>
        </motion.div>

        <div className="mx-auto mb-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              className="group"
            >
              <div className="border-primary/10 bg-primary/2 hover:bg-primary/5 hover:border-primary/20 h-full cursor-pointer rounded-xl border p-6 transition-all duration-300">
                <LuQuote className="text-primary/20 mb-4 h-8 w-8" />

                <div className="mb-4 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="h-4 w-4 text-yellow-400" />
                  ))}
                </div>

                <p className="text-primary/60 mb-6 text-sm leading-relaxed">
                  &quot;{testimonial.quote}&quot;
                </p>

                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full">
                    <span className="text-primary/70 font-medium">{testimonial.initial}</span>
                  </div>
                  <span>
                    <p className="text-primary text-sm font-medium">{testimonial.name}</p>

                    <p className="text-primary/40 text-xs">{testimonial.role}</p>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <button className="group text-primary/60 hover:text-primary inline-flex cursor-pointer items-center gap-2 transition-colors">
            Sé parte de nuestras historias de éxito
            <FaArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
