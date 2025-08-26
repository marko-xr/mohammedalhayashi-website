# Mohammed Saleh Alhayashi - Portfolio Website

A modern, responsive portfolio website built with Next.js, showcasing my work as a Mobile Programmer and App Developer.

## 🚀 Features

- **Modern Design**: Clean, professional design with dark/light theme support
- **Responsive**: Fully responsive design that works on all devices
- **Interactive Animations**: Smooth animations using Framer Motion
- **Theme Switching**: Dark and light mode with system preference detection
- **Modern Tech Stack**: Built with Next.js 15, TypeScript, and Tailwind CSS
- **SEO Optimized**: Optimized for search engines with proper meta tags
- **Performance Focused**: Fast loading and optimized for performance

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes
- **Development**: ESLint, Turbopack

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Main page combining all sections
│   └── globals.css         # Global styles and CSS variables
├── components/
│   ├── Header.tsx          # Navigation header with theme toggle
│   ├── Hero.tsx            # Hero section with introduction
│   ├── About.tsx           # About section with personal info
│   ├── Skills.tsx          # Skills and technologies
│   ├── Projects.tsx        # Project showcase
│   ├── Experience.tsx      # Work experience timeline
│   ├── Blog.tsx            # Blog posts section
│   ├── Contact.tsx         # Contact form and information
│   ├── Footer.tsx          # Footer with social links
│   └── theme-provider.tsx  # Theme context provider
└── lib/
    └── utils.ts            # Utility functions
```

## 🎨 Design Features

### Color Scheme
- **Primary Colors**: Red (#ef4444, #dc2626, #b91c1c)
- **Background**: White/Black with proper contrast
- **Accent Colors**: Various shades of gray for hierarchy

### Sections
1. **Hero Section**: Introduction with animated elements and call-to-action buttons
2. **About Section**: Personal story with statistics and key highlights
3. **Skills Section**: Technical skills with progress bars and technology tags
4. **Projects Section**: Featured projects with filtering and detailed descriptions
5. **Experience Section**: Professional timeline with detailed job descriptions
6. **Blog Section**: Latest blog posts and articles
7. **Contact Section**: Contact form and information
8. **Footer**: Additional links and social media

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mohammed-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code linting

## 📝 Customization

### Personal Information
Update the following files with your personal information:

1. **src/app/layout.tsx**: Update metadata (title, description, keywords)
2. **src/components/Hero.tsx**: Update name, title, and contact links
3. **src/components/About.tsx**: Update personal story and statistics
4. **src/components/Skills.tsx**: Update skills and technologies
5. **src/components/Experience.tsx**: Update work experience
6. **src/components/Contact.tsx**: Update contact information

### Projects
Update the projects array in **src/components/Projects.tsx** with your actual projects:

```typescript
const projects = [
  {
    id: 1,
    title: "Your Project Title",
    description: "Project description...",
    technologies: ["React Native", "Firebase", "etc"],
    category: "Mobile App",
    link: "https://your-project-link.com",
    github: "https://github.com/your-username/project",
    featured: true
  },
  // Add more projects...
];
```

### Contact Information
Update contact details in:
- **src/components/Hero.tsx**: Social media links
- **src/components/Contact.tsx**: Email, phone, LinkedIn
- **src/components/Footer.tsx**: All contact information

### Theme Colors
Customize colors in **src/app/globals.css**:
```css
:root {
  --primary: #ef4444; /* Change to your preferred color */
  /* Update other color variables as needed */
}
```

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Render
- Railway

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: Full-featured layout with animations
- **Tablet**: Adapted layout with touch-friendly interactions
- **Mobile**: Optimized mobile experience with hamburger menu

## ⚡ Performance

- **Lighthouse Score**: Optimized for 90+ scores across all metrics
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic code splitting for optimal loading
- **Caching**: Proper caching strategies for static assets

## 🔧 Development

### Code Style
- TypeScript for type safety
- ESLint for code linting
- Consistent component structure
- Proper error handling

### Best Practices
- Semantic HTML structure
- Accessibility considerations
- SEO optimization
- Performance optimization
- Responsive design principles

## 📧 Contact

**Mohammed Saleh Alhayashi**
- Email: mohammed.alhayashi@email.com
- Phone: +1 (555) 123-4567
- LinkedIn: [linkedin.com/in/mohammed-saleh](https://linkedin.com/in/mohammed-saleh)
- GitHub: [github.com/mohammed-saleh](https://github.com/mohammed-saleh)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Note**: This is a professional portfolio template. Please update all personal information, projects, and contact details with your actual information before deployment.
