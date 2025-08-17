import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, ExternalLink } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import heroBackgroundPhoto from "@assets/photo de profil_1755373199944.png";
import cvFile from "@assets/Abakar mahamat Mallah-cv_1755373922228.pdf";

export default function Hero() {
  const { isAuthenticated } = useAuth();
  
  const handleDownloadCV = () => {
    // Create a download link for the CV file
    const link = document.createElement('a');
    link.href = cvFile;
    link.download = 'Abakar_Mahamat_Mallah_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Education", id: "education" },
    { name: "Projects", id: "projects" },
    { name: "Certifications", id: "certifications" },
    { name: "Volunteer", id: "volunteer" },
    { name: "Contact", id: "footer" },
  ];

  const handleAdminClick = () => {
    window.location.href = "/admin";
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroBackgroundPhoto}
          alt="Hero Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/75 via-blue-700/80 to-blue-800/75"></div>
      </div>
      {/* Navigation Bar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 pt-6 pb-4"
      >
        <div className="container px-4">
          <div className="flex justify-center">
            <div className="bg-white/15 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/30 shadow-2xl shadow-black/10 ring-1 ring-white/20 max-w-4xl w-full">
              <div className="flex flex-wrap justify-center gap-1 sm:gap-2">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    onClick={() => scrollToSection(item.id)}
                    className="text-white/90 hover:text-white text-xs font-medium transition-all duration-300 hover:scale-105 px-2 py-2 rounded-lg hover:bg-orange-500 hover:shadow-lg hover:shadow-orange-500/30 text-center"
                  >
                    {item.name}
                  </motion.button>
                ))}
                {isAuthenticated && (
                  <motion.button
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: navItems.length * 0.1, duration: 0.6 }}
                    onClick={handleAdminClick}
                    className="text-white/70 hover:text-white text-xs font-medium transition-all duration-300 hover:scale-105 px-2 py-2 rounded-lg hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/30 text-center border border-white/20"
                    data-testid="button-admin"
                  >
                    Admin
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden z-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container relative z-20 text-center flex-1 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* AWS Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <img 
                  src="https://images.credly.com/size/110x110/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png" 
                  alt="AWS Certified Cloud Practitioner" 
                  className="w-8 h-8"
                />
              </div>
              <div className="text-left">
                <div className="text-white font-medium text-sm">AWS</div>
                <div className="text-white/80 text-xs">Certified</div>
              </div>
            </div>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
          >
            Abakar Mahamat{" "}
            <span className="text-orange-400">Mallah</span>
          </motion.h1>

          {/* Title */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 font-medium mb-12 max-w-3xl mx-auto"
          >
            Junior Cloud Solution Architect | Cloud Engineer | AI Enthusiast
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              onClick={handleDownloadCV}
              className="bg-orange-500 text-white hover:bg-orange-600 px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg hover:scale-105 border-0 hover:shadow-orange-500/30"
              data-testid="download-cv"
            >
              <Download className="w-5 h-5 mr-2" />
              Download CV
            </Button>
            <Button
              onClick={() => window.open("https://www.credly.com/earner/earned/share/60416987-8842-40d3-8d0c-ae94681f866e", "_blank")}
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg hover:scale-105"
            >
              AWS Certified Cloud Practitioner
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}