import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";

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

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "abakar0809@gmail.com",
      href: "mailto:abakar0809@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 551 260 2434",
      href: "tel:+15512602434"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Virginia Ave, NJ, USA",
      href: null
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-blue-700 py-12">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-2 gap-8 items-start mb-8">
            {/* Contact Information */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Get In Touch</h3>
              <div className="space-y-3">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center mr-3">
                      <info.icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      {info.href ? (
                        <a 
                          href={info.href}
                          className="text-gray-200 hover:text-white transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-200">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="md:text-right">
              <h3 className="text-lg font-semibold text-white mb-4">Follow Me</h3>
              <div className="flex md:justify-end space-x-4">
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
                    className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg hover:bg-slate-700"
                    aria-label={link.name}
                  >
                    <link.icon className="w-4 h-4 text-white" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-blue-600 pt-6 text-center">
            <p className="text-gray-300 text-sm">
              © 2024 Abakar Mahamat Mallah
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}