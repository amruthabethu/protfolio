/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Education } from "./components/Education";
import { ProjectsAndLearning } from "./components/ProjectsAndLearning";
import { Certifications } from "./components/Certifications";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { Inbox } from "./components/Inbox";
import { ContactMessage } from "./types";
import { PERSONAL_INFO } from "./data";
import { ArrowUp, BookOpen, GraduationCap, Github, Linkedin, Mail } from "lucide-react";

export default function App() {
  const [inboxOpen, setInboxOpen] = useState(false);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync state with client storage on core boot
  useEffect(() => {
    const existing = localStorage.getItem("portfolio_messages");
    if (existing) {
      try {
        setMessages(JSON.parse(existing));
      } catch (err) {
        console.error("Failed to parse sandbox messages:", err);
      }
    }

    const handleScrollBtn = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScrollBtn);
    return () => window.removeEventListener("scroll", handleScrollBtn);
  }, []);

  const saveMessages = (list: ContactMessage[]) => {
    setMessages(list);
    localStorage.setItem("portfolio_messages", JSON.stringify(list));
  };

  const handleNewMessage = (msg: ContactMessage) => {
    const list = [msg, ...messages];
    saveMessages(list);
  };

  const handleMarkRead = (id: string) => {
    const updated = messages.map((m) =>
      m.id === id ? { ...m, read: true } : m
    );
    saveMessages(updated);
  };

  const handleMarkAllRead = () => {
    const updated = messages.map((m) => ({ ...m, read: true }));
    saveMessages(updated);
  };

  const handleDeleteMessage = (id: string) => {
    const updated = messages.filter((m) => m.id !== id);
    saveMessages(updated);
  };

  const handleClearInbox = () => {
    saveMessages([]);
  };

  const handleSeedSampleData = () => {
    const sampleRecruits: ContactMessage[] = [
      {
        id: `seed-1-${Date.now()}`,
        name: "Dr. Clara Rao (ECE Dept Head, Sri Vasavi Engineering College)",
        email: "clara.rao@srivasavi.edu.in",
        subject: "Invitation to showcase Campus Connect website",
        message: "Hi Amrutha, I reviewed the progress on your Campus Connect website project. This is a brilliant contribution aimed at improving student collaboration on campus. We would love to feature this during the upcoming ECE Technical Symposium next semester. Are you available for a brief coordination session with our student coordinators?",
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hrs ago
        read: false,
      },
      {
        id: `seed-2-${Date.now()}`,
        name: "Devid Brooks (Coordinator, Emergent Gen AI Society)",
        email: "brooks@genai-society.org",
        subject: "RAG & LLM Workshop follow-up milestones",
        message: "Hello Amrutha, thank you for attending our recent LLM and RAGs workshop. Your active volunteer spirit and problem-solving input during the feedback sprint were exemplary. We are initiating a student AI toolchain exploration group to build small-scale wrappers and would love for you to join as a core student explorer. Let us know if you are interested!",
        timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), // Yesterday
        read: false,
      },
    ];

    saveMessages([...sampleRecruits, ...messages]);
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 antialiased selection:bg-indigo-500 selection:text-white relative">
      <Header
        onOpenInbox={() => setInboxOpen(true)}
        unreadCount={unreadCount}
      />

      <main className="flex-1">
        <Hero />
        <Education />
        <Skills />
        <ProjectsAndLearning />
        <Certifications />
        <Contact onNewMessageSubmitted={handleNewMessage} />
      </main>

      {/* Decorative Elegant Footer */}
      <footer className="bg-slate-900 border-t border-slate-850 py-16 text-slate-400 relative overflow-hidden" id="app-footer">
        {/* Subtle geometric line patterns */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] select-none" aria-hidden="true">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-start relative z-10 w-full mb-12">
          
          {/* Logo & Info column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white text-slate-900 flex items-center justify-center font-mono font-extrabold text-lg shadow-lg">
                AB
              </div>
              <div>
                <span className="font-sans font-extrabold text-white tracking-tight block text-base leading-none mb-1">
                  Amrutha Bethu
                </span>
                <span className="font-mono text-[9px] text-slate-500 tracking-wide block uppercase">
                  ECE Student & Developer
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-normal max-w-sm mt-2">
              Aspiring engineer, Google Student Ambassador, and intern building student-first digital utilities and microcontroller systems.
            </p>
          </div>

          {/* Links Column */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="font-mono text-[10px] text-slate-500 tracking-widest uppercase font-extrabold mb-2">
              PORTFOLIO INDEX
            </h4>
            <div className="space-y-2 text-xs">
              <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="block text-left hover:text-white cursor-pointer focus:outline-none transition-colors">
                About Me Detail
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById("education");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="block text-left hover:text-white cursor-pointer focus:outline-none transition-colors"
                id="footer-nav-edu"
              >
                Currently Pursuing
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById("skills");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="block text-left hover:text-white cursor-pointer focus:outline-none transition-colors"
                id="footer-nav-skills"
              >
                Skills Proficiency
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById("learning");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="block text-left hover:text-white cursor-pointer focus:outline-none transition-colors"
                id="footer-nav-learning"
              >
                Projects
              </button>
            </div>
          </div>

          {/* Sandbox Notice Column */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h4 className="font-mono text-[10px] text-slate-500 tracking-widest uppercase font-extrabold mb-2">
              SANDBOX STACK
            </h4>
            <div className="space-y-1 text-slate-400 text-[11px] leading-relaxed">
              <div className="flex items-center gap-1.5">
                <GraduationCap size={12} className="text-indigo-400" />
                <span>Student portfolio environment</span>
              </div>
              <p className="text-slate-500 font-normal mt-1 block">
                All transmissions mock a messaging queue routed directly to your local persistent workspace. Try seeding simulation signals in the header's Inbox.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom bar row */}
        <div className="max-w-7xl mx-auto px-6 border-t border-slate-800/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[11px] text-slate-500 font-mono tracking-wide uppercase">
            © {new Date().getFullYear()} AMRUTHA BETHU. ALL RIGHTS RESERVED.
          </span>

          <div className="flex items-center gap-4 text-slate-500">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-white transition-colors">
              <Mail size={16} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <Github size={16} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </footer>

      {/* Slide Inbox Drawer Container */}
      <Inbox
        isOpen={inboxOpen}
        onClose={() => setInboxOpen(false)}
        messages={messages}
        onMarkRead={handleMarkRead}
        onMarkAllRead={handleMarkAllRead}
        onDeleteMessage={handleDeleteMessage}
        onClearInbox={handleClearInbox}
        onSeedSampleData={handleSeedSampleData}
      />

      {/* Floating scroll to top key */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-30 p-3.5 bg-slate-900 border border-slate-800 text-white rounded-xl shadow-lg hover:bg-slate-800 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus:outline-none"
          title="Return to topmost node"
          aria-label="Scroll to top"
          id="scroll-to-top-btn"
        >
          <ArrowUp size={16} />
        </button>
      )}
    </div>
  );
}
