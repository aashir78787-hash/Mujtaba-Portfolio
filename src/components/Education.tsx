import { motion } from "motion/react";
import { BookOpen } from "lucide-react";

export function Education() {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="bg-gradient-to-r from-indigo-50/80 to-teal-50/80 border border-indigo-100/50 shadow-lg shadow-indigo-100/50 rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-200/40 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3" />
          
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-white border border-indigo-100 flex items-center justify-center flex-shrink-0 shadow-md">
              <BookOpen className="text-teal-600" size={32} />
            </div>
            
            <div>
              <h2 className="text-sm font-bold tracking-widest text-indigo-600 uppercase mb-2">Education</h2>
              <h3 className="text-2xl md:text-3xl font-bold font-display text-slate-900 mb-2">
                Bachelor of Business Administration (BBA) in Marketing
              </h3>
              <p className="text-lg text-slate-600 font-medium">
                COMSATS University Islamabad
              </p>
              <div className="inline-block mt-4 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 text-sm font-semibold">
                Sep 2020 – Jul 2024
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
