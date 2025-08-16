import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { User } from "lucide-react";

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
          <h2 className="heading text-slate-900 mb-4">About Me</h2>
          <p className="subheading max-w-2xl mx-auto">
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
              <div className="w-80 h-80 bg-gradient-to-br from-slate-200 to-slate-300 rounded-2xl flex items-center justify-center shadow-xl">
                <User className="w-32 h-32 text-slate-500" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-500 rounded-xl opacity-20"></div>
              <div className="absolute -top-6 -left-6 w-16 h-16 bg-purple-500 rounded-lg opacity-20"></div>
            </div>
          </motion.div>

          {/* Bio Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="card-subtle p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">My Story</h3>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  As an IT Engineer, I am highly motivated to constantly develop and update my technological skills. 
                  With a degree in data development and strong network & telecommunication skills, I adapt to 
                  challenges and solve problems effectively.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  My passion lies in leveraging cloud technologies and data-driven solutions to create meaningful 
                  impact in organizations and communities.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}