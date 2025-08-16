import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      href: "https://facebook.com/abakarmahamat",
    },
    {
      name: "Instagram", 
      icon: Instagram,
      href: "https://instagram.com/abakarmahamat",
    },
    {
      name: "Twitter",
      icon: Twitter,
      href: "https://twitter.com/abakarmahamat",
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-blue-700 py-16">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Social Links */}
          <div className="flex justify-center space-x-4 mb-12">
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
                className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg hover:bg-slate-700"
                aria-label={link.name}
              >
                <link.icon className="w-5 h-5 text-white" />
              </motion.a>
            ))}
          </div>

          {/* Navigation Links */}
          <div className="flex justify-center space-x-8 mb-6">
            {['Info', 'Support', 'Marketing'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white hover:text-gray-300 transition-colors text-sm font-medium"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex justify-center space-x-8 mb-8">
            <a
              href="#"
              className="text-gray-300 hover:text-white transition-colors text-sm"
            >
              Terms of Use
            </a>
            <a
              href="#"
              className="text-gray-300 hover:text-white transition-colors text-sm"
            >
              Privacy Policy
            </a>
          </div>

          {/* Copyright */}
          <p className="text-gray-400 text-sm">
            © 2024 Abakar Mahamat Mallah
          </p>
        </motion.div>
      </div>
    </footer>
  );
}