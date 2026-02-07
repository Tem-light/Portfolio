# Colorful Personal Portfolio Website

A vibrant and modern portfolio website built with React, TypeScript, Tailwind CSS, and Supabase. This fully responsive portfolio showcases projects, skills, testimonials, and blog posts with beautiful animations and interactive elements.

## Features

### 🎨 Stunning Visual Design
- Vibrant color schemes with gradients (cyan, blue, pink, orange, green)
- Smooth animations and transitions
- Hover effects and micro-interactions
- Responsive design for all devices

### 📱 Sections
1. **Hero Section** - Eye-catching introduction with animated background
2. **About Me** - Professional photo with bio and key highlights
3. **Projects Showcase** - Grid layout with project cards, technologies, and links
4. **Skills** - Interactive progress bars with category filtering
5. **Testimonials** - Carousel with client reviews
6. **Blog** - Recent articles with featured images
7. **Contact Form** - Validated form with Supabase integration
8. **Footer** - Social links and quick navigation

### 🚀 Technical Features
- Built with React 18 and TypeScript
- Supabase backend for data storage
- Tailwind CSS for styling
- Lucide React for icons
- Form validation
- Smooth scroll behavior
- Sticky navigation bar
- Mobile-responsive menu

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Supabase account

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure Supabase:
   - The `.env` file already contains your Supabase credentials
   - Database tables are automatically created

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Database Schema

The application uses Supabase with the following tables:

- **projects** - Portfolio projects with images, descriptions, and links
- **testimonials** - Client reviews and feedback
- **blog_posts** - Blog articles with featured images
- **contact_submissions** - Messages from the contact form

All tables have Row Level Security (RLS) enabled with appropriate policies.

## Customization

To personalize the portfolio:

1. Update personal information in `src/components/Hero.tsx`
2. Modify the About section in `src/components/About.tsx`
3. Add your projects directly to the Supabase database
4. Update social media links in `src/components/Footer.tsx`
5. Change colors in the Tailwind configuration if desired

## Sample Data

The application includes sample data for demonstration:
- 6 sample projects
- 4 sample testimonials
- 3 sample blog posts

You can replace this with real data by adding records to your Supabase tables.

## Technologies Used

- **Frontend**: React, TypeScript, Tailwind CSS
- **Icons**: Lucide React
- **Backend**: Supabase
- **Build Tool**: Vite
- **Styling**: CSS3 with custom animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.
