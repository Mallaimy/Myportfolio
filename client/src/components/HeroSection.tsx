import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Mail, CheckCircle } from "lucide-react";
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
    <section id="home" className="pt-16 min-h-screen flex items-center" data-testid="hero-section">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-aws-blue/5 to-slate-100 dark:from-aws-blue/10 dark:to-slate-900"></div>
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-8 gap-4 h-full p-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className={`bg-aws-blue rounded-lg transform ${
                i % 3 === 0 ? "rotate-12" : i % 3 === 1 ? "-rotate-6" : "rotate-45"
              }`}
            ></div>
          ))}
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <Badge variant="secondary" className="mb-6 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300" data-testid="status-badge">
              <CheckCircle className="w-4 h-4 mr-2" />
              Available for new opportunities
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6" data-testid="hero-title">
              <span className="text-gray-900 dark:text-white">Abakar Mahamat</span>
              <br />
              <span className="text-aws-blue">Mallah</span>
            </h1>

            <h2 className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-medium mb-4" data-testid="hero-subtitle">
              Junior Cloud Solution Architect
            </h2>

            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-lg" data-testid="hero-description">
              AWS Certified Cloud Practitioner specializing in data development and IT infrastructure solutions.
              Passionate about leveraging cloud technologies to solve complex business challenges.
            </p>

            {/* AWS Certification Badge */}
            <div className="flex flex-wrap items-center gap-4 mb-8 justify-center lg:justify-start">
              <div className="flex items-center bg-aws-orange/10 border border-aws-orange/20 rounded-lg px-4 py-3" data-testid="aws-certification">
                <img
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60"
                  alt="AWS Certification Badge"
                  className="w-12 h-12 rounded-lg mr-3"
                />
                <div>
                  <div className="font-semibold text-aws-orange">AWS Certified</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Cloud Practitioner</div>
                  <div className="text-xs text-gray-500">Valid until Aug 2028</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Button
                onClick={handleDownloadCV}
                className="bg-aws-blue hover:bg-aws-dark"
                data-testid="button-download-cv"
              >
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>
              <Button
                variant="outline"
                onClick={handleScrollToContact}
                className="border-aws-blue text-aws-blue hover:bg-aws-blue hover:text-white"
                data-testid="button-contact"
              >
                <Mail className="w-4 h-4 mr-2" />
                Get In Touch
              </Button>
            </div>
          </div>

          {/* Professional image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Professional cloud architect working"
                className="rounded-2xl shadow-2xl w-full h-auto"
                data-testid="hero-image"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-aws-blue/10 dark:bg-aws-blue/20 rounded-2xl w-full h-full -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
