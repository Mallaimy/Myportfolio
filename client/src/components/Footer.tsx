import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      href: "https://github.com/abakarmahamat",
      color: "hover:text-gray-900"
    },
    {
      name: "LinkedIn", 
      icon: Linkedin,
      href: "https://linkedin.com/in/abakarmahamat",
      color: "hover:text-blue-600"
    },
    {
      name: "Email",
      icon: Mail,
      href: "mailto:abakar0809@gmail.com",
      color: "hover:text-green-600"
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Name and Title */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-2">Abakar Mahamat Mallah</h3>
            <p className="text-slate-400">Junior Cloud Solution Architect | IT Engineer | Data Developer</p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-8">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg ${link.color}`}
                aria-label={link.name}
              >
                <link.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          {/* Quick Navigation */}
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm">
            {['About', 'Skills', 'Experience', 'Education', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-slate-400 text-sm mb-4 md:mb-0">
                © 2024 Abakar Mahamat Mallah. All rights reserved.
              </p>
              <button
                onClick={scrollToTop}
                className="text-slate-400 hover:text-white transition-colors text-sm"
              >
                Back to top ↑
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}