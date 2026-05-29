/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { GraduationCap, Calendar, Star, Building2 } from "lucide-react";
import { EDUCATION_LIST } from "../data";

export function Education() {
  return (
    <section id="education" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-150 rounded-full text-indigo-700 text-xs font-mono mb-4">
            <GraduationCap size={12} />
            <span>CURRENT STUDIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-slate-900 mb-4">
            Currently Pursuing
          </h2>
          <p className="text-slate-550 max-w-2xl text-sm leading-relaxed">
            Detailing my current university engineering program and technical concentration at Sri Vasavi Engineering College.
          </p>
        </div>

        {/* Timelines Cards */}
        <div className="max-w-4xl mx-auto relative divide-y divide-slate-100" id="education-timeline-container">
          {EDUCATION_LIST.map((edu, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={idx}
              className="py-10 grid grid-cols-1 md:grid-cols-4 gap-6 items-start hover:bg-slate-50/40 px-6 rounded-2xl transition-all duration-200"
              id={`edu-item-${idx}`}
            >
              {/* Left Column (Dates / Grade Badge) */}
              <div className="md:col-span-1 flex flex-col items-start gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50/75 border border-indigo-100 text-indigo-700 font-mono text-[10px] font-bold">
                  <Calendar size={11} />
                  <span>{edu.period}</span>
                </span>

                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-750 font-sans text-xs font-extrabold shadow-2xs">
                  <Star size={11} className="fill-emerald-500 text-emerald-600" />
                  <span>{edu.performance}</span>
                </span>
              </div>

              {/* Right Column (College, Degree, Details) */}
              <div className="md:col-span-3 flex flex-col gap-2 text-left">
                <div className="flex items-center gap-2">
                  <Building2 size={16} className="text-slate-400" />
                  <h3 className="font-sans font-extrabold text-slate-900 text-lg md:text-xl">
                    {edu.institution}
                  </h3>
                </div>

                <h4 className="font-sans font-semibold text-sm text-indigo-600 block">
                  {edu.degree}
                </h4>

                {edu.details && (
                  <p className="text-slate-500 font-normal leading-relaxed text-xs sm:text-sm mt-1">
                    {edu.details}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
