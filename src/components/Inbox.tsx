/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ContactMessage } from "../types";
import { Mail, MailOpen, Trash2, X, RefreshCw, Send, ShieldAlert, Check } from "lucide-react";

interface InboxProps {
  isOpen: boolean;
  onClose: () => void;
  messages: ContactMessage[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onDeleteMessage: (id: string) => void;
  onClearInbox: () => void;
  onSeedSampleData: () => void;
}

export function Inbox({
  isOpen,
  onClose,
  messages,
  onMarkRead,
  onMarkAllRead,
  onDeleteMessage,
  onClearInbox,
  onSeedSampleData
}: InboxProps) {
  const [selectedMsgId, setSelectedMsgId] = useState<string | null>(null);

  const activeMsg = messages.find((m) => m.id === selectedMsgId);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" id="inbox-module-wrapper">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
            id="inbox-backdrop"
          />

          {/* Slide-out card body (460px width or full-screen mobile) */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="relative w-full max-w-lg bg-white border-l border-slate-200 shadow-2xl h-full flex flex-col z-10"
            id="inbox-panel-body"
          >
            {/* Header block */}
            <div className="p-5 border-b border-slate-200/60 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-white font-mono font-bold text-sm shadow-md shadow-slate-900/10">
                  IB
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-slate-950 text-sm tracking-tight block">
                    Telemetry Inquiries Sandbox
                  </h3>
                  <span className="font-mono text-[9px] text-slate-550 block uppercase tracking-wide leading-none mt-0.5">
                    Messages persistent locally
                  </span>
                </div>
              </div>

              {/* Close Icon */}
              <button
                onClick={onClose}
                className="p-2 bg-white border border-slate-200 text-slate-650 hover:text-slate-950 rounded-xl hover:bg-slate-50 transition-colors focus:outline-none cursor-pointer"
                id="inbox-close-btn"
              >
                <X size={15} />
              </button>
            </div>

            {/* List vs Detail Area split */}
            <div className="flex-1 overflow-y-auto flex flex-col" id="inbox-panel-content">
              {activeMsg ? (
                /* Detailing expanded view of a selected message */
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-6 flex flex-col h-full justify-between"
                  id="inbox-message-expanded-view"
                >
                  <div className="space-y-6">
                    {/* Header Controls inside Details */}
                    <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                      <button
                        onClick={() => setSelectedMsgId(null)}
                        className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer focus:outline-none"
                        id="inbox-detail-back-btn"
                      >
                        ← Return to lists
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            onDeleteMessage(activeMsg.id);
                            setSelectedMsgId(null);
                          }}
                          className="p-2 text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 rounded-lg transition-colors cursor-pointer focus:outline-none"
                          title="Delete inquiry entry"
                          id="inbox-detail-delete-btn"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Meta info of sender */}
                    <div>
                      <span className="font-mono text-[9px] font-bold text-slate-400 block uppercase tracking-widest mb-1.5">
                        SENDER ID & DETAILS
                      </span>
                      <h4 className="font-sans font-bold text-slate-900 text-md leading-none mb-1">
                        {activeMsg.name}
                      </h4>
                      <a
                        href={`mailto:${activeMsg.email}`}
                        className="font-mono text-xs text-indigo-600 hover:text-indigo-800 hover:underline block mb-3.5"
                      >
                        {activeMsg.email}
                      </a>

                      <div className="px-3.5 py-2 bg-slate-50 rounded-xl border border-slate-200/50 flex items-center justify-between text-[11px] font-mono text-slate-500">
                        <span>TIMESTAMP LOGGED:</span>
                        <span>{new Date(activeMsg.timestamp).toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Subject Line */}
                    <div>
                      <span className="font-mono text-[9px] font-bold text-slate-400 block uppercase tracking-widest mb-1.5">
                        SUBJECT CORE
                      </span>
                      <span className="text-sm font-bold text-slate-900 leading-snug">
                        {activeMsg.subject}
                      </span>
                    </div>

                    {/* Message Body Content */}
                    <div>
                      <span className="font-mono text-[9px] font-bold text-slate-400 block uppercase tracking-widest mb-1.5">
                        SECURE PAYLOAD TEXT
                      </span>
                      <p className="p-4 bg-slate-50 border border-slate-150/60 text-slate-700 text-xs font-normal rounded-2xl leading-relaxed whitespace-pre-wrap">
                        {activeMsg.message}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100 mt-6 flex justify-end">
                    <button
                      onClick={() => setSelectedMsgId(null)}
                      className="py-2.5 px-5 bg-slate-950 hover:bg-slate-850 text-white text-xs font-semibold rounded-xl cursor-pointer"
                    >
                      Inspect other transactions
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Core interactive List displaying inbox lines */
                <div className="flex flex-col flex-1 p-5 lg:p-6" id="inbox-panel-lists-view">
                  
                  {/* Global controller rows inside drawer */}
                  {messages.length > 0 && (
                    <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
                        <Check size={13} className="text-emerald-500" />
                        <span>{messages.filter(m => !m.read).length} Inquiries pending</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={onMarkAllRead}
                          className="text-[10px] font-bold text-slate-600 hover:text-slate-900 cursor-pointer focus:outline-none"
                          id="inbox-mark-all-read-btn"
                        >
                          All read
                        </button>
                        <span className="text-slate-300">•</span>
                        <button
                          onClick={onClearInbox}
                          className="text-[10px] font-bold text-rose-600 hover:text-rose-800 cursor-pointer focus:outline-none"
                          id="inbox-clear-all-btn"
                        >
                          Clear all
                        </button>
                      </div>
                    </div>
                  )}

                  {messages.length > 0 ? (
                    <div className="space-y-3 flex-1" id="inbox-message-scroller-layout">
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`group p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-3 relative ${
                            msg.read
                              ? "bg-slate-50/50 border-slate-200/80"
                              : "bg-white border-slate-250 shadow-xs hover:shadow-sm"
                          }`}
                          onClick={() => {
                            onMarkRead(msg.id);
                            setSelectedMsgId(msg.id);
                          }}
                          id={`inbox-message-row-${msg.id}`}
                        >
                          {/* Indicator read DOT bead */}
                          {!msg.read && (
                            <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-indigo-600 shadow-sm" />
                          )}

                          {/* Icon marker */}
                          <div className={`p-2 rounded-xl mt-0.5 shrink-0 ${
                            msg.read ? "bg-slate-100 text-slate-400" : "bg-indigo-50 text-indigo-600"
                          }`}>
                            {msg.read ? <MailOpen size={14} /> : <Mail size={14} />}
                          </div>

                          {/* Information Column */}
                          <div className="flex-1 min-w-0 pr-1 text-left">
                            <div className="flex items-center gap-1.5 mb-1">
                              <span className={`text-xs block truncate ${msg.read ? "text-slate-550 font-normal" : "text-slate-950 font-extrabold"}`}>
                                {msg.name}
                              </span>
                              <span className="font-mono text-[9px] text-slate-400 block">
                                {new Date(msg.timestamp).toLocaleDateString([], { month: "short", day: "numeric" })}
                              </span>
                            </div>

                            <span className={`text-xs block leading-tight truncate mb-0.5 ${msg.read ? "text-slate-500 font-medium" : "text-slate-900 font-bold"}`}>
                              {msg.subject}
                            </span>
                            <span className="text-[10px] text-slate-400 font-normal leading-snug line-clamp-1">
                              {msg.message}
                            </span>
                          </div>

                          {/* Mini inline Hover Delete */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteMessage(msg.id);
                            }}
                            className="p-1 text-slate-400 hover:text-rose-600 hover:bg-slate-100 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute right-1.5 bottom-1.5 focus:outline-none cursor-pointer"
                            id={`inbox-delete-tile-${msg.id}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Dashboard empty state visual with mock Seeding options */
                    <div className="flex flex-col items-center justify-center text-center py-20 flex-1" id="inbox-empty-banner">
                      <div className="w-12 h-12 rounded-2xl bg-slate-150 flex items-center justify-center text-slate-500 mb-4 animate-bounce-slow">
                        <ShieldAlert size={22} className="text-slate-650" />
                      </div>
                      <h4 className="font-sans font-bold text-slate-950 tracking-tight text-sm mb-1.5">
                        Inquiry Ledger Empty
                      </h4>
                      <p className="text-slate-500 text-xs max-w-xs leading-relaxed mb-6">
                        No contact inquiries have been processed in this workspace yet. Write coordinates on our Form section, or click below to inject sample data.
                      </p>

                      <button
                        onClick={onSeedSampleData}
                        className="py-2 px-4 border border-indigo-200 hover:border-indigo-300 text-indigo-600 bg-indigo-50/40 hover:bg-indigo-50 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer focus:outline-none"
                        id="inbox-seed-active-btn"
                      >
                        <RefreshCw size={12} className="animate-spin-slow text-indigo-500" />
                        <span>Sync Recruiter Inquiries</span>
                      </button>
                    </div>
                  )}

                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
