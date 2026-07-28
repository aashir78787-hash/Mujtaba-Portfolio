import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Calendar } from "lucide-react";

const experiences = [
  {
    title: "SEO Executive",
    company: "WebComforts.com",
    date: "Oct 2025 - Present",
    points: [
      "Owned end-to-end SEO execution: keyword research, on-page optimization, content strategy.",
      "Managed multi-channel social media execution across Facebook, Instagram, X, Pinterest.",
      "Structured content calendars, monitored Google Analytics/GSC, supported paid marketing."
    ]
  },
  {
    title: "Marketing Officer",
    company: "GIGA MALL",
    date: "Oct 2024 - Sep 2025",
    points: [
      "Led end-to-end promotional campaigns and brand activations to boost footfall.",
      "Coordinated brand partners, event teams, sales operations, and commercial strategies."
    ]
  },
  {
    title: "HR Assistant",
    company: "RevelTek Inc",
    date: "Jan 2024 - Sep 2024",
    points: [
      "Managed recruitment pipelines, interviewing, remote onboarding, and payroll/HR operations."
    ]
  },
  {
    title: "Sales Associate",
    company: "Toyota Motor Corporation",
    date: "Aug 2023 - Sep 2023",
    points: [
      "Supported customer operations, vehicle sales documentation, and client relations."
    ]
  },
  {
    title: "Business Development Manager",
    company: "RevelTek Inc",
    date: "Apr 2023 - Aug 2023",
    points: [
      "Strategic outreach, client acquisition, contract negotiation, and revenue optimization."
    ]
  },
  {
    title: "Assistant Technical Project Manager",
    company: "RevelTek Inc",
    date: "Jan 2023 - Apr 2023",
    points: [
      "Led 15 engineers via Jira/GitHub using Agile methodologies and sprint planning."
    ]
  }
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-4">Professional Experience</h2>
          <p className="text-slate-600 font-medium">My journey across digital marketing, management, and tech.</p>
        </motion.div>

        <div className="relative" ref={containerRef}>
          {/* Animated Vertical Line */}
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 transform md:-translate-x-1/2">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-indigo-500 to-teal-400 origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-2px] md:left-1/2 md:-translate-x-1/2 top-1 w-8 h-8 rounded-full bg-white border-2 border-indigo-500 flex items-center justify-center z-10 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-teal-500" />
                </div>

                {/* Content Card */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0">
                  <div className={`bg-white border border-slate-200 shadow-md shadow-slate-200/50 rounded-2xl p-6 backdrop-blur-md hover:shadow-lg transition-all ${
                    i % 2 === 0 ? "md:ml-12" : "md:mr-12"
                  }`}>
                    <div className="flex items-center gap-2 text-indigo-600 text-sm font-semibold mb-2">
                      <Calendar size={14} />
                      {exp.date}
                    </div>
                    <h3 className="text-xl font-bold font-display text-slate-900">{exp.title}</h3>
                    <h4 className="text-lg text-teal-600 font-semibold mb-4">{exp.company}</h4>
                    <ul className="space-y-2">
                      {exp.points.map((point, j) => (
                        <li key={j} className="text-slate-600 text-sm leading-relaxed flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
