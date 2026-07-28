import { motion } from "motion/react";

const skillCategories = [
  {
    name: "SEO & Digital",
    skills: ["SEO (Technical, On-Page, Off-Page)", "Keyword Research", "SEO Copywriting", "Content Strategy", "SEM", "Google Analytics", "Google Search Console"]
  },
  {
    name: "Marketing & Strategy",
    skills: ["Social Media Marketing", "Digital Marketing", "Marketing Strategy", "Brand & Event Management", "Business Development"]
  },
  {
    name: "Management & Tech",
    skills: ["Agile Project Management", "Jira", "GitHub", "Team Leadership"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-4">Core Competencies</h2>
          <p className="text-slate-600 font-medium max-w-2xl mx-auto">A comprehensive toolkit spanning across digital growth, strategy, and execution.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: i * 0.1 }}
              className="bg-white border border-slate-200 shadow-lg shadow-slate-200/50 rounded-3xl p-8 flex flex-col hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-bold font-display text-slate-900 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold border border-indigo-100">
                  {i + 1}
                </span>
                {category.name}
              </h3>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-700 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
