import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Users, Award, Rocket } from "lucide-react";

const stats = [
  { icon: Users, value: "50+", label: "Clients Worldwide" },
  { icon: Award, value: "100+", label: "Projects Completed" },
  { icon: Rocket, value: "5+", label: "Years Experience" },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="mb-6">About Nexus</h2>
            <p className="text-gray-600 mb-6">
              We are a team of passionate creatives, designers, and developers dedicated to 
              crafting exceptional digital experiences. With years of experience in the industry, 
              we've helped businesses of all sizes achieve their digital goals.
            </p>
            <p className="text-gray-600 mb-8">
              Our approach combines strategic thinking, creative design, and cutting-edge 
              technology to deliver solutions that not only look great but drive real business results.
            </p>

            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Icon size={24} />
                    </div>
                    <div className="mb-1">{stat.value}</div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-lg overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1666698809123-44e998e93f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHRlYW0lMjBvZmZpY2V8ZW58MXx8fHwxNzYyNjM0Mjk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Creative team at work"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
