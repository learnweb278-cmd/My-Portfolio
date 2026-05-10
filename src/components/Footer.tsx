import { Link } from 'react-router-dom';
import { Mail, Phone, Github, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';

const FOOTER_LINKS = {
  Services: [
    { name: 'WP Design', path: '/services' },
    { name: 'SEO Optimization', path: '/services' },
    { name: 'Ecommerce', path: '/services' },
    { name: 'Speed Opt.', path: '/services' },
  ],
  Company: [
    { name: 'About Ahmed', path: '/about' },
    { name: 'Portfolio', path: '/#portfolio' },
    { name: 'Contact Me', path: '/contact' },
    { name: 'Privacy Policy', path: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Bio */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <span className="font-bold text-white text-xl">AJ</span>
              </div>
              <span className="font-bold text-xl tracking-tight">Ahmed Javed</span>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              Professional AI-powered website developer and WordPress expert helping businesses scale their digital presence.
            </p>
            <div className="flex items-center gap-4">
              {[Github, Twitter, Linkedin, Instagram].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title} className="space-y-6">
              <h4 className="text-white font-bold tracking-wider uppercase text-sm">{title}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-purple-400 transition-colors flex items-center group"
                    >
                      <ArrowRight className="w-0 h-3 group-hover:w-3 mr-0 group-hover:mr-2 transition-all opacity-0 group-hover:opacity-100" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-white font-bold tracking-wider uppercase text-sm">Get In Touch</h4>
            <div className="space-y-4">
              <a href="mailto:learnweb278@gmail.com" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <span>learnweb278@gmail.com</span>
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <span>+1 (234) 567-890</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Ahmed Javed. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link to="#" className="hover:text-white">Terms of Service</Link>
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
