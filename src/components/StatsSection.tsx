import { motion, useInView, useMotionValue, useTransform, animate } from "motion/react";
import { useRef, useEffect } from "react";
import { Award, Users, Briefcase, Globe2 } from "lucide-react";

const stats = [
  { icon: Award, value: 150, suffix: "+", label: "Awards Won", color: "from-cyan-500 to-blue-500" },
  { icon: Users, value: 500, suffix: "+", label: "Happy Clients", color: "from-purple-500 to-pink-500" },
  { icon: Briefcase, value: 1200, suffix: "+", label: "Projects Completed", color: "from-pink-500 to-rose-500" },
  { icon: Globe2, value: 45, suffix: "+", label: "Countries Reached", color: "from-orange-500 to-red-500" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [isInView, value, count]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <section className="relative py-20 overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <motion.div
                  className="relative inline-block mb-4"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Rotating Ring */}
                  <motion.div
                    className={`w-24 h-24 rounded-full bg-gradient-to-br ${stat.color} opacity-20 absolute inset-0`}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Icon Container */}
                  <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center relative`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  {/* Pulse Effect */}
                  <motion.div
                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${stat.color}`}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                  />
                </motion.div>

                <motion.div
                  className="text-4xl mb-2"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  <Counter value={stat.value} suffix={stat.suffix} />
                </motion.div>
                
                <p className="text-white/60">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />
    </section>
  );
}
