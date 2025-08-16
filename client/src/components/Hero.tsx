import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, ExternalLink } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { CvFile } from "@shared/schema";

export default function Hero() {
  const { data: cvFile } = useQuery<CvFile>({
    queryKey: ["/api/cv"],
    retry: false,
  });

  const handleDownloadCV = () => {
    if (cvFile && 'fileUrl' in cvFile && cvFile.fileUrl) {
      window.open(cvFile.fileUrl, "_blank");
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container relative z-10 text-center">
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
            Junior Cloud Solution Architect | IT Engineer | Data Developer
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
              className="bg-white text-blue-700 hover:bg-gray-50 px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg hover:scale-105 border-0"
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