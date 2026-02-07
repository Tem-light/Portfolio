import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  content: string;
  avatar_url?: string;
}

const TESTIMONIALS: Testimonial[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      role: 'Product Manager',
      company: 'Tech Innovations Inc.',
      content: 'Working with Alex was an absolute pleasure. Their attention to detail and ability to translate complex requirements into elegant solutions is remarkable. The project was delivered on time and exceeded our expectations.',
      avatar_url: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: '2',
      name: 'Michael Chen',
      role: 'CEO',
      company: 'StartupHub',
      content: 'Alex is a talented developer who brings both technical expertise and creative problem-solving to every project. They helped us build a robust platform that our users love. Highly recommended!',
      avatar_url: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      role: 'Design Lead',
      company: 'Creative Studios',
      content: 'The collaboration was seamless. Alex understood our design vision perfectly and implemented it with pixel-perfect precision. Their communication throughout the project was excellent.',
      avatar_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: '4',
      name: 'David Thompson',
      role: 'Founder',
      company: 'EcoCommerce',
      content: 'Outstanding work! Alex delivered a high-performance e-commerce platform that has significantly improved our conversion rates. Their expertise in modern web technologies is impressive.',
      avatar_url: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
  ];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentTestimonial = TESTIMONIALS[currentIndex];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  return (
    <section id="testimonials" className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djZoLTZ2LTZoNnptMCAwaDZ2LTZoLTZ2NnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-60"></div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <h2 className="text-5xl font-bold text-center mb-4 text-white">
          Client Testimonials
        </h2>
        <div className="w-24 h-1 bg-green-400 mx-auto mb-16 rounded-full"></div>

        <div className="relative">
          <div className="bg-slate-900 rounded-3xl p-8 md:p-12 border border-slate-800">
            <Quote className="w-16 h-16 text-green-400 mb-6 opacity-70" />

            <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed italic">
              "{currentTestimonial.content}"
            </p>

            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-green-400/40 rounded-full blur-sm"></div>
                <img
                  src={currentTestimonial.avatar_url ?? 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200'}
                  alt={currentTestimonial.name}
                  className="relative w-16 h-16 rounded-full object-cover border-2 border-green-500/50"
                />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">
                  {currentTestimonial.name}
                </h4>
                <p className="text-slate-400">
                  {currentTestimonial.role}
                  {currentTestimonial.company && ` at ${currentTestimonial.company}`}
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="bg-slate-800 text-green-400 p-3 rounded-full border border-slate-700 hover:bg-slate-700 hover:border-green-500/50 transform hover:scale-105 transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-green-400 w-8'
                      : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="bg-slate-800 text-green-400 p-3 rounded-full border border-slate-700 hover:bg-slate-700 hover:border-green-500/50 transform hover:scale-105 transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
