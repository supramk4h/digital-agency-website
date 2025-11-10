import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 pt-20">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-black text-white rounded-full">
            Digital Excellence
          </div>
          <h1 className="mb-6">
            We craft digital experiences that drive results
          </h1>
          <p className="mb-8 text-gray-600 max-w-2xl mx-auto">
            A creative digital agency specializing in branding, web design, and digital marketing. 
            We transform ideas into powerful digital solutions that help your business thrive.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={scrollToContact} className="group">
              Start Your Project
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            <Button size="lg" variant="outline" onClick={() => {
              const element = document.getElementById("work");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}>
              View Our Work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
