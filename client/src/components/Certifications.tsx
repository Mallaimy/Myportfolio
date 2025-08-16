import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, BookOpen, ExternalLink, Calendar, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Certification } from "@shared/schema";

export default function Certifications() {
  const { data: professionalCerts = [], isLoading: professionalLoading } = useQuery<Certification[]>({
    queryKey: ['/api/certifications?category=professional'],
  });

  const { data: onlineCourses = [], isLoading: coursesLoading } = useQuery<Certification[]>({
    queryKey: ['/api/certifications?category=online_course'],
  });

  const isLoading = professionalLoading || coursesLoading;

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

        {isLoading ? (
          <div className="flex justify-center items-center py-20" data-testid="loading-certifications">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            <span className="ml-3 text-lg text-slate-600">Loading certifications...</span>
          </div>
        ) : (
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

            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6" data-testid="professional-certifications">
              {professionalCerts.length === 0 ? (
                <p className="text-slate-600 text-center col-span-full" data-testid="no-professional-certs">
                  No professional certifications available
                </p>
              ) : (
                professionalCerts.map((cert, index) => (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full" data-testid={`cert-professional-${cert.id}`}>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          {cert.badgeUrl && (
                            <div className="w-16 h-16 flex-shrink-0">
                              <img 
                                src={cert.badgeUrl} 
                                alt={`${cert.name} badge`}
                                className="w-full h-full object-contain"
                                data-testid={`img-badge-${cert.id}`}
                              />
                            </div>
                          )}
                          <div className="flex-1">
                            <h4 className="text-lg font-semibold text-slate-900 mb-2" data-testid={`text-cert-name-${cert.id}`}>{cert.name}</h4>
                            <div className="flex items-center text-blue-600 mb-2">
                              <Calendar className="w-4 h-4 mr-2" />
                              <span className="text-sm font-medium" data-testid={`text-cert-issuer-${cert.id}`}>{cert.issuer} • {cert.issueDate}</span>
                            </div>
                            {cert.description && (
                              <p className="text-slate-600 text-sm mb-4" data-testid={`text-cert-description-${cert.id}`}>{cert.description}</p>
                            )}
                            {cert.credentialUrl && (
                              <a
                                href={cert.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
                                data-testid={`link-credential-${cert.id}`}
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
                ))
              )}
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

            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6" data-testid="online-courses">
              {onlineCourses.length === 0 ? (
                <p className="text-slate-600 text-center col-span-full" data-testid="no-online-courses">
                  No online courses available
                </p>
              ) : (
                onlineCourses.map((course, index) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full" data-testid={`cert-course-${course.id}`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="text-lg font-semibold text-slate-900 pr-4" data-testid={`text-course-name-${course.id}`}>{course.name}</h4>
                          <Badge variant="secondary" className="bg-orange-100 text-orange-800 shrink-0" data-testid={`badge-category-${course.id}`}>
                            {course.category}
                          </Badge>
                        </div>
                        <div className="flex items-center text-orange-600 mb-3">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span className="text-sm font-medium" data-testid={`text-course-issuer-${course.id}`}>{course.issuer} • {course.issueDate}</span>
                        </div>
                        {course.description && (
                          <p className="text-slate-600 text-sm" data-testid={`text-course-description-${course.id}`}>{course.description}</p>
                        )}
                        {course.credentialUrl && (
                          <a
                            href={course.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-orange-600 hover:text-orange-700 text-sm font-medium transition-colors mt-3"
                            data-testid={`link-course-credential-${course.id}`}
                          >
                            View Credential
                            <ExternalLink className="w-3 h-3 ml-1" />
                          </a>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}