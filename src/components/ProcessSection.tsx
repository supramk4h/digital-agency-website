import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Search, Palette, Code2, Rocket } from "lucide-react";

const phases = [
  {
    icon: Search,
    title: "Discover",
    description: "Deep dive into your brand, goals, and audience to uncover unique opportunities.",
    number: "01",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Palette,
    title: "Design",
    description: "Craft stunning visuals and user experiences that bring your vision to life.",
    number: "02",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Code2,
    title: "Develop",
    description: "Build robust, scalable solutions using cutting-edge technologies and best practices.",
    number: "03",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Rocket,
    title: "Deliver",
    description: "Launch your project with confidence and provide ongoing support for continued success.",
    number: "04",
    color: "from-orange-500 to-red-500",
  },
];

export function ProcessSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  return (
    <section id="process" className="relative py-32 overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block px-4 py-2 rounded-full glass border border-pink-500/30 mb-6 text-sm"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Our Process
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-pink-400 to-orange-500 bg-clip-text text-transparent">
              How We Work
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A proven methodology that transforms ideas into exceptional digital experiences.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-gradient-to-b from-cyan-500 via-purple-500 via-pink-500 to-orange-500 hidden lg:block transform -translate-x-1/2" />

          {phases.map((phase, index) => {
            const Icon = phase.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                className="relative mb-16 last:mb-0"
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <div className={`lg:flex lg:items-center ${isEven ? "" : "lg:flex-row-reverse"}`}>
                  {/* Content */}
                  <div className="lg:w-5/12">
                    <motion.div
                      className="glass p-8 rounded-2xl relative group cursor-pointer"
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Number Badge */}
                      <div className={`absolute -top-4 ${isEven ? "-right-4" : "-left-4"} w-16 h-16 rounded-full bg-gradient-to-br ${phase.color} flex items-center justify-center text-2xl shadow-lg`}>
                        {phase.number}
                      </div>

                      {/* Icon */}
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${phase.color} flex items-center justify-center mb-6`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      <h3 className="text-2xl mb-4">{phase.title}</h3>
                      <p className="text-white/60">{phase.description}</p>

                      {/* Glow Effect */}
                      <motion.div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: `radial-gradient(circle at center, rgba(255, 255, 255, 0.05) 0%, transparent 70%)`,
                        }}
                      />
                    </motion.div>
                  </div>

                  {/* Center Circle */}
                  <div className="hidden lg:flex lg:w-2/12 justify-center">
                    <motion.div
                      className={`w-4 h-4 rounded-full bg-gradient-to-br ${phase.color}`}
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: index * 0.2 + 0.3, duration: 0.4 }}
                      whileHover={{ scale: 2 }}
                    >
                      <motion.div
                        className="w-full h-full rounded-full"
                        animate={{
                          boxShadow: [
                            "0 0 0 0 rgba(255, 255, 255, 0.7)",
                            "0 0 0 10px rgba(255, 255, 255, 0)",
                          ],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.5,
                        }}
                      />
                    </motion.div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden lg:block lg:w-5/12" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
    </section>
  );
}
