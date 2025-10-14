import { Github, Instagram, Linkedin, Mail, Twitter, Phone, MapPin } from 'lucide-react';
import { 
  FaReact, 
  FaJs, 
  FaNodeJs, 
  FaPython, 
  FaHtml5,  
  FaGitAlt 
} from 'react-icons/fa';
import { 
  SiTypescript, 
  SiMongodb, 
  SiPostman, 
  SiTailwindcss 
} from 'react-icons/si';
import { Project } from '../types';

// Hero Component Constants
export const HERO_WORDS = ['Full Stack Developer', 'Problem Solver'];
export const HERO_DESCRIPTION = 'Full Stack Developer passionate about creating amazing web experiences.';
export const HERO_CV_URL = 'https://drive.google.com/file/d/1ggosvymIfwzMR3QFRZ7d_zM0wwwDNUxV/view?usp=drive_link';

export const HERO_SOCIAL_LINKS = [
  { icon: Github, href: 'https://github.com/subhankar-techs/', color: '#333333' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/subhankar-techs/', color: '#0077B5' },
  { icon: Mail, href: 'mailto:subhankar.techs@gmail.com', color: '#EA4335' },
  { icon: Twitter, href: 'https://twitter.com/subhankar_techs', color: '#1DA1F2' },
  { icon: Instagram, href: 'https://www.instagram.com/subhankar.techs/', color: '#E4405F' }
];

// About Component Constants
export const ABOUT_TIMELINE = [
  {
    year: '2025',
    title: 'Full Stack Developer',
    description: 'Starting my professional journey on impactful projects'
  },
  {
    year: '2025',
    title: 'Master of Computer Application',
    description: 'Completed advanced studies in Computer Applications from Calcutta Institute of Technology'
  },
  {
    year: '2023',
    title: 'Bachelor of Computer Application',
    description: 'Graduated with honors in Computer Applications from Vidyasagar University'
  }
];

export const ABOUT_INTERESTS = [
  'Clean Code Architecture',
  'Open Source Contributions',
  'Web Development',
  'Backend APIs'
];

export const ABOUT_MISSION = "I believe in creating digital solutions that make a real difference in people's lives. My goal is to bridge the gap between complex technology and user-friendly experiences, ensuring that every project I work on delivers both functionality and delight.";

// Contact Component Constants - EmailJS Configuration
export const EMAILJS_CONFIG = {
  serviceId: 'subhankardev-contactForm',
  templateId: 'template_5yb850k',
  publicKey: 'J0jLGTAb9HwEUcKjI'
};

export const CONTACT_INFO = [
  {
    icon: Mail,
    label: 'Email',
    value: 'subhankar.techs@gmail.com',
    href: 'mailto:subhankar.techs@gmail.com'
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 8167002090',
    href: 'tel:+918167002090'
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Panskura, West Bengal, India',
    href: 'https://maps.app.goo.gl/MsSfCxhogDVYrLYq8'
  }
];

export const CONTACT_SOCIAL_LINKS = [
  { icon: Github, href: 'https://github.com/subhankar-techs/', label: 'GitHub', color: '#333333' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/subhankar-techs/', label: 'LinkedIn', color: '#0077B5' },
  { icon: Twitter, href: 'https://twitter.com/subhankar_techs', label: 'Twitter', color: '#1DA1F2' },
  { icon: Instagram, href: 'https://www.instagram.com/subhankar.techs/', label: 'Instagram', color: '#E4405F' }
];

// Footer Component Constants
export const FOOTER_MADE_WITH_TEXT = 'Made with love and lots of coffee';
export const FOOTER_TECH_STACK = 'Built with React, TypeScript, Tailwind CSS & Framer Motion';
export const FOOTER_COPYRIGHT = 'SubhankarDev Portfolio. All rights reserved.';

// Navbar Component Constants
export const NAV_ITEMS = ['Home', 'Skills', 'Projects', 'About', 'Contact'];
export const BRAND_NAME = 'SubhankarDev';

// Projects Component Constants
export const PROJECTS: Project[] = [
  // {
  //   id: 1,
  //   title: 'E-Commerce Platform',
  //   description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB',
  //   image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop',
  //   technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
  //   demoUrl: '#',
  //   githubUrl: '#'
  // },
  // {
  //   id: 2,
  //   title: 'Task Management App',
  //   description: 'Collaborative task management with real-time updates',
  //   image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop',
  //   technologies: ['Next.js', 'TypeScript', 'Prisma', 'Socket.io'],
  //   demoUrl: '#',
  //   githubUrl: '#'
  // },
  // {
  //   id: 3,
  //   title: 'Weather Dashboard',
  //   description: 'Beautiful weather app with location-based forecasts',
  //   image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=500&h=300&fit=crop',
  //   technologies: ['React', 'OpenWeather API', 'Chart.js'],
  //   demoUrl: '#',
  //   githubUrl: '#'
  // },
  // {
  //   id: 4,
  //   title: 'Social Media Dashboard',
  //   description: 'Analytics dashboard for social media management',
  //   image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop',
  //   technologies: ['Vue.js', 'D3.js', 'Express', 'PostgreSQL'],
  //   demoUrl: '#',
  //   githubUrl: '#'
  // }
];

// Skills Component Constants
export const SKILLS = [
  { name: 'React/Next.js', level: 80, icon: FaReact, color: '#00B0D4' },
  { name: 'JavaScript', level: 70, icon: FaJs, color: '#C5B800' },
  { name: 'TypeScript', level: 85, icon: SiTypescript, color: '#3178C6' },
  { name: 'Node.js', level: 80, icon: FaNodeJs, color: '#339933' },
  { name: 'Python', level: 60, icon: FaPython, color: '#3776AB' },
  { name: 'MongoDB', level: 80, icon: SiMongodb, color: '#47A248' },
  { name: 'Postman', level: 85, icon: SiPostman, color: '#FF6C37' },
  { name: 'HTML & CSS', level: 90, icon: FaHtml5, color: '#E34F26' },
  { name: 'Tailwind CSS', level: 70, icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Git & GitHub', level: 85, icon: FaGitAlt, color: '#F05032' }
];

// Success Popup Constants
export const SUCCESS_MESSAGE = {
  title: 'Message Sent!',
  description: "Thank you for reaching out! I'll get back to you as soon as possible.",
  buttonText: 'Close'
};