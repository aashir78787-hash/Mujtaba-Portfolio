import { motion } from "motion/react";
import { MapPin, Briefcase, GraduationCap } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="bg-white/80 border border-slate-200 shadow-xl shadow-slate-200/50 rounded-3xl p-8 md:p-12 backdrop-blur-xl"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900">
                About Me
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                I am a Search Engine Optimization Executive specializing in driving organic traffic, 
                social media strategy, content marketing, and cross-functional digital growth. 
                With a background in marketing and business development, I bridge the gap between 
                technical SEO and overarching brand strategy.
              </p>
              
              <div className="flex flex-col gap-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-3 text-slate-700 font-medium">
                  <MapPin className="text-teal-500" size={20} />
                  <span>Islamabad, Pakistan</span>
                </div>
                <div className="flex items-center gap-3 text-slate-700 font-medium">
                  <Briefcase className="text-indigo-500" size={20} />
                  <span>SEO Executive @ WebComforts.com</span>
                </div>
                <div className="flex items-center gap-3 text-slate-700 font-medium">
                  <GraduationCap className="text-purple-500" size={20} />
                  <span>BBA in Marketing</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-2">
                <span className="text-4xl font-bold font-display text-slate-900">3+</span>
                <span className="text-sm font-medium text-slate-500">Years of Experience</span>
              </div>
              <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-2">
                <span className="text-4xl font-bold font-display text-slate-900">SEO</span>
                <span className="text-sm font-medium text-slate-500">Specialization</span>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-teal-50 border border-indigo-100 shadow-sm rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-2 col-span-2">
                <span className="text-xl font-bold font-display text-slate-900">Digital Growth Strategist</span>
                <span className="text-sm font-medium text-slate-600">Blending marketing, tech & analytics</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
