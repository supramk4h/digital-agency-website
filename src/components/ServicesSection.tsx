import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Palette, Code, TrendingUp, Sparkles, Globe, Layers } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Brand Identity",
    description: "Craft compelling brand narratives that resonate with your audience and establish lasting connections.",
    color: "from-cyan-500 to-blue-500",
    glowColor: "rgba(0, 255, 255, 0.2)",
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Build lightning-fast, scalable web experiences using cutting-edge technologies and frameworks.",
    color: "from-purple-500 to-pink-500",
    glowColor: "rgba(147, 51, 234, 0.2)",
  },
  {
    icon: Sparkles,
    title: "UI/UX Design",
    description: "Design intuitive interfaces that delight users and drive engagement through thoughtful interactions.",
    color: "from-pink-500 to-rose-500",
    glowColor: "rgba(255, 0, 255, 0.2)",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Amplify your reach with data-driven strategies that convert audiences into loyal customers.",
    color: "from-blue-500 to-cyan-500",
    glowColor: "rgba(59, 130, 246, 0.2)",
  },
  {
    icon: Globe,
    title: "SEO Strategy",
    description: "Dominate search rankings with comprehensive optimization strategies tailored to your industry.",
    color: "from-green-500 to-emerald-500",
    glowColor: "rgba(16, 185, 129, 0.2)",
  },
  {
    icon: Layers,
    title: "3D & Motion",
    description: "Bring your vision to life with stunning 3D graphics and fluid motion design that captivates.",
    color: "from-orange-500 to-red-500",
    glowColor: "rgba(255, 165, 0, 0.2)",
  },
];

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  return (
    <section id="services" className="relative py-32 overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block px-4 py-2 rounded-full glass border border-purple-500/30 mb-6 text-sm"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            What We Do
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Our Expertise
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Comprehensive digital solutions designed to elevate your brand and drive measurable results.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <motion.div
                  className="glass p-8 rounded-2xl relative overflow-hidden cursor-pointer h-full"
                  whileHover={{
                    y: -10,
                    transition: { duration: 0.3 },
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Glow Effect on Hover */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at center, ${service.glowColor} 0%, transparent 70%)`,
                    }}
                  />

                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 relative z-10`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl mb-4 relative z-10">{service.title}</h3>
                  <p className="text-white/60 relative z-10">{service.description}</p>

                  {/* Animated Border */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background: `linear-gradient(135deg, transparent, ${service.glowColor}, transparent)`,
                      opacity: 0,
                    }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full" />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
    </section>
  );
}
