import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-black">
            NEXUS
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("services")} className="hover:text-gray-600 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection("work")} className="hover:text-gray-600 transition-colors">
              Work
            </button>
            <button onClick={() => scrollToSection("about")} className="hover:text-gray-600 transition-colors">
              About
            </button>
            <Button onClick={() => scrollToSection("contact")}>Get in Touch</Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-4 pb-4">
            <button onClick={() => scrollToSection("services")} className="text-left hover:text-gray-600 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection("work")} className="text-left hover:text-gray-600 transition-colors">
              Work
            </button>
            <button onClick={() => scrollToSection("about")} className="text-left hover:text-gray-600 transition-colors">
              About
            </button>
            <Button onClick={() => scrollToSection("contact")} className="w-full">Get in Touch</Button>
          </nav>
        )}
      </div>
    </header>
  );
}
