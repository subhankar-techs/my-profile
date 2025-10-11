# Developer Portfolio Website

A modern, responsive developer portfolio website built with React.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Responsive Design** - Looks great on all screen sizes
- **Dark/Light Mode** - Seamless theme toggle with system preference detection
- **Smooth Animations** - Beautiful animations powered by Framer Motion
- **TypeScript** - Type-safe development experience
- **Modern UI** - Clean and professional design with Tailwind CSS

## Sections

1. **Navbar** - Clean, responsive navigation with dark/light mode toggle
2. **Hero Section** - Introduction with typewriter effect and profile image
3. **Skills** - Tech stack with animated skill bars
4. **Projects** - Interactive project cards with demo and GitHub links
5. **About Me** - Mission statement, timeline, and interests
6. **Contact** - Contact form with validation and social links
7. **Success Popup** - Smooth confirmation message after form submission
8. **Footer** - Minimal footer with signature and tech credits

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Technologies Used

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **Vite** - Fast build tool and development server
- **Lucide React** - Beautiful icon library

## Customization

### Personal Information

Update the following files with your personal information:

- `src/components/Hero.tsx` - Name, title, and social links
- `src/components/About.tsx` - Mission, timeline, and interests
- `src/components/Contact.tsx` - Contact information
- `src/components/Projects.tsx` - Your projects data
- `src/components/Skills.tsx` - Your skills and proficiency levels

### Styling

The project uses Tailwind CSS for styling. You can customize:

- Colors in `tailwind.config.js`
- Animations and transitions
- Component styles in individual component files

### Images

Replace placeholder images with your own:

- Profile image in `Hero.tsx`
- Project images in `Projects.tsx`

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

Feel free to reach out if you have any questions or suggestions!