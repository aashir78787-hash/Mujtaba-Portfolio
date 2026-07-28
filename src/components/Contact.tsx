import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Mail, MessageCircle, Linkedin, Check, Send } from "lucide-react";

export function Contact() {
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000); // Reset after 5s
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-4">Let's Connect</h2>
          <p className="text-slate-600 font-medium max-w-2xl mx-auto">
            Whether you have a question, a project proposal, or just want to say hi, my inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {/* WhatsApp Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="group relative bg-white border border-slate-200 shadow-sm hover:shadow-md rounded-3xl p-6 transition-all flex flex-col sm:flex-row lg:flex-row items-center gap-6 cursor-pointer"
              onClick={() => handleCopy("+92316 9206008", "whatsapp")}
            >
              <div className="w-14 h-14 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <MessageCircle size={28} />
              </div>
              <div className="text-center sm:text-left lg:text-left">
                <h3 className="text-lg font-bold text-slate-900 mb-1">WhatsApp</h3>
                <p className="text-sm text-slate-500 mb-2">+92316 9206008</p>
                <a 
                  href="https://wa.me/923169206008" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-teal-600 text-sm font-semibold hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  Message directly
                </a>
              </div>
            </motion.div>

            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
              className="group relative bg-white border border-slate-200 shadow-sm hover:shadow-md rounded-3xl p-6 transition-all flex flex-col sm:flex-row lg:flex-row items-center gap-6 cursor-pointer"
              onClick={() => handleCopy("syedmuhammadmujtaba7860@gmail.com", "email")}
            >
              <div className="w-14 h-14 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Mail size={28} />
              </div>
              <div className="text-center sm:text-left lg:text-left w-full overflow-hidden">
                <h3 className="text-lg font-bold text-slate-900 mb-1">Email</h3>
                <p className="text-sm text-slate-500 mb-2 truncate">syedmuhammadmujtaba7860@gmail.com</p>
                <a 
                  href="mailto:syedmuhammadmujtaba7860@gmail.com" 
                  className="text-indigo-600 text-sm font-semibold hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  Send an email
                </a>
              </div>
            </motion.div>

            {/* LinkedIn Card */}
            <motion.a
              href="https://www.linkedin.com/in/muhammadmujtaba572/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
              className="group bg-white border border-slate-200 shadow-sm hover:shadow-md rounded-3xl p-6 transition-all flex flex-col sm:flex-row lg:flex-row items-center gap-6"
            >
              <div className="w-14 h-14 rounded-full bg-[#0077b5]/10 text-[#0077b5] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Linkedin size={28} />
              </div>
              <div className="text-center sm:text-left lg:text-left">
                <h3 className="text-lg font-bold text-slate-900 mb-1">LinkedIn</h3>
                <p className="text-sm text-slate-500 mb-2">Connect professionally</p>
                <span className="text-[#0077b5] text-sm font-semibold group-hover:underline">View Profile</span>
              </div>
            </motion.a>
          </div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.3 }}
            className="bg-white border border-slate-200 shadow-lg shadow-slate-200/50 rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold font-display text-slate-900 mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-700">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-700">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    required 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-sm font-semibold text-slate-700">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  required 
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  placeholder="How can I help you?"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-sm font-semibold text-slate-700">Message</label>
                <textarea 
                  id="message" 
                  required 
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none"
                  placeholder="Your message here..."
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className="w-full py-4 rounded-xl bg-slate-900 text-white font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2 shadow-md hover:shadow-lg active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : isSubmitted ? (
                  <>
                    <Check size={18} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Copied Toast Notification */}
        <AnimatePresence>
          {copiedType && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full bg-slate-900 text-white font-semibold flex items-center gap-2 shadow-2xl z-50"
            >
              <Check size={18} className="text-teal-400" />
              Copied {copiedType === "email" ? "Email" : "Number"} to clipboard!
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
