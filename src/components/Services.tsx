import { Palette, Code, TrendingUp, Sparkles } from "lucide-react";
import { Card } from "./ui/card";

const services = [
  {
    icon: Palette,
    title: "Brand Identity",
    description: "Create memorable brand identities that resonate with your audience and stand out in the market.",
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Build fast, scalable, and beautiful websites using the latest technologies and best practices.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Drive growth with data-driven marketing strategies that connect with your target audience.",
  },
  {
    icon: Sparkles,
    title: "UI/UX Design",
    description: "Design intuitive and engaging user experiences that delight users and achieve business goals.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive suite of digital services to help your business grow and succeed online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
