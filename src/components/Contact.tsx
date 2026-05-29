/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, AlertCircle, Mail, MapPin, Sparkles, Phone } from "lucide-react";
import { ContactMessage } from "../types";
import { PERSONAL_INFO } from "../data";

interface ContactProps {
  onNewMessageSubmitted: (message: ContactMessage) => void;
}

export function Contact({ onNewMessageSubmitted }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [errorName, setErrorName] = useState("");
  const [errorEmail, setErrorEmail] = useState("");
  const [errorText, setErrorText] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = (): boolean => {
    let isValid = true;

    if (!name.trim()) {
      setErrorName("Name is required");
      isValid = false;
    } else {
      setErrorName("");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      setErrorEmail("Provide a valid email address");
      isValid = false;
    } else {
      setErrorEmail("");
    }

    if (!message.trim() || message.length < 10) {
      setErrorText("Message must be at least 10 characters long");
      isValid = false;
    } else {
      setErrorText("");
    }

    return isValid;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    // Simulate premium visual latency
    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: `msg-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || "Student Connect Inquiry",
        message: message.trim(),
        timestamp: new Date().toISOString(),
        read: false,
      };

      // Read current messages
      const existing = localStorage.getItem("portfolio_messages");
      const listData = existing ? JSON.parse(existing) : [];
      listData.unshift(newMessage);

      // Save back to localStorage
      localStorage.setItem("portfolio_messages", JSON.stringify(listData));

      // Trigger callback
      onNewMessageSubmitted(newMessage);

      setSubmitting(false);
      setSuccess(true);

      // Reset fields
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");

      // Clear banner after 4.5 seconds
      setTimeout(() => setSuccess(false), 4500);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-150 rounded-full text-indigo-700 text-xs font-mono mb-4">
            <Mail size={12} />
            <span>CONNECT WITH ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-slate-900 mb-4">
            Let's Keep In Touch!
          </h2>
          <p className="text-slate-550 max-w-2xl text-sm leading-relaxed">
            Have questions about my projects, learning roadmap, or interested in collaborating? Leave a message below!
          </p>
        </div>

        {/* Form Body Split Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-split-layout">
          
          {/* Left Details Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6" id="contact-info-panel">
            <div className="p-6 rounded-2.5xl bg-white border border-slate-200/50 shadow-xs flex flex-col gap-6">
              <h3 className="font-sans font-extrabold text-slate-900 text-sm tracking-tight flex items-center gap-1.5 uppercase leading-none">
                <Sparkles size={14} className="text-indigo-600 animate-pulse" />
                Connectivity Handles
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 shrink-0">
                    <Mail size={15} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase leading-none mb-1">
                      Direct Email
                    </span>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-xs font-semibold text-slate-800 hover:text-indigo-600 font-sans block leading-none">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 shrink-0">
                    <Phone size={15} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase leading-none mb-1">
                      Phone Number
                    </span>
                    <a href={`tel:${PERSONAL_INFO.phone}`} className="text-xs font-semibold text-slate-800 hover:text-indigo-600 font-sans block leading-none">
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 shrink-0">
                    <MapPin size={15} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase leading-none mb-1">
                      Location
                    </span>
                    <span className="text-xs font-semibold text-slate-800 font-sans block leading-normal">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sim Connection Box */}
            <div className="p-6 rounded-2.5xl bg-slate-900 text-white relative overflow-hidden shadow-md flex flex-col justify-between min-h-[160px]">
              <div className="absolute inset-0 pointer-events-none opacity-[0.06] select-none" aria-hidden="true">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:2rem_2rem]"></div>
              </div>

              <div>
                <span className="font-mono text-[9px] px-2 py-0.5 rounded-full border border-slate-700 text-slate-400 uppercase tracking-widest bg-slate-800">
                  SANDBOX INBOX DIRECTORY
                </span>
                <h4 className="font-sans font-bold text-base text-white tracking-tight mt-3 mb-1.5">
                  Try Sending a Transmission!
                </h4>
                <p className="text-slate-400 text-[11px] leading-relaxed font-normal">
                  Our system simulates a real messaging stream. You can instantly view, read, and clear transmissions using the **Inbox tray** up in the navigation header!
                </p>
              </div>
            </div>
          </div>

          {/* Right Core Form Area (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/50 shadow-sm relative" id="contact-form-panel">
            
            {/* Success Animation Overlay */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-0 bg-white rounded-3xl z-25 flex flex-col items-center justify-center text-center p-6 sm:p-8"
                  id="contact-form-success"
                >
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 150 }}
                    className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4"
                  >
                    <CheckCircle2 size={36} />
                  </motion.div>
                  <h3 className="font-sans font-extrabold text-slate-900 text-xl tracking-tight mb-2">
                    Transmission Authenticated!
                  </h3>
                  <p className="text-slate-500 text-xs font-normal max-w-sm leading-relaxed mb-4">
                    Your message draft has been logged persistently inside your local sandbox. Click the **Inbox panel** at the top menu to view it!
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="py-2.5 px-5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    Send Another Transmission
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form Field Elements */}
            <form onSubmit={handleSubmit} className="space-y-4" id="contact-form-el">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name-input" className="font-mono text-[9px] font-bold tracking-widest text-slate-500 uppercase">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    id="name-input"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (e.target.value.trim()) setErrorName("");
                    }}
                    placeholder="Your Name"
                    className={`w-full py-2.5 px-4 bg-slate-50 border rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-slate-800 transition-all ${
                      errorName ? "border-rose-500/70 focus:border-rose-500" : "border-slate-200/80"
                    }`}
                  />
                  {errorName && (
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-rose-600" id="error-name-alert">
                      <AlertCircle size={11} />
                      <span>{errorName}</span>
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email-input" className="font-mono text-[9px] font-bold tracking-widest text-slate-500 uppercase">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email-input"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (e.target.value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value)) setErrorEmail("");
                    }}
                    placeholder="student@example.com"
                    className={`w-full py-2.5 px-4 bg-slate-50 border rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-slate-800 transition-all ${
                      errorEmail ? "border-rose-500/70 focus:border-rose-500" : "border-slate-200/80"
                    }`}
                  />
                  {errorEmail && (
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-rose-600" id="error-email-alert">
                      <AlertCircle size={11} />
                      <span>{errorEmail}</span>
                    </div>
                  )}
                </div>

              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject-input" className="font-mono text-[9px] font-bold tracking-widest text-slate-500 uppercase">
                  Subject Line
                </label>
                <input
                  type="text"
                  id="subject-input"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Inquiry / Learning / Collaboration"
                  className="w-full py-2.5 px-4 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-slate-800 transition-all"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message-input" className="font-mono text-[9px] font-bold tracking-widest text-slate-500 uppercase">
                  Message Details *
                </label>
                <textarea
                  id="message-input"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (e.target.value.trim().length >= 10) setErrorText("");
                  }}
                  placeholder="Leave details about what you would like to connect on..."
                  className={`w-full py-3 px-4 bg-slate-50 border rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-slate-800 transition-all resize-none ${
                    errorText ? "border-rose-500/70 focus:border-rose-500" : "border-slate-200/80"
                  }`}
                />
                {errorText ? (
                  <div className="flex items-center gap-1 text-[10px] font-semibold text-rose-600" id="error-text-alert">
                    <AlertCircle size={11} />
                    <span>{errorText}</span>
                  </div>
                ) : (
                  <span className="text-[10px] text-slate-400 block text-right font-mono">
                    Minimum 10 characters required
                  </span>
                )}
              </div>

              {/* Action Trigger Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-6 bg-slate-900 border border-slate-900 overflow-hidden hover:bg-slate-800 disabled:bg-slate-350 disabled:border-slate-350 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer focus:outline-none transition-all duration-200"
                id="contact-form-submit-btn"
              >
                {submitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Modulating Payload...</span>
                  </>
                ) : (
                  <>
                    <Send size={13} className="text-white/80" />
                    <span>Commit Socket Message Draft</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
