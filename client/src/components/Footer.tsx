import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { CvFile } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Linkedin, Github, Twitter, Mail, Download } from "lucide-react";

export default function Footer() {
  const { data: cvFile } = useQuery<CvFile>({
    queryKey: ["/api/cv"],
    retry: false,
  });

  const handleDownloadCV = () => {
    if (cvFile && 'fileUrl' in cvFile && cvFile.fileUrl) {
      window.open(cvFile.fileUrl, "_blank");
    }
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Mail, href: "mailto:abakar0809@gmail.com", label: "Email" },
  ];

  const navLinks = [
    { href: "home", label: "Home" },
    { href: "about", label: "About" },
    { href: "projects", label: "Projects" },
    { href: "blog", label: "Blog" },
    { href: "contact", label: "Contact" },
  ];

  const services = [
    "Cloud Architecture",
    "Data Analysis",
    "IT Infrastructure",
    "System Administration",
    "Consulting",
  ];

  return (
    <footer className="bg-gray-900 dark:bg-slate-950 text-white py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xl font-bold mb-4" data-testid="footer-name">
              Abakar Mahamat Mallah
            </h3>
            <p className="text-gray-300 mb-6 max-w-md" data-testid="footer-description">
              Junior Cloud Solution Architect passionate about leveraging AWS technologies to build scalable,
              secure, and efficient cloud infrastructure solutions.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors"
                  data-testid={`footer-social-${index}`}
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-quick-links-title">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleScrollToSection(link.href)}
                    className="text-gray-300 hover:text-white transition-colors text-left"
                    data-testid={`footer-nav-${index}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-services-title">Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-gray-300" data-testid={`footer-service-${index}`}>
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm" data-testid="footer-copyright">
            © 2024 Abakar Mahamat Mallah. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors" data-testid="footer-privacy">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors" data-testid="footer-terms">
              Terms of Service
            </a>
            <button
              onClick={handleDownloadCV}
              className="text-gray-300 hover:text-white text-sm transition-colors flex items-center"
              data-testid="footer-download-cv"
            >
              <Download className="w-4 h-4 mr-1" />
              Download CV
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
