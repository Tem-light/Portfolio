import { useState } from 'react';

interface Skill {
  name: string;
  level: number;
  category: string;
  color: string;
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const skills: Skill[] = [
    { name: 'JavaScript', level: 95, category: 'Frontend', color: 'from-green-500 to-green-400' },
    { name: 'TypeScript', level: 90, category: 'Frontend', color: 'from-green-600 to-green-500' },
    { name: 'React', level: 95, category: 'Frontend', color: 'from-green-500 to-green-400' },
    { name: 'Vue.js', level: 85, category: 'Frontend', color: 'from-green-600 to-green-500' },
    { name: 'HTML/CSS', level: 98, category: 'Frontend', color: 'from-green-500 to-green-400' },
    { name: 'Tailwind CSS', level: 92, category: 'Frontend', color: 'from-green-600 to-green-500' },
    { name: 'Node.js', level: 88, category: 'Backend', color: 'from-green-500 to-green-400' },
    { name: 'Express', level: 85, category: 'Backend', color: 'from-green-600 to-green-500' },
    { name: 'PostgreSQL', level: 82, category: 'Backend', color: 'from-green-500 to-green-400' },
    { name: 'MongoDB', level: 80, category: 'Backend', color: 'from-green-600 to-green-500' },
    { name: 'Git', level: 90, category: 'Tools', color: 'from-green-500 to-green-400' },
    { name: 'Docker', level: 75, category: 'Tools', color: 'from-green-600 to-green-500' },
    { name: 'AWS', level: 70, category: 'Tools', color: 'from-green-500 to-green-400' },
    { name: 'Figma', level: 85, category: 'Tools', color: 'from-green-600 to-green-500' },
    { name: 'Problem Solving', level: 95, category: 'Soft Skills', color: 'from-green-500 to-green-400' },
    { name: 'Team Collaboration', level: 92, category: 'Soft Skills', color: 'from-green-600 to-green-500' },
    { name: 'Communication', level: 90, category: 'Soft Skills', color: 'from-green-500 to-green-400' },
  ];

  const categories = ['All', 'Frontend', 'Backend', 'Tools', 'Soft Skills'];

  const filteredSkills = activeCategory === 'All'
    ? skills
    : skills.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-5xl font-bold text-center mb-4 text-white">
          Skills & Expertise
        </h2>
        <div className="w-24 h-1 bg-green-400 mx-auto mb-12 rounded-full"></div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-green-500 text-slate-950'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-300 border border-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredSkills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-green-500/40 transform hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                <span className="text-lg font-semibold text-green-400">
                  {skill.level}%
                </span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{
                    width: `${skill.level}%`,
                    animation: 'slideIn 1s ease-out',
                  }}
                ></div>
              </div>
              <div className="mt-2 text-sm text-slate-500">
                {skill.category}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            width: 0%;
          }
        }
      `}</style>
    </section>
  );
}
