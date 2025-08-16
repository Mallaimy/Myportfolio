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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4" data-testid="about-title">
            About Me
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto" data-testid="about-subtitle">
            A dedicated IT professional with expertise in cloud architecture, data development, and infrastructure management.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl professional-shadow border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6" data-testid="about-summary-title">
              Professional Summary
            </h3>
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed" data-testid="about-bio">
                As an IT Engineer, I am highly motivated to constantly develop and update my technological skills and evolve.
                I hold a degree in data development, which strengthens my ability to propose new ideas and adapt to different
                situations in order to effectively solve any problems I may encounter.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed" data-testid="about-experience">
                My experience spans IT infrastructure management, data analysis, and cloud solutions architecture.
                I have successfully supported organizations like MSF Holland Chad with network administration,
                system maintenance, and data-driven decision making.
              </p>
            </div>

            {/* Contact Info */}
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Contact Information</h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center text-gray-600 dark:text-gray-300" data-testid={`contact-info-${index}`}>
                    <item.icon className="text-primary mr-3 w-4 h-4" />
                    <span className="text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6" data-testid="skills-title">
              Technical Skills
            </h3>

            {skillCategories.map((category, index) => (
              <div key={index} className="bg-white dark:bg-slate-800 p-6 rounded-xl professional-shadow border border-gray-200 dark:border-gray-700" data-testid={`skill-category-${index}`}>
                <div className="flex items-center mb-4">
                  {category.title === 'Cloud & Infrastructure' && <Code className="w-5 h-5 text-primary mr-2" />}
                  {category.title === 'Programming & Development' && <Database className="w-5 h-5 text-secondary mr-2" />}
                  {category.title === 'Data & Analytics' && <Sparkles className="w-5 h-5 text-accent mr-2" />}
                  <h4 className="font-semibold text-gray-900 dark:text-white" data-testid={`skill-category-title-${index}`}>
                    {category.title}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="skill-tag"
                      data-testid={`skill-${index}-${skillIndex}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div className="bg-gradient-to-br from-accent-light to-primary-light p-6 rounded-xl border border-accent/20" data-testid="certification-section">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Certification</h4>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-accent-light rounded-lg flex items-center justify-center mr-4">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
