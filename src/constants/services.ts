import {
  Code2,
  Globe,
  Layout,
  Zap,
  Shield,
  ArrowRightLeft,
  Cpu,
  ShoppingCart,
  GraduationCap,
  Briefcase,
  CalendarDays,
  Search
} from 'lucide-react';

export const SERVICES = [
  {
    id: 'wp-design',
    title: 'WordPress Website Design',
    description: 'Custom, high-converting WordPress websites tailored to your brand identity.',
    benefits: ['Mobile Responsive', 'SEO Friendly', 'Easy to Manage'],
    icon: Globe
  },
  {
    id: 'elementor',
    title: 'Elementor Development',
    description: 'Expert Elementor page building with pixel-perfect precision and custom widgets.',
    benefits: ['Drag & Drop Control', 'Fast Development', 'Custom Styling'],
    icon: Layout
  },
  {
    id: 'speed-opt',
    title: 'Speed Optimization',
    description: 'Blazing fast loading speeds to improve user experience and SEO rankings.',
    benefits: ['Core Web Vitals', 'Image Compression', 'Caching Setup'],
    icon: Zap
  },
  {
    id: 'security',
    title: 'Security Optimization',
    description: 'Hardening your website against malware, hacks, and unauthorized access.',
    benefits: ['Malware Scanning', 'Firewall Setup', 'Regular Backups'],
    icon: Shield
  },
  {
    id: 'migration',
    title: 'Website Migration',
    description: 'Seamlessly move your website between hosts with zero downtime.',
    benefits: ['Safe Data Transfer', 'DB Optimization', 'SSL Config'],
    icon: ArrowRightLeft
  },
  {
    id: 'ai-to-wp',
    title: 'AI HTML to WordPress',
    description: 'Converting AI-generated HTML/CSS structures into fully functional WordPress themes.',
    benefits: ['Modern Code', 'Dynamic Content', 'Full Customization'],
    icon: Cpu
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Development',
    description: 'Scale your business with powerful WooCommerce solutions and secure payments.',
    benefits: ['Product Management', 'Secure Checkout', 'Inventory Sync'],
    icon: ShoppingCart
  },
  {
    id: 'lms',
    title: 'LMS Development',
    description: 'Build professional online learning platforms with courses, quizzes, and certificates.',
    benefits: ['Course Builder', 'Student Tracking', 'Payment Integration'],
    icon: GraduationCap
  },
  {
    id: 'portfolio',
    title: 'Portfolio Websites',
    description: 'Showcase your work with elegant, personal portfolio websites that stand out.',
    benefits: ['Visual Impact', 'Skill Showcase', 'Lead Generation'],
    icon: Briefcase
  },
  {
    id: 'booking',
    title: 'Service Booking Websites',
    description: 'Automate your appointments with a professional booking system.',
    benefits: ['Calendar Sync', 'Email Notifications', 'Online Payments'],
    icon: CalendarDays
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    description: 'On-page and technical SEO to help you rank higher on search engines.',
    benefits: ['Keyword Targeting', 'Meta Descriptions', 'Sitemap Generation'],
    icon: Search
  }
];
