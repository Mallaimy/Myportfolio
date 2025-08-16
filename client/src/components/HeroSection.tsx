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
    <section id="home" className="md:ml-72 min-h-screen flex items-center relative" data-testid="hero-section">

      <div className="w-full px-6 md:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Status Badge */}
          <div className="mb-8">
            <Badge className="bg-success/10 text-success border-success/20 px-4 py-2 text-sm font-medium" data-testid="status-badge">
              <CheckCircle className="w-4 h-4 mr-2" />
              Available for new opportunities
            </Badge>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="lg:col-span-8">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6" data-testid="hero-title">
                <span className="text-gray-900 dark:text-white">Abakar Mahamat</span>
                <br />
                <span className="text-primary">Mallah</span>
              </h1>
              
              <h2 className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-medium mb-6" data-testid="hero-subtitle">
                Junior Cloud Solution Architect
              </h2>

              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl" data-testid="hero-description">
                AWS Certified Cloud Practitioner specializing in data development and IT infrastructure solutions.
                Passionate about leveraging cloud technologies to solve complex business challenges.
              </p>

              {/* Skills Preview */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">Core Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {['AWS', 'Python', 'Docker', 'Kubernetes', 'Terraform', 'React'].map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={handleDownloadCV}
                  className="bg-primary hover:bg-primary-dark text-white px-6 py-3"
                  data-testid="button-download-cv"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download CV
                </Button>
                <Button
                  variant="outline"
                  onClick={handleScrollToContact}
                  className="border-primary text-primary hover:bg-primary hover:text-white px-6 py-3"
                  data-testid="button-contact"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Get In Touch
                </Button>
              </div>
            </div>

            {/* Right Column - AWS Certification */}
            <div className="lg:col-span-4">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl professional-shadow border border-gray-200 dark:border-gray-700" data-testid="aws-certification">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-accent-light rounded-lg">
                    <Cloud className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <div className="font-bold text-accent text-lg">AWS Certified</div>
                    <div className="text-gray-600 dark:text-gray-300">Cloud Practitioner</div>
                    <div className="text-gray-500 text-sm">Valid until Aug 2028</div>
                  </div>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Certified in cloud architecture, security, and best practices for scalable solutions.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
