import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, BookOpen, ExternalLink, Calendar } from "lucide-react";

export default function Certifications() {
  const professionalCerts = [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2024",
      credentialUrl: "https://www.credly.com/earner/earned/share/60416987-8842-40d3-8d0c-ae94681f866e",
      description: "Foundational understanding of AWS Cloud concepts, services, and terminology",
      badge: "https://images.credly.com/size/110x110/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png"
    }
  ];

  const onlineCourses = [
    {
      name: "Huawei ICT Academy - Seeds for the Future",
      issuer: "Huawei",
      date: "2020",
      description: "Comprehensive ICT training program covering network technologies and digital transformation",
      category: "Network Technology"
    },
    {
      name: "EEIA - Artificial Intelligence Summer School",
      issuer: "École d'été sur l'Intelligence Artificielle",
      date: "2022",
      description: "Intensive AI training program in Benin focusing on machine learning and data science",
      category: "Artificial Intelligence"
    }
  ];

  return (
    <section id="certifications" className="section bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Certifications & <span className="text-blue-600">Training</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Professional certifications and specialized training programs that enhance my technical expertise
          </p>
        </motion.div>

        <div className="space-y-12">
          {/* Professional Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Professional Certifications</h3>
            </div>

            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
              {professionalCerts.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        {cert.badge && (
                          <div className="w-16 h-16 flex-shrink-0">
                            <img 
                              src={cert.badge} 
                              alt={`${cert.name} badge`}
                              className="w-full h-full object-contain"
                            />
                          </div>
                        )}
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-slate-900 mb-2">{cert.name}</h4>
                          <div className="flex items-center text-blue-600 mb-2">
                            <Calendar className="w-4 h-4 mr-2" />
                            <span className="text-sm font-medium">{cert.issuer} • {cert.date}</span>
                          </div>
                          <p className="text-slate-600 text-sm mb-4">{cert.description}</p>
                          {cert.credentialUrl && (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
                            >
                              View Credential
                              <ExternalLink className="w-3 h-3 ml-1" />
                            </a>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Online Courses */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mr-4">
                <BookOpen className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Online Courses & Training</h3>
            </div>

            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
              {onlineCourses.map((course, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="text-lg font-semibold text-slate-900 pr-4">{course.name}</h4>
                        <Badge variant="secondary" className="bg-orange-100 text-orange-800 shrink-0">
                          {course.category}
                        </Badge>
                      </div>
                      <div className="flex items-center text-orange-600 mb-3">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span className="text-sm font-medium">{course.issuer} • {course.date}</span>
                      </div>
                      <p className="text-slate-600 text-sm">{course.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}