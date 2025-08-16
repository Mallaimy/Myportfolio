import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Briefcase, User, Code, Database, Sparkles } from "lucide-react";

export default function AboutSection() {
  const contactInfo = [
    { icon: MapPin, label: "Virginia Ave, NJ, USA" },
    { icon: Phone, label: "+1 551 260 2434" },
    { icon: Mail, label: "abakar0809@gmail.com" },
    { icon: Briefcase, label: "Open to opportunities" },
  ];

  const skillCategories = [
    {
      title: "Cloud & Infrastructure",
      skills: ["AWS Cloud", "FortiGate", "Cisco", "Network Administration"],
    },
    {
      title: "Programming & Development",
      skills: ["Python", "SQL", "MySQL", "Git & GitHub"],
    },
    {
      title: "Data & Analytics",
      skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Excel"],
    },
  ];

  return (
    <section id="about" className="md:ml-72 py-20 px-6 md:px-12" data-testid="about-section">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-secondary to-transparent flex-1"></div>
            <div className="px-6">
              <User className="w-8 h-8 text-secondary" />
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-secondary to-transparent flex-1"></div>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white text-glow mb-6" data-testid="about-title">
            About <span className="text-secondary">Me</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="about-subtitle">
            A dedicated IT professional with expertise in cloud architecture, data development, and infrastructure management.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6" data-testid="about-summary-title">
              Professional Summary
            </h3>
            <div className="prose prose-lg dark:prose-invert">
              <p className="text-gray-600 dark:text-gray-300 mb-6" data-testid="about-bio">
                As an IT Engineer, I am highly motivated to constantly develop and update my technological skills and evolve.
                I hold a degree in data development, which strengthens my ability to propose new ideas and adapt to different
                situations in order to effectively solve any problems I may encounter.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-6" data-testid="about-experience">
                My experience spans IT infrastructure management, data analysis, and cloud solutions architecture.
                I have successfully supported organizations like MSF Holland Chad with network administration,
                system maintenance, and data-driven decision making.
              </p>
            </div>

            {/* Contact Info */}
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-center text-gray-600 dark:text-gray-300" data-testid={`contact-info-${index}`}>
                  <item.icon className="text-primary mr-3 w-5 h-5" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6" data-testid="skills-title">
              Technical Skills
            </h3>

            <div className="space-y-6">
              {skillCategories.map((category, index) => (
                <div key={index} data-testid={`skill-category-${index}`}>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3" data-testid={`skill-category-title-${index}`}>
                    {category.title}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="skill-tag"
                        data-testid={`skill-${index}-${skillIndex}`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}

              <div data-testid="certification-section">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Certifications</h4>
                <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                  <CardContent className="p-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-accent-light rounded-xl flex items-center justify-center mr-4 glassmorphism">
                        <Sparkles className="text-accent w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-white" data-testid="certification-title">
                          AWS Certified Cloud Practitioner
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-300" data-testid="certification-validity">
                          Valid until August 2028
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
