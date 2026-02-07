import { ArrowDown, Code2, Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDMwaC02di02aDZ2LTZoNnY2aDZ2NmgtNnY2aC02di02eiIvPjwvZz48L2c+PC9zdmc+')] opacity-80"></div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto animate-fade-in">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Code2 className="w-20 h-20 text-green-400" />
            <Sparkles className="w-8 h-8 text-green-300 absolute -top-2 -right-2 opacity-90" />
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight">
          Hi, I'm <span className="text-green-400">Alex Cooper</span>
        </h1>

        <p className="text-2xl md:text-3xl text-slate-300 mb-4 font-light">
          Full-Stack Web Developer
        </p>

        <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Crafting beautiful, functional, and user-friendly web experiences with modern technologies
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToProjects}
            className="group bg-green-500 text-slate-950 px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-green-400 transform hover:scale-[1.02] transition-all duration-300 flex items-center gap-2"
          >
            View My Work
            <ArrowDown className="w-5 h-5 group-hover:animate-bounce" />
          </button>

          <a
            href="#contact"
            className="border-2 border-green-400 text-green-400 px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-400 hover:text-slate-950 transform hover:scale-[1.02] transition-all duration-300"
          >
            Get In Touch
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-8 h-8 text-green-400/60" />
      </div>
    </section>
  );
}
