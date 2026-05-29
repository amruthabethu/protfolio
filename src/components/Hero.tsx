/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { PERSONAL_INFO, ABOUT_ME, STRENGTHS_LIST, INTERESTS_LIST } from "../data";
import { ArrowDown, MapPin, Sparkles, Send, GraduationCap } from "lucide-react";

export function Hero() {
  const scrollToId = (id: string, offset = 80) => {
    const element = document.getElementById(id);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center bg-slate-50 overflow-hidden"
    >
      {/* Dynamic graphic background lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.22] select-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80rem] h-[80rem] bg-indigo-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/4 right-0 w-[40rem] h-[40rem] bg-emerald-400/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 w-full relative z-10 flex flex-col items-center text-center">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200/60 shadow-xs mb-6 text-xs text-slate-700 font-medium"
          id="hero-status-badge"
        >
          <Sparkles size={13} className="text-amber-500 animate-pulse" />
          <span>Electronics & Tech Innovator</span>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-sans font-extrabold tracking-tight text-slate-900 leading-[1.08] mb-6"
          id="hero-main-title"
        >
          <span className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 bg-clip-text text-transparent">
            {PERSONAL_INFO.name}
          </span>
        </motion.h1>

        {/* Bio Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-lg text-slate-600 max-w-2xl font-normal leading-relaxed mb-8"
          id="hero-bio-p"
        >
          {PERSONAL_INFO.bio}
        </motion.p>

        {/* Quick Stats Grid with student and intern achievements */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl mb-10 text-left"
          id="hero-stats-grid"
        >
          <div className="bg-white/60 backdrop-blur-xs p-4 rounded-xl border border-slate-200/50 shadow-xs flex items-start gap-3">
            <div className="p-2 rounded-lg bg-indigo-50 text-indigo-650">
              <GraduationCap size={18} />
            </div>
            <div>
              <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">Education</span>
              <span className="text-sm font-semibold text-slate-800">Sri Vasavi Engineering College</span>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-xs p-4 rounded-xl border border-slate-200/50 shadow-xs flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
              <Sparkles size={18} />
            </div>
            <div>
              <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">Leadership</span>
              <span className="text-sm font-semibold text-slate-800">Google Student Ambassador</span>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-xs p-4 rounded-xl border border-slate-200/50 shadow-xs flex items-start gap-3 sm:col-span-2">
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
              <MapPin size={18} />
            </div>
            <div>
              <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">Experience</span>
              <span className="text-sm font-semibold text-slate-800">Intern at Future Intern</span>
            </div>
          </div>
        </motion.div>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto"
          id="hero-cta-group"
        >
          <button
            onClick={() => scrollToId("learning")}
            className="py-3 px-6 bg-slate-900 overflow-hidden hover:bg-slate-800 text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 group cursor-pointer focus:outline-none shadow-md shadow-slate-900/10 hover:shadow-lg hover:shadow-slate-900/15 transition-all duration-200"
            id="hero-explore-btn"
          >
            <span>Explore Projects</span>
            <ArrowDown
              size={16}
              className="transform group-hover:translate-y-0.5 transition-transform duration-200"
            />
          </button>

          <button
            onClick={() => scrollToId("contact")}
            className="py-3 px-6 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold rounded-xl border border-slate-200 shadow-sm flex items-center justify-center gap-2 cursor-pointer focus:outline-none hover:border-slate-300 transition-all duration-200"
            id="hero-contact-btn"
          >
            <Send size={15} className="text-slate-500" />
            <span>Get in Touch</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
