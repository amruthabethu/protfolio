/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { CURRENT_LEARNING } from "../data";
import { FolderGit2, Sparkles, Code2, ArrowUpRight, CheckCircle, BrainCircuit } from "lucide-react";

export function ProjectsAndLearning() {
  return (
    <section id="learning" className="py-24 bg-white border-y border-slate-200/40 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-mono mb-4">
            <FolderGit2 size={12} />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-slate-900 mb-4">
            Projects
          </h2>
          <p className="text-slate-550 max-w-2xl text-sm leading-relaxed">
            Highlighting engineered campus solutions and hands-on hardware integrations.
          </p>
        </div>

        {/* Learning Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto" id="projects-learning-grid">
          {CURRENT_LEARNING.map((proj, idx) => {
            const isCampus = idx === 0;

            return (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx}
                className="group p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-300 flex flex-col justify-between"
                id={`project-learning-card-${idx}`}
              >
                <div>
                  {/* Category Header Row */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200/60 font-mono text-[9px] font-bold text-slate-500 uppercase">
                      {proj.status === "active" ? (
                        <>
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                          <span>Active Development</span>
                        </>
                      ) : (
                        <>
                          <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                          <span>Exploratory R&D</span>
                        </>
                      )}
                    </span>

                    <div className="p-2 rounded-xl bg-slate-50 text-slate-400 group-hover:text-indigo-600 transition-colors">
                      {isCampus ? <Code2 size={18} /> : <BrainCircuit size={18} />}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-sans font-extrabold text-slate-900 text-xl tracking-tight leading-snug mb-3 group-hover:text-indigo-600 transition-colors">
                    {proj.title}
                  </h3>

                  <p className="text-slate-550 text-xs sm:text-sm font-normal leading-relaxed mb-6">
                    {proj.description}
                  </p>
                </div>

                {/* Tech Badges & Status footer */}
                <div className="pt-5 border-t border-slate-100 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech?.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200/60 rounded-lg text-[10px] sm:text-[11px] font-mono text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle size={13} className="text-emerald-500" />
                      <span className="text-[10px] tracking-wide text-slate-600">
                        {isCampus ? "Structuring Student Hub" : "Calibrating Servo & Controls"}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform text-[11px] font-bold text-indigo-600">
                      Learn more <ArrowUpRight size={12} />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Custom painting and content creation showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-12 max-w-5xl mx-auto bg-slate-900 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl"
          id="interests-exhibit-card"
        >
          {/* Subtle grid mesh background */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.06] select-none" aria-hidden="true">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:2rem_2rem]"></div>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="text-left max-w-xl">
              <span className="inline-flex items-center gap-1 font-mono text-[9px] px-2.5 py-0.5 rounded-full border border-slate-700 bg-slate-800 text-amber-400 font-extrabold uppercase tracking-widest mb-3">
                <Sparkles size={11} /> Creative Strengths
              </span>
              <h4 className="font-sans font-extrabold text-lg sm:text-xl text-white tracking-tight mb-2">
                Content Creation & Canvas Painting
              </h4>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Outside of electronic systems and programming, I produce engaging study guides, digital presentations, and explore traditional canvas painting, blending aesthetic precision with technical drive.
              </p>
            </div>

            <div className="flex-shrink-0 bg-slate-800 p-2 text-xs font-mono tracking-wider font-bold rounded-xl border border-slate-700 text-indigo-300">
              Creative Outlets
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
