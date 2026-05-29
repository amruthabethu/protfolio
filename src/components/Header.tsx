/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PERSONAL_INFO } from "../data";
import { Menu, X, Inbox, Github, Linkedin } from "lucide-react";

interface HeaderProps {
  onOpenInbox: () => void;
  unreadCount: number;
}

export function Header({ onOpenInbox, unreadCount }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["home", "education", "skills", "learning", "achievements", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const navItems = [
    { label: "About Me", id: "home" },
    { label: "Currently Pursuing", id: "education" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "learning" },
    { label: "Certifications", id: "achievements" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-slate-50/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="group flex items-center gap-2.5 text-left cursor-pointer focus:outline-none"
            id="header-logo-btn"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white font-mono font-bold text-lg select-none shadow-md shadow-slate-900/10 group-hover:scale-105 transition-transform duration-250">
              AB
            </div>
            <div>
              <span className="font-sans font-bold text-slate-900 tracking-tight block text-base md:text-md">
                {PERSONAL_INFO.name}
              </span>
              <span className="font-mono text-[10px] text-slate-500 tracking-wide block uppercase">
                Student Portfolio
              </span>
            </div>
          </button>

          {/* Navigation Links - Desktop */}
          <nav className="hidden xl:flex items-center gap-1.5 bg-slate-100/60 p-1 rounded-full border border-slate-200/50">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 text-xs font-semibold rounded-full cursor-pointer focus:outline-none hover:text-slate-900 transition-colors ${
                  activeSection === item.id ? "text-slate-900" : "text-slate-500"
                }`}
                id={`nav-${item.id}`}
              >
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-white rounded-full shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onOpenInbox}
              className="relative p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer focus:outline-none transition-all duration-200 flex items-center gap-1"
              title="Inbox Sandbox"
              id="header-inbox-btn"
            >
              <Inbox size={18} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white shadow-sm ring-2 ring-white animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <Menu size={18} className="rotate-90" />
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={onOpenInbox}
              className="relative p-2.5 rounded-xl text-slate-500 hover:bg-slate-100 focus:outline-none cursor-pointer"
              id="header-mobile-inbox-btn"
            >
              <Inbox size={20} />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white shadow-md ring-2 ring-white">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none cursor-pointer flex items-center justify-center"
              id="header-mobile-menu-btn"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 p-6 xl:hidden shadow-xl"
            id="mobile-drawer"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left py-3 px-4 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                    activeSection === item.id
                      ? "bg-slate-100 text-slate-900"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                  id={`mobile-nav-${item.id}`}
                >
                  {item.label}
                  <div
                    className={`w-1.5 h-1.5 rounded-full bg-slate-900 transition-transform ${
                      activeSection === item.id ? "scale-100" : "scale-0"
                    }`}
                  />
                </button>
              ))}

              <hr className="border-slate-100 my-1" />

              <div className="flex justify-around items-center pt-3 gap-4">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  GitHub
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
