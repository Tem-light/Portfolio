import { Code2, Palette, Rocket, Users } from 'lucide-react';

export default function About() {
  const highlights = [
    { icon: Code2, title: 'Clean Code', description: 'Writing maintainable and scalable code', color: 'bg-green-500/20 text-green-400 border border-green-500/30' },
    { icon: Palette, title: 'Beautiful Design', description: 'Creating stunning user interfaces', color: 'bg-green-500/20 text-green-400 border border-green-500/30' },
    { icon: Rocket, title: 'Fast Performance', description: 'Optimized for speed and efficiency', color: 'bg-green-500/20 text-green-400 border border-green-500/30' },
    { icon: Users, title: 'User-Focused', description: 'Putting users at the center', color: 'bg-green-500/20 text-green-400 border border-green-500/30' },
  ];

  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-5xl font-bold text-center mb-4 text-white">
          About Me
        </h2>
        <div className="w-24 h-1 bg-green-400 mx-auto mb-16 rounded-full"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 md:order-1">
            <h3 className="text-3xl font-bold mb-6 text-white">
              Building the web, one line at a time
            </h3>
            <p className="text-lg text-slate-400 mb-4 leading-relaxed">
              I'm a passionate web developer with over 5 years of experience creating dynamic and responsive web applications. I specialize in building modern, user-friendly interfaces that provide exceptional user experiences.
            </p>
            <p className="text-lg text-slate-400 mb-4 leading-relaxed">
              My journey in web development started with a curiosity about how websites work, and it has evolved into a career where I get to solve complex problems and bring creative ideas to life every day.
            </p>
            <p className="text-lg text-slate-400 leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing my knowledge with the developer community.
            </p>
          </div>

          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-green-500/20 rounded-3xl transform rotate-6 scale-105 border border-green-500/30"></div>
              <div className="relative bg-slate-800 rounded-3xl p-8 border border-slate-700 transform hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Profile"
                  className="rounded-2xl shadow-2xl w-full max-w-sm"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group bg-slate-800/50 rounded-2xl p-6 border border-slate-700 hover:border-green-500/40 transform hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-xl ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold mb-2 text-white">{item.title}</h4>
              <p className="text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
