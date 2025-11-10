import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Linkedin, Twitter, Globe } from "lucide-react";

const team = [
  {
    name: "Alex Rivera",
    role: "Creative Director",
    bio: "Visionary designer with 10+ years crafting award-winning digital experiences.",
    socials: { linkedin: "#", twitter: "#", website: "#" },
  },
  {
    name: "Jordan Chen",
    role: "Lead Developer",
    bio: "Full-stack engineer specializing in performance optimization and scalable architecture.",
    socials: { linkedin: "#", twitter: "#", website: "#" },
  },
  {
    name: "Sam Taylor",
    role: "Brand Strategist",
    bio: "Strategic thinker transforming brands through compelling narratives and positioning.",
    socials: { linkedin: "#", twitter: "#", website: "#" },
  },
  {
    name: "Morgan Lee",
    role: "UX Designer",
    bio: "User advocate creating intuitive experiences backed by research and empathy.",
    socials: { linkedin: "#", twitter: "#", website: "#" },
  },
  {
    name: "Casey Kim",
    role: "Motion Designer",
    bio: "Animation specialist bringing interfaces to life with fluid, purposeful motion.",
    socials: { linkedin: "#", twitter: "#", website: "#" },
  },
  {
    name: "Riley Foster",
    role: "Marketing Lead",
    bio: "Growth expert driving results through data-driven campaigns and creative storytelling.",
    socials: { linkedin: "#", twitter: "#", website: "#" },
  },
];

export function TeamSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="team" className="relative py-32 overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block px-4 py-2 rounded-full glass border border-cyan-500/30 mb-6 text-sm"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Meet the Team
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
              Creative Minds
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Talented individuals united by passion for exceptional design and innovation.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <motion.div
                className="glass rounded-2xl overflow-hidden cursor-pointer relative"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.4 }}
              >
                {/* Avatar Placeholder with Gradient */}
                <div className="aspect-square relative overflow-hidden bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-pink-500/20">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-purple-500 to-pink-500"
                    initial={{ opacity: 0.1 }}
                    animate={{
                      opacity: hoveredIndex === index ? 0.3 : 0.1,
                      scale: hoveredIndex === index ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.4 }}
                  />
                  
                  {/* Neon Outline */}
                  <motion.div
                    className="absolute inset-4 border-2 rounded-full"
                    style={{
                      borderImage: "linear-gradient(135deg, #00ffff, #ff00ff) 1",
                    }}
                    animate={{
                      rotate: hoveredIndex === index ? 180 : 0,
                    }}
                    transition={{ duration: 0.6 }}
                  />

                  {/* Initial */}
                  <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-50">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="text-xl mb-2">{member.name}</h3>
                  <p className="text-cyan-400 mb-4">{member.role}</p>
                  
                  {/* Bio - shows on hover */}
                  <motion.p
                    className="text-white/60 text-sm mb-4 overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: hoveredIndex === index ? "auto" : 0,
                      opacity: hoveredIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {member.bio}
                  </motion.p>

                  {/* Social Links */}
                  <motion.div
                    className="flex gap-3 overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: hoveredIndex === index ? "auto" : 0,
                      opacity: hoveredIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.a
                      href={member.socials.linkedin}
                      className="w-10 h-10 rounded-full glass border border-cyan-500/30 flex items-center justify-center hover:border-cyan-500 hover:bg-cyan-500/10 transition-all"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Linkedin className="w-4 h-4" />
                    </motion.a>
                    <motion.a
                      href={member.socials.twitter}
                      className="w-10 h-10 rounded-full glass border border-purple-500/30 flex items-center justify-center hover:border-purple-500 hover:bg-purple-500/10 transition-all"
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Twitter className="w-4 h-4" />
                    </motion.a>
                    <motion.a
                      href={member.socials.website}
                      className="w-10 h-10 rounded-full glass border border-pink-500/30 flex items-center justify-center hover:border-pink-500 hover:bg-pink-500/10 transition-all"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Globe className="w-4 h-4" />
                    </motion.a>
                  </motion.div>
                </div>

                {/* Glow Border on Hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-transparent"
                  animate={{
                    borderColor: hoveredIndex === index ? "rgba(0, 255, 255, 0.3)" : "transparent",
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl" />
    </section>
  );
}
