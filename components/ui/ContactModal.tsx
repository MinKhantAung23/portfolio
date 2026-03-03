"use client";

import { motion } from "framer-motion";
import { BiSend, BiTerminal, BiCheckCircle, BiLoaderAlt } from "react-icons/bi";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export const ContactModal = ({ onClose }: { onClose: () => void }) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_SERVICE_ID!,
        process.env.NEXT_PUBLIC_TEMPLATE_ID!,
        formRef.current!,
        process.env.NEXT_PUBLIC_PUBLIC_KEY!,
      )
      .then(
        () => {
          setIsSending(false);
          setIsSent(true);
          // ၂ စက္ကန့်ကြာရင် modal ကို အလိုအလျောက်ပိတ်မယ်
          setTimeout(() => onClose(), 2000);
        },
        (error) => {
          console.log(error.text);
          setIsSending(false);
          alert("FAILED_TO_TRANSMIT_DATA. Please try again.");
        },
      );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 no-scrollbar"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-[#030712] border border-emerald-500/20 rounded-4xl p-8 shadow-[0_0_50px_rgba(16,185,129,0.1)] overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors z-10"
        >
          X
        </button>

        {isSent ? (
          /* Success State */
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center">
              <BiCheckCircle className="w-10 h-10 text-emerald-500 animate-pulse" />
            </div>
            <h2 className="text-2xl font-mono text-emerald-400 tracking-tighter">
              SUCCESS_SENT
            </h2>
            <p className="text-slate-500 text-xs font-mono tracking-widest uppercase italic">
              // Link established. Talk soon.
            </p>
          </div>
        ) : (
          /* Form State */
          <>
            <div className="flex items-center gap-2 text-emerald-500 font-mono text-xs mb-6">
              <BiTerminal className="w-4 h-4" />
              <span className="animate-pulse">
                {isSending
                  ? "ENCRYPTING_AND_SENDING..."
                  : "ESTABLISHING_SECURE_CONNECTION..."}
              </span>
            </div>

            <h2 className="text-3xl font-black text-white mb-6 italic tracking-tighter">
              SEND_MESSAGE
            </h2>

            <form ref={formRef} onSubmit={sendEmail} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-emerald-500/50 uppercase ml-2 italic">
                  Username
                </label>
                <input
                  required
                  name="user_name"
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all text-white placeholder:text-slate-600 font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-emerald-500/50 uppercase ml-2 italic">
                  Email_Address
                </label>
                <input
                  required
                  name="user_email"
                  type="email"
                  placeholder="email@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all text-white placeholder:text-slate-600 font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-emerald-500/50 uppercase ml-2 italic">
                  Message
                </label>
                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder="Type your message here..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all text-white placeholder:text-slate-600 resize-none font-mono"
                />
              </div>

              <button
                disabled={isSending}
                className={`w-full ${isSending ? "bg-slate-800" : "bg-emerald-500 hover:bg-emerald-400"} text-black font-mono font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 mt-4`}
              >
                {isSending ? (
                  <BiLoaderAlt className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <BiSend className="w-4 h-4" /> SUBMIT_MESSAGE
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};
