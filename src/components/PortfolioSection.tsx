import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ExternalLink, X } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Neural Commerce",
    category: "E-Commerce Platform",
    image: "https://images.unsplash.com/photo-1511963118349-e2b22c0efcfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZSUyMG5lb258ZW58MXx8fHwxNzYyNzYwNTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A next-gen shopping experience with AI-powered recommendations and immersive 3D product views.",
    tools: ["React", "Three.js", "Node.js", "TensorFlow"],
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    id: 2,
    title: "Quantum Brand",
    category: "Brand Identity",
    image: "https://images.unsplash.com/photo-1762279388952-85187155e48d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neSUyMGFic3RyYWN0fGVufDF8fHx8MTc2MjY5OTk0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Complete brand transformation for a tech startup, from logo to motion design system.",
    tools: ["Figma", "After Effects", "Illustrator"],
    gradient: "from-purple-500 to-pink-600",
  },
  {
    id: 3,
    title: "Studio Flow",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1749063294446-7dd6afac9c79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwZGVzaWduJTIwc3R1ZGlvfGVufDF8fHx8MTc2MjcwNzU3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A stunning portfolio website for a creative studio featuring parallax scrolling and WebGL effects.",
    tools: ["Next.js", "WebGL", "GSAP", "Tailwind"],
    gradient: "from-pink-500 to-rose-600",
  },
  {
    id: 4,
    title: "Cyber Metrics",
    category: "Dashboard Design",
    image: "https://images.unsplash.com/photo-1603201667230-bd139210db18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY3JlYXRpdmUlMjB3b3JrfGVufDF8fHx8MTc2Mjc2MDU1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Real-time analytics dashboard with advanced data visualization and predictive insights.",
    tools: ["Vue.js", "D3.js", "Python", "FastAPI"],
    gradient: "from-blue-500 to-cyan-600",
  },
  {
    id: 5,
    title: "Neon Nights",
    category: "Mobile App",
    image: "https://images.unsplash.com/photo-1561382781-76dd6a2ce0b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBkYXJrfGVufDF8fHx8MTc2Mjc2MDU1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Social networking app with AR filters and real-time collaboration features.",
    tools: ["React Native", "ARKit", "Firebase"],
    gradient: "from-green-500 to-emerald-600",
  },
  {
    id: 6,
    title: "Prism Media",
    category: "Content Platform",
    image: "https://images.unsplash.com/photo-1640963269654-3fe248c5fba6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NjI2OTE4OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Video streaming platform with AI content curation and interactive live features.",
    tools: ["Angular", "WebRTC", "AWS", "GraphQL"],
    gradient: "from-orange-500 to-red-600",
  },
];

export function PortfolioSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const selectedProjectData = projects.find((p) => p.id === selectedProject);

  return (
    <section id="work" className="relative py-32 overflow-hidden" ref={ref}>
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
            Portfolio
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Featured Work
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A showcase of our most innovative projects that pushed creative boundaries.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group relative cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              onClick={() => setSelectedProject(project.id)}
            >
              <motion.div
                className="relative overflow-hidden rounded-2xl aspect-[4/3]"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
              >
                {/* Image */}
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />

                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-80 transition-opacity duration-500`} />

                {/* Content Overlay */}
                <motion.div
                  className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={{ y: 20 }}
                  whileHover={{ y: 0 }}
                >
                  <span className="text-sm text-white/80 mb-2">{project.category}</span>
                  <h3 className="text-2xl mb-2">{project.title}</h3>
                  <div className="flex items-center gap-2 text-white/90">
                    <span className="text-sm">View Project</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </motion.div>

                {/* Glow Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/30 transition-all duration-500" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && selectedProjectData && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            className="glass-dark max-w-4xl w-full rounded-2xl overflow-hidden relative"
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
              onClick={() => setSelectedProject(null)}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-video relative overflow-hidden">
              <ImageWithFallback
                src={selectedProjectData.image}
                alt={selectedProjectData.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${selectedProjectData.gradient} opacity-20`} />
            </div>

            <div className="p-8">
              <span className="text-sm text-cyan-400 mb-2 block">{selectedProjectData.category}</span>
              <h3 className="text-3xl mb-4">{selectedProjectData.title}</h3>
              <p className="text-white/70 mb-6">{selectedProjectData.description}</p>
              
              <div>
                <h4 className="text-sm text-white/60 mb-3">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProjectData.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full glass border border-cyan-500/30 text-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
