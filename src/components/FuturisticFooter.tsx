import { motion } from "motion/react";
import { Instagram, Linkedin, Twitter, Github, Zap } from "lucide-react";

export function FuturisticFooter() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Services: ["Brand Identity", "Web Development", "UI/UX Design", "Digital Marketing"],
    Company: ["About Us", "Our Work", "Careers", "Blog"],
    Resources: ["Case Studies", "Insights", "Contact", "FAQ"],
  };

  const socialLinks = [
    { icon: Twitter, href: "#", color: "from-cyan-400 to-blue-500" },
    { icon: Instagram, href: "#", color: "from-purple-500 to-pink-500" },
    { icon: Linkedin, href: "#", color: "from-blue-500 to-cyan-500" },
    { icon: Github, href: "#", color: "from-pink-500 to-rose-500" },
  ];

  return (
    <footer className="relative py-20 overflow-hidden border-t border-white/10">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              className="flex items-center gap-2 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center"
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(0, 255, 255, 0.3)",
                    "0 0 30px rgba(147, 51, 234, 0.4)",
                    "0 0 20px rgba(0, 255, 255, 0.3)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Zap className="w-7 h-7 text-white" />
              </motion.div>
              <span className="text-2xl tracking-wider font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                NEXUS
              </span>
            </motion.div>
            
            <p className="text-white/60 mb-6 max-w-sm">
              Crafting digital experiences that push boundaries and create lasting impact for visionary brands worldwide.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 rounded-lg bg-gradient-to-br ${social.color} flex items-center justify-center`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="mb-4 text-lg">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-white/60 hover:text-cyan-400 transition-colors inline-block"
                      whileHover={{ x: 5 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          className="glass p-8 rounded-2xl mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl mb-4">Stay Updated</h3>
            <p className="text-white/60 mb-6">
              Subscribe to our newsletter for the latest insights, case studies, and updates.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:border-cyan-500 transition-all outline-none backdrop-blur-sm"
              />
              <motion.button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">Subscribe</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
                  initial={{ x: "100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/60 text-sm">
            <p>&copy; {currentYear} Nexus Digital Agency. All rights reserved.</p>
            <div className="flex gap-6">
              <motion.a
                href="#"
                className="hover:text-cyan-400 transition-colors"
                whileHover={{ y: -2 }}
              >
                Privacy Policy
              </motion.a>
              <motion.a
                href="#"
                className="hover:text-cyan-400 transition-colors"
                whileHover={{ y: -2 }}
              >
                Terms of Service
              </motion.a>
              <motion.a
                href="#"
                className="hover:text-cyan-400 transition-colors"
                whileHover={{ y: -2 }}
              >
                Cookies
              </motion.a>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Logo in Background */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-5"
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      >
        <Zap className="w-96 h-96" />
      </motion.div>

      {/* Background Glow */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />
    </footer>
  );
}
