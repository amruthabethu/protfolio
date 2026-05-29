/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SKILLS_LIST } from "../data";
import { SkillItem } from "../types";
import { Cpu, Terminal, Sparkles, Code2, Palette, FileText, Table, Laptop, Layers } from "lucide-react";

export function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const categories = [
    { id: "programming", title: "Programming Foundations", bg: "bg-indigo-50/40", border: "border-indigo-150" },
    { id: "tools", title: "Creative & Productivity Tools", bg: "bg-emerald-50/40", border: "border-emerald-150" }
  ];

  const getSkillNarrative = (name: string): string => {
    const narratives: { [key: string]: string } = {
      "C Language": "Used primarily for basic computational algorithms, solidifying my foundational memory model and data structures knowledge at college.",
      "Python": "My primary engine for writing clean scripts, exploring AI platform interfaces, constructing logic layers, and experimenting with text algorithms.",
      "VS Code": "My favorite custom editor configured with essential themes, bracket colorizers, terminal windows, and continuous code linting shortcuts.",
      "Canva": "An essential platform for creating UI layout prototypes, school banners, graphics design work, and professional student templates.",
      "MS Word": "Used for drafting structured term reports, laboratory records, documentation guides, and polished scholarly archives.",
      "Excel": "Utilized for managing classroom grade databases, formulas modeling, tracking project milestones, and processing statistical sheets."
    };
    return narratives[name] || "Proficient usage and execution across student projects and educational workshops.";
  };

  const getSkillIcon = (iconName: string) => {
    switch (iconName) {
      case "Code2": return <Code2 size={16} />;
      case "Terminal": return <Terminal size={16} />;
      case "Cpu": return <Cpu size={16} />;
      case "Palette": return <Palette size={16} />;
      case "FileText": return <FileText size={16} />;
      case "Table": return <Table size={16} />;
      default: return <Laptop size={16} />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-white border-b border-slate-200/40">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-mono mb-4">
            <Layers size={12} />
            <span>PERSONAL SKILLS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-slate-900 mb-4">
            Personal Skills & Toolsets
          </h2>
          <p className="text-slate-550 max-w-2xl text-sm leading-relaxed">
            Click on any skill tile below to inspect exactly how I apply it in my learning journey and project sprints.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Main Matrix Box (8 columns) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6" id="skills-matrix-col">
            {categories.map((cat) => {
              const catSkills = SKILLS_LIST.filter((s) => s.category === cat.id);

              return (
                <div
                  key={cat.id}
                  className={`p-6 rounded-2xl border border-slate-200 ${cat.bg} flex flex-col justify-between`}
                  id={`skill-category-card-${cat.id}`}
                >
                  <div>
                    <h3 className="font-sans font-extrabold text-slate-900 text-sm tracking-tight mb-5 flex items-center gap-1.5 uppercase">
                      <div className="w-1.5 h-3 bg-slate-900 rounded-full" />
                      {cat.title}
                    </h3>

                    <div className="space-y-3">
                      {catSkills.map((skill) => (
                        <button
                          key={skill.name}
                          onClick={() => setSelectedSkill(skill)}
                          className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer focus:outline-none flex flex-col gap-2 bg-white ${
                            selectedSkill?.name === skill.name
                              ? "border-slate-800 shadow-sm scale-[1.01]"
                              : "border-slate-150 hover:border-slate-350 sm:hover:shadow-xs"
                          }`}
                          id={`skill-tile-${skill.name.replace(/\s+/g, '-').toLowerCase()}`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <div className="flex items-center gap-2.5">
                              <div className="p-1.5 bg-slate-50 border border-slate-100 rounded-lg text-slate-700">
                                {getSkillIcon(skill.icon)}
                              </div>
                              <span className="text-xs font-bold text-slate-800">{skill.name}</span>
                            </div>
                            <span className="font-mono text-[9px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                              Explorer
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Inspector Board (4 columns) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28" id="skills-inspector-col">
            <div className="bg-slate-900 text-white rounded-3xl border border-slate-850 p-6 relative overflow-hidden shadow-xl min-h-[260px] flex flex-col justify-between">
              
              <div className="absolute inset-0 pointer-events-none opacity-[0.06] select-none" aria-hidden="true">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:2rem_2rem]"></div>
              </div>

              <AnimatePresence mode="wait">
                {selectedSkill ? (
                  <motion.div
                    key={selectedSkill.name}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col h-full justify-between"
                    id="inspector-content-active"
                  >
                    <div>
                      {/* Badge Header Row */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="p-2.5 bg-slate-800 rounded-xl text-indigo-400">
                          {getSkillIcon(selectedSkill.icon)}
                        </div>
                        <span className="font-mono text-[9px] px-3 py-1 rounded-full border border-slate-800 text-slate-400 uppercase tracking-widest bg-slate-800/20 font-extrabold">
                          {selectedSkill.category}
                        </span>
                      </div>

                      <h4 className="font-sans font-extrabold text-lg text-white tracking-tight mb-3">
                        {selectedSkill.name}
                      </h4>

                      <p className="text-slate-400 text-xs leading-relaxed font-normal mb-6">
                        {getSkillNarrative(selectedSkill.name)}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-800/60 mt-auto">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                        <Terminal size={12} className="text-indigo-500 animate-pulse" />
                        <span>Interactive Skill Inspector</span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-12 flex-1"
                    id="inspector-content-empty"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-500 mb-4 animate-bounce-slow">
                      <Terminal size={22} className="text-indigo-400" />
                    </div>
                    <h4 className="font-sans font-bold text-sm text-white tracking-tight mb-1">
                      Inspect Skill Detail
                    </h4>
                    <p className="text-slate-500 text-xs max-w-[200px] leading-relaxed">
                      Select any competency tile on the left grid matrix to view its roadmap details.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* Decorative dynamic statement line */}
        <div className="w-full bg-slate-50 rounded-2xl border border-slate-200/50 p-5 mt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600">
              <Sparkles size={16} />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-900 block leading-none mb-1">
                Ongoing Technical Goals
              </span>
              <span className="text-slate-550 font-normal text-[11px] block leading-none">
                Deepening web communication structures, API interaction handlers, and building accessible UI patterns.
              </span>
            </div>
          </div>
          <span className="font-mono text-[9px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md tracking-wider">
            UPDATED: MAY 2026
          </span>
        </div>

      </div>
    </section>
  );
}
