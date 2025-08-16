import { useState } from "react";
import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function Footer() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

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
    <footer id="footer" className="bg-blue-700 py-12">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Quick Contact Form */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4 text-center">Quick Message</h3>
            <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange("name", e.target.value)}
                  placeholder="Name"
                  required
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-300 text-sm h-9"
                />
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange("email", e.target.value)}
                  placeholder="Email"
                  required
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-300 text-sm h-9"
                />
              </div>
              <Textarea
                value={formData.message}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleInputChange("message", e.target.value)}
                placeholder="Your message..."
                rows={2}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-300 text-sm resize-none"
              />
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white text-blue-700 hover:bg-gray-100 text-sm h-8 font-medium"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-3 h-3 border-2 border-blue-700 border-t-transparent rounded-full animate-spin mr-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-3 h-3 mr-2" />
                    Send
                  </>
                )}
              </Button>
            </form>
          </div>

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