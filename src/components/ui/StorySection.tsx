import { motion } from "motion/react";

import { features } from "@/contents/const/features";
import { stats } from "@/contents/const/features";

export default function StorySection() {
  return (
    <section className="border-primary/10 relative overflow-hidden border-t py-12 md:py-24">
      <div className="absolute top-0 left-1/4 h-100 w-150 rounded-full bg-blue-500/5 blur-3xl" />
      <div className="absolute right-1/4 bottom-0 h-75 w-125 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="relative z-10 container mx-auto px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary/40 mb-4 block text-xs font-medium tracking-widest uppercase">
              Por que elegirnos
            </span>
            <h2 className="text-primary mb-6 text-3xl leading-tight font-medium tracking-tight uppercase md:text-4xl lg:text-5xl">
              Tu historia merece ser <span className="text-primary/40 font-bold">contada</span>
            </h2>
            <p className="text-primary/50 mb-10 max-w-md leading-relaxed">
              Cada diseño que creas es una extensión de tu personalidad. No solo hacemos camisetas,
              creamos lienzos para tus ideas.
            </p>

            <div className="space-y-6">
              {features.map((feature, index) => {
                const FeatureIcon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group flex items-start gap-4"
                  >
                    <div className="bg-primary/10 group-hover:bg-primary/15 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition">
                      {FeatureIcon ? (
                        <FeatureIcon size={20} className="text-primary" />
                      ) : (
                        <span className="text-primary">?</span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-primary mb-1 font-medium">{feature.title}</h3>
                      <p className="text-primary/40 text-sm">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="border-primary/10 bg-primary2 hover:bg-primary/5 rounded-xl border p-6 transition-colors"
                >
                  <p className="text-primary mb-2 text-3xl font-medium md:text-4xl">{stat.value}</p>
                  <p className="text-primary/40 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                <span className="text-sm font-medium text-emerald-400">En vivo ahora</span>
              </div>
              <p className="text-primary/60 text-sm">
                127 personas estan disenando camisetas en este momento
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
