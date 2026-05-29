/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CERTIFICATIONS_LIST, ACTIVITIES_LIST } from "../data";
import { ShieldCheck, Award, CheckCircle, HeartHandshake } from "lucide-react";

export function Certifications() {
  return (
    <section id="achievements" className="py-24 bg-slate-50 relative border-b border-slate-200/40">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-150 rounded-full text-indigo-700 text-xs font-mono mb-4">
            <Award size={12} />
            <span>CREDENTIALS & VOLUNTEERING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-slate-900 mb-4">
            Workshop Certifications & Student Activities
          </h2>
          <p className="text-slate-550 max-w-2xl text-sm leading-relaxed">
            Actively participating in emergent technology seminars, collaborating on agile sprint activities, and supporting core student forums.
          </p>
        </div>

        {/* Mid Double Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-5xl mx-auto" id="achievements-double-grid">
          
          {/* Certifications Block */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/60 shadow-xs flex flex-col gap-6" id="certs-block">
            <h3 className="font-sans font-extrabold text-slate-900 text-sm tracking-tight flex items-center gap-2 uppercase pb-3 border-b border-slate-100">
              <ShieldCheck size={16} className="text-indigo-600 animate-pulse" />
              Credentials & Specialized Seminars
            </h3>

            <div className="space-y-4">
              {CERTIFICATIONS_LIST.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-150 bg-slate-50/50 flex items-start gap-4 transition-transform hover:scale-[1.01]"
                  id={`cert-card-${idx}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0 border border-indigo-100/50">
                    <ShieldCheck size={18} />
                  </div>
                  <div className="text-left">
                    <h4 className="font-sans font-bold text-slate-800 text-sm leading-snug">
                      {cert.name}
                    </h4>
                    <span className="font-mono text-[10px] text-slate-400 block mt-1 uppercase">
                      Issued by {cert.issuer}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activities Block */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/60 shadow-xs flex flex-col gap-6" id="activities-block">
            <h3 className="font-sans font-extrabold text-slate-900 text-sm tracking-tight flex items-center gap-2 uppercase pb-3 border-b border-slate-100">
              <HeartHandshake size={16} className="text-indigo-600 animate-pulse" />
              Activities & Student Volunteering
            </h3>

            <div className="space-y-4">
              {ACTIVITIES_LIST.map((act, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-150 bg-slate-50/50 flex items-start gap-4 transition-transform hover:scale-[1.01]"
                  id={`activity-card-${idx}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 border border-emerald-100/50">
                    <CheckCircle size={18} />
                  </div>
                  <div className="text-left">
                    <p className="font-sans font-medium text-slate-700 text-xs sm:text-sm leading-relaxed">
                      {act.text}
                    </p>
                    <span className="font-mono text-[10px] text-slate-400 block mt-1 uppercase">
                      Role / Participant
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
