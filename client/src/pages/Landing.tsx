import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LogIn, Github, Mail, Briefcase, Award, Code, Database } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-aws-blue/5 to-slate-100 dark:from-aws-blue/10 dark:to-slate-900" data-testid="landing-page">
      <div className="flex items-center justify-center min-h-screen p-4">
        <Card className="w-full max-w-4xl">
          <CardContent className="p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-aws-blue/10 rounded-full mb-6">
                <Briefcase className="w-10 h-10 text-aws-blue" />
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4" data-testid="landing-title">
                Welcome to My Portfolio
              </h1>
              
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto" data-testid="landing-description">
                I'm Abakar Mahamat Mallah, a Junior Cloud Solution Architect with AWS certification, 
                specializing in data development and IT infrastructure solutions.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 bg-gray-50 dark:bg-slate-800 rounded-lg" data-testid="feature-cloud">
                  <Award className="w-8 h-8 text-aws-blue mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">AWS Certified</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Cloud Practitioner certification valid until 2028
                  </p>
                </div>
                
                <div className="text-center p-4 bg-gray-50 dark:bg-slate-800 rounded-lg" data-testid="feature-data">
                  <Database className="w-8 h-8 text-aws-blue mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Data Development</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Expert in data analysis and machine learning
                  </p>
                </div>
                
                <div className="text-center p-4 bg-gray-50 dark:bg-slate-800 rounded-lg" data-testid="feature-infrastructure">
                  <Code className="w-8 h-8 text-aws-blue mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">IT Infrastructure</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Network administration and system management
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <Button
                  onClick={() => window.location.href = "/api/login"}
                  className="w-full md:w-auto bg-aws-blue hover:bg-aws-dark text-white px-8 py-3"
                  data-testid="login-button"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Access Admin Panel
                </Button>
                
                <p className="text-sm text-gray-500 dark:text-gray-400" data-testid="login-note">
                  Portfolio content is publicly accessible. Admin login is for content management.
                </p>
              </div>
            </div>
            
            <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 mr-1" />
                    abakar0809@gmail.com
                  </div>
                  <div>
                    New Jersey, USA
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="text-gray-400 hover:text-aws-blue transition-colors"
                    data-testid="social-github"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="mailto:abakar0809@gmail.com"
                    className="text-gray-400 hover:text-aws-blue transition-colors"
                    data-testid="social-email"
                    aria-label="Email"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
