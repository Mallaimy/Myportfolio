import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Mail, CheckCircle, Sparkles, Zap, Cloud } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { CvFile } from "@shared/schema";

export default function HeroSection() {
  const { data: cvFile } = useQuery<CvFile>({
    queryKey: ["/api/cv"],
    retry: false,
  });

  const handleDownloadCV = () => {
    if (cvFile && 'fileUrl' in cvFile && cvFile.fileUrl) {
      window.open(cvFile.fileUrl, "_blank");
    }
  };

  const handleScrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="md:ml-72 min-h-screen flex items-center relative overflow-hidden" data-testid="hero-section">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          >
            <div className="w-2 h-2 bg-primary-light rounded-full"></div>
          </div>
        ))}
      </div>

      <div className="relative w-full px-6 md:px-12 py-20">
        {/* Status Badge */}
        <div className="mb-8">
          <Badge className="glassmorphism border-success text-success px-6 py-3 text-lg font-medium neon-glow" data-testid="status-badge">
            <Sparkles className="w-5 h-5 mr-3" />
            Available for new opportunities
          </Badge>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column - Name and Title */}
          <div className="lg:col-span-7">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none" data-testid="hero-title">
                <div className="text-white text-glow">Abakar</div>
                <div className="text-primary text-glow">Mahamat</div>
                <div className="text-secondary text-glow">Mallah</div>
              </h1>
              
              <div className="flex items-center space-x-4">
                <div className="h-px bg-gradient-to-r from-primary to-secondary flex-1"></div>
                <div className="glassmorphism px-6 py-3 rounded-full">
                  <h2 className="text-xl font-semibold text-white" data-testid="hero-subtitle">
                    Cloud Solution Architect
                  </h2>
                </div>
                <div className="h-px bg-gradient-to-r from-secondary to-accent flex-1"></div>
              </div>
            </div>
          </div>

          {/* Right Column - Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Description Card */}
            <div className="glassmorphism p-6 rounded-2xl">
              <p className="text-gray-300 text-lg leading-relaxed" data-testid="hero-description">
                AWS Certified Cloud Practitioner specializing in data development and IT infrastructure solutions.
                Passionate about leveraging cloud technologies to solve complex business challenges.
              </p>
            </div>

            {/* AWS Certification Card */}
            <div className="glassmorphism p-6 rounded-2xl border border-accent/30" data-testid="aws-certification">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-accent-light rounded-xl">
                  <Cloud className="w-8 h-8 text-accent" />
                </div>
                <div>
                  <div className="font-bold text-accent text-lg">AWS Certified</div>
                  <div className="text-gray-300">Cloud Practitioner</div>
                  <div className="text-gray-400 text-sm">Valid until Aug 2028</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Skills & CTA */}
        <div className="mt-16 grid md:grid-cols-2 gap-8 items-end">
          {/* Skills Preview */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">Core Technologies</h3>
            <div className="flex flex-wrap gap-3">
              {['AWS', 'Python', 'Docker', 'Kubernetes', 'Terraform', 'React'].map((skill, i) => (
                <div key={skill} className="glassmorphism px-4 py-2 rounded-full text-sm font-medium text-gray-300 hover:text-primary hover:neon-glow transition-all cursor-pointer">
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-start md:justify-end">
            <Button
              onClick={handleDownloadCV}
              className="bg-primary hover:bg-primary-dark text-black font-bold px-8 py-4 text-lg neon-glow"
              data-testid="button-download-cv"
            >
              <Download className="w-5 h-5 mr-3" />
              Download CV
            </Button>
            <Button
              variant="outline"
              onClick={handleScrollToContact}
              className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-black font-bold px-8 py-4 text-lg glassmorphism"
              data-testid="button-contact"
            >
              <Mail className="w-5 h-5 mr-3" />
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
