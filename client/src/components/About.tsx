import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { User } from "lucide-react";
import profilePhoto from "@assets/IMG_1127_1755373222019.jpg";

export default function About() {
  return (
    <section id="about" className="section bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            About <span className="text-blue-600">Me</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Passionate IT professional with expertise in cloud architecture and data development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-80 h-80 rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
                <img 
                  src={profilePhoto}
                  alt="Abakar Mahamat Mallah - Professional Photo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Bio Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-8">
              <div>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  As an IT Support professional, I am highly motivated to continuously develop 
                  and advance my technological skills. With a background in AI development 
                  and strong networking & telecommunications expertise, I 
                  adapt to challenges and solve problems effectively.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  My passion lies in cloud solution architecture, where I combine 
                  my technical expertise with strategic thinking to design scalable, 
                  efficient systems. I thrive on transforming complex business 
                  requirements into elegant technical solutions.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                  <h4 className="text-lg font-semibold text-blue-900 mb-3">Focus Areas</h4>
                  <ul className="text-slate-600 space-y-2">
                    <li>• Cloud Architecture</li>
                    <li>• Data Analytics</li>
                    <li>• Network Infrastructure</li>
                  </ul>
                </div>
                
                <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
                  <h4 className="text-lg font-semibold text-orange-900 mb-3">Approach</h4>
                  <ul className="text-slate-600 space-y-2">
                    <li>• Problem-Solving</li>
                    <li>• Continuous Learning</li>
                    <li>• Strategic Thinking</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}