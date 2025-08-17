import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, BookOpen, ExternalLink, Calendar, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Certification } from "@shared/schema";
import awsCcpBadge from "@/assets/aws-ccp-badge.png";
import alxCertificate from "@assets/89-professional-foundations-certificate-abakar-mahamat-mallah_1755452865781.png";

export default function Certifications() {
  const { data: allCertifications = [], isLoading } = useQuery<Certification[]>({
    queryKey: ['/api/certifications'],
  });

  // Group certifications by category dynamically
  const groupedCertifications = allCertifications.reduce((groups: Record<string, Certification[]>, cert) => {
    const category = cert.category || 'Other';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(cert);
    return groups;
  }, {});

  const categories = Object.keys(groupedCertifications);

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
            {categories.length === 0 ? (
              <div className="text-center py-20">
                <Award className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600 text-lg" data-testid="no-certifications">
                  No certifications available yet
                </p>
              </div>
            ) : (
              categories.map((category, categoryIndex) => {
                const certifications = groupedCertifications[category];
                const isCloudCategory = category.toLowerCase().includes('cloud');
                const isProfessionalCategory = category.toLowerCase().includes('professional') || category.toLowerCase().includes('certification');
                
                return (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center mb-8">
                      <div className={`w-12 h-12 ${isCloudCategory ? 'bg-blue-100' : isProfessionalCategory ? 'bg-green-100' : 'bg-orange-100'} rounded-xl flex items-center justify-center mr-4`}>
                        {isCloudCategory ? (
                          <Award className="w-6 h-6 text-blue-600" />
                        ) : isProfessionalCategory ? (
                          <Award className="w-6 h-6 text-green-600" />
                        ) : (
                          <BookOpen className="w-6 h-6 text-orange-600" />
                        )}
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900">{category} Certifications</h3>
                    </div>

                    <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6" data-testid={`certifications-${category.toLowerCase()}`}>
                      {certifications.map((cert, index) => (
                        <motion.div
                          key={cert.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full" data-testid={`cert-${cert.id}`}>
                            <CardContent className="p-6">
                              <div className="flex items-start gap-4">
                                {(cert.badgeUrl || cert.name.toLowerCase().includes('aws') || cert.name.toLowerCase().includes('alx') || cert.name.toLowerCase().includes('professional foundations')) && (
                                  <div className="w-16 h-16 flex-shrink-0">
                                    <img 
                                      src={cert.name.toLowerCase().includes('aws') 
                                        ? awsCcpBadge 
                                        : cert.name.toLowerCase().includes('alx') || cert.name.toLowerCase().includes('professional foundations')
                                          ? alxCertificate
                                          : (cert.badgeUrl || '')} 
                                      alt={`${cert.name} badge`}
                                      className="w-full h-full object-contain"
                                      data-testid={`img-badge-${cert.id}`}
                                    />
                                  </div>
                                )}
                                <div className="flex-1">
                                  <div className="flex items-start justify-between mb-2">
                                    <h4 className="text-lg font-semibold text-slate-900 pr-4" data-testid={`text-cert-name-${cert.id}`}>{cert.name}</h4>
                                    {cert.featured && (
                                      <Badge className="bg-orange-100 text-orange-800 shrink-0">Featured</Badge>
                                    )}
                                  </div>
                                  <div className={`flex items-center ${isCloudCategory ? 'text-blue-600' : isProfessionalCategory ? 'text-green-600' : 'text-orange-600'} mb-2`}>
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
                                      className={`inline-flex items-center ${isCloudCategory ? 'text-blue-600 hover:text-blue-700' : isProfessionalCategory ? 'text-green-600 hover:text-green-700' : 'text-orange-600 hover:text-orange-700'} text-sm font-medium transition-colors`}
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
                      ))}
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        )}
      </div>
    </section>
  );
}