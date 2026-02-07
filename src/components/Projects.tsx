import { ExternalLink, Github } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image_url: string;
  demo_url?: string;
  github_url?: string;
}

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-featured online shopping platform with cart, checkout, and payment integration.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    image_url: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo_url: '#',
    github_url: '#',
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates and team features.',
    technologies: ['TypeScript', 'React', 'Tailwind'],
    image_url: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo_url: '#',
    github_url: '#',
  },
  {
    id: '3',
    title: 'Social Media Dashboard',
    description: 'Analytics dashboard for tracking social media metrics across multiple platforms.',
    technologies: ['Vue.js', 'Chart.js', 'Firebase', 'CSS'],
    image_url: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo_url: '#',
    github_url: '#',
  },
  {
    id: '4',
    title: 'Weather Forecast App',
    description: 'Real-time weather application with location-based forecasts and beautiful animations.',
    technologies: ['React', 'OpenWeather API', 'CSS3', 'Geolocation'],
    image_url: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo_url: '#',
    github_url: '#',
  },
  {
    id: '5',
    title: 'Recipe Finder',
    description: 'Discover and save recipes with advanced search filters and meal planning features.',
    technologies: ['React', 'Redux', 'Spoonacular API', 'Bootstrap'],
    image_url: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo_url: '#',
    github_url: '#',
  },
  {
    id: '6',
    title: 'Portfolio Builder',
    description: 'Easy-to-use portfolio builder with customizable templates and drag-and-drop interface.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind'],
    image_url: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600',
    demo_url: '#',
    github_url: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-5xl font-bold text-center mb-4 text-white">
          Featured Projects
        </h2>
        <div className="w-24 h-1 bg-green-400 mx-auto mb-16 rounded-full"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-green-500/40 transform hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-green-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-sm font-medium border border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  {project.demo_url && (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-green-400 hover:text-green-300 font-semibold transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-slate-400 hover:text-green-400 font-semibold transition-colors"
                    >
                      <Github className="w-5 h-5" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
