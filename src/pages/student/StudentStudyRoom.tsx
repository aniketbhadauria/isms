import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic, MicOff, Video, VideoOff, PhoneOff, Settings,
  MessageSquare, Users, Maximize2, Plus, Send,
  Image as ImageIcon, FileText, X as XIcon, Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ── mock participants ── */
const PARTICIPANTS = [
  { id: 1, name: "Ahmad",   initials: "AH", color: "#BF5AF2", speaking: true,  muted: false, cam: true  },
  { id: 2, name: "Siti",    initials: "SR", color: "#5AC8FA", speaking: false, muted: true,  cam: true  },
  { id: 3, name: "Haziq",   initials: "HZ", color: "#30D158", speaking: false, muted: false, cam: false },
  { id: 4, name: "Nurul",   initials: "NN", color: "#FF9F0A", speaking: false, muted: false, cam: true  },
  { id: 5, name: "Ariff",   initials: "AM", color: "#FF6961", speaking: false, muted: true,  cam: false },
];

/* ── mock messages ── */
const INIT_MSGS = [
  { id: 1, user: "Siti",  self: false, text: "Hey everyone! Ready to start the Sejarah revision? 📚",        time: "10:02 pm" },
  { id: 2, user: "Haziq", self: false, text: "Yeah! Let's start with Bab 3 — Perlembagaan Malaysia.",        time: "10:03 pm" },
  { id: 3, user: "You",   self: true,  text: "Sure, I'll share the notes PDF in a sec.",                      time: "10:04 pm" },
  { id: 4, user: "Nurul", self: false, text: "Can we focus on the essay format? That's where I lose marks.", time: "10:05 pm" },
];

/* ── subject badge ── */
const ROOM_SUBJECT = "Sejarah · Bab 3-5 Revision";

export default function StudentStudyRoom() {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [tab, setTab] = useState<"messages" | "participants">("messages");
  const [msgs, setMsgs] = useState(INIT_MSGS);
  const [draft, setDraft] = useState("");
  const [elapsed] = useState("00:12:36");
  const [showNotes, setShowNotes] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const sendMsg = () => {
    if (!draft.trim()) return;
    setMsgs(p => [...p, { id: Date.now(), user: "You", self: true, text: draft, time: "now" }]);
    setDraft("");
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <div className="relative flex h-[calc(100vh-48px)] gap-0 -mx-6 -mt-6 overflow-hidden">

      {/* ══ MAIN VIDEO AREA ══ */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden"
        style={{ background: "linear-gradient(160deg, rgba(4,8,20,0.98) 0%, rgba(6,12,28,0.99) 100%)" }}>

        {/* Top bar */}
        <div className="flex items-center gap-3 px-4 h-10 flex-shrink-0"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          {/* REC badge */}
          <div className="flex items-center gap-1.5">
            <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.4, repeat: Infinity }}
              className="h-2 w-2 rounded-full bg-[#FF3B30]" />
            <span className="text-[11px] font-semibold text-[#FF3B30]">REC</span>
            <span className="text-[11px] text-white/40 ml-1">{elapsed}</span>
          </div>

          <div className="flex-1" />

          {/* Room name */}
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-semibold text-white/80">{ROOM_SUBJECT}</span>
            <div className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white/60"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.10)" }}>
              <Users className="h-3 w-3" />
              {PARTICIPANTS.length}
            </div>
          </div>

          <div className="flex-1" />

          {/* Notes button */}
          <button
            onClick={() => setShowNotes(p => !p)}
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-medium transition-all",
              showNotes
                ? "text-[#BF5AF2] bg-[#BF5AF2]/15 border border-[#BF5AF2]/30"
                : "text-white/60 hover:text-white/90 hover:bg-white/[0.08]"
            )}
          >
            <FileText className="h-3.5 w-3.5" />
            Meeting Notes
          </button>

          {/* Add user */}
          <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-medium text-white/60 hover:text-white/90 hover:bg-white/[0.08] transition-all">
            <Plus className="h-3.5 w-3.5" />
            Add user
          </button>
        </div>

        {/* Video + thumbnails */}
        <div className="flex-1 flex gap-2 p-3 overflow-hidden">

          {/* Main video feed */}
          <div className="flex-1 relative rounded-2xl overflow-hidden"
            style={{ background: "linear-gradient(160deg,rgba(10,20,50,0.9),rgba(4,8,20,0.95))", border: "1px solid rgba(255,255,255,0.08)" }}>
            {/* Simulated camera background — gradient placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                {/* Person silhouette / avatar placeholder */}
                <div className="flex flex-col items-center gap-3 opacity-20">
                  <div className="h-28 w-28 rounded-full bg-white/10" />
                  <div className="h-48 w-48 rounded-full bg-white/5" />
                </div>
                {/* Blue ambient glow */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-40 w-96 rounded-full blur-3xl opacity-20"
                  style={{ background: "radial-gradient(circle, #0A84FF 0%, transparent 70%)" }} />
              </div>
            </div>

            {/* Speaking name overlay */}
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl px-3 py-1.5"
              style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.10)" }}>
              <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.8, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-[#30D158]" />
              <span className="text-[12px] font-semibold text-white">Ahmad (You)</span>
            </div>

            {/* Maximize */}
            <button className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-xl bg-black/40 hover:bg-black/60 text-white/50 hover:text-white/80 transition-all">
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Thumbnail strip */}
          <div className="flex flex-col gap-2 w-[88px] flex-shrink-0 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
            {PARTICIPANTS.filter(p => p.id !== 1).map(p => (
              <div key={p.id} className="relative rounded-xl overflow-hidden flex-shrink-0"
                style={{ height: 88, background: "rgba(255,255,255,0.04)", border: `1px solid ${p.speaking ? p.color + "55" : "rgba(255,255,255,0.08)"}` }}>
                {/* Avatar */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {p.cam
                    ? <div className="w-full h-full flex items-center justify-center" style={{ background: `${p.color}15` }}>
                        <div className="h-10 w-10 rounded-full flex items-center justify-center text-[13px] font-black text-white"
                          style={{ background: `linear-gradient(135deg, ${p.color}cc, ${p.color}66)` }}>{p.initials}</div>
                      </div>
                    : <div className="w-full h-full flex flex-col items-center justify-center gap-1"
                        style={{ background: "rgba(0,0,0,0.4)" }}>
                        <div className="h-9 w-9 rounded-full flex items-center justify-center text-[12px] font-black text-white"
                          style={{ background: `linear-gradient(135deg, ${p.color}99, ${p.color}44)` }}>{p.initials}</div>
                        <VideoOff className="h-3 w-3 text-white/30" />
                      </div>
                  }
                </div>
                {/* Muted badge */}
                {p.muted && (
                  <div className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-black/60">
                    <MicOff className="h-2.5 w-2.5 text-[#FF3B30]" />
                  </div>
                )}
                {/* Speaking ring */}
                {p.speaking && (
                  <motion.div animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 1, repeat: Infinity }}
                    className="absolute inset-0 rounded-xl border-2" style={{ borderColor: p.color }} />
                )}
                {/* Name */}
                <div className="absolute bottom-0 inset-x-0 px-1 pb-1">
                  <span className="text-[8px] font-semibold text-white/70 truncate block text-center">{p.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls bar */}
        <div className="flex items-center justify-center gap-3 py-2 flex-shrink-0"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          {/* Mic */}
          <button onClick={() => setMicOn(p => !p)}
            className={cn("flex h-12 w-12 items-center justify-center rounded-full transition-all hover:scale-105",
              micOn ? "bg-white/10 hover:bg-white/15" : "bg-[#FF3B30] hover:bg-[#FF3B30]/80")}
            style={{ border: "1px solid rgba(255,255,255,0.12)" }}>
            {micOn ? <Mic className="h-5 w-5 text-white" /> : <MicOff className="h-5 w-5 text-white" />}
          </button>

          {/* Camera */}
          <button onClick={() => setCamOn(p => !p)}
            className={cn("flex h-12 w-12 items-center justify-center rounded-full transition-all hover:scale-105",
              camOn ? "bg-white/10 hover:bg-white/15" : "bg-[#FF9F0A] hover:bg-[#FF9F0A]/80")}
            style={{ border: "1px solid rgba(255,255,255,0.12)" }}>
            {camOn ? <Video className="h-5 w-5 text-white" /> : <VideoOff className="h-5 w-5 text-white" />}
          </button>

          {/* End call */}
          <button className="flex h-12 w-14 items-center justify-center rounded-full bg-[#FF3B30] hover:bg-[#FF3B30]/80 transition-all hover:scale-105 shadow-lg"
            style={{ boxShadow: "0 4px 20px rgba(255,59,48,0.45)" }}>
            <PhoneOff className="h-5 w-5 text-white" />
          </button>

          {/* Settings */}
          <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/15 transition-all hover:scale-105"
            style={{ border: "1px solid rgba(255,255,255,0.12)" }}>
            <Settings className="h-5 w-5 text-white/60" />
          </button>
        </div>

        {/* Bottom ticker */}
        <div className="flex items-center gap-3 px-4 py-1.5 flex-shrink-0"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          {/* sound wave */}
          <div className="flex items-center gap-0.5">
            {[3,5,4,7,5,3,6,4,5,3].map((h, i) => (
              <motion.div key={i} className="w-0.5 rounded-full bg-[#BF5AF2]"
                animate={{ height: [h, h + 4, h] }}
                transition={{ duration: 0.6 + i * 0.07, repeat: Infinity, ease: "easeInOut" }} />
            ))}
          </div>
          <p className="text-[11px] text-white/45">
            <span className="font-semibold text-white/65">Ahmad:</span> Thank you everyone for joining the Sejarah revision session. Let's start with Bab 3 — who wants to lead?
          </p>
        </div>
      </div>

      {/* ══ SIDE PANEL ══ */}
      <div className="w-[300px] flex-shrink-0 flex flex-col"
        style={{ background: "rgba(8,12,26,0.92)", backdropFilter: "blur(32px)", borderLeft: "1px solid rgba(255,255,255,0.07)" }}>

        {/* Tabs */}
        <div className="flex border-b flex-shrink-0" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          {(["messages", "participants"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={cn("flex-1 py-3 text-[12px] font-semibold transition-all capitalize",
                tab === t ? "text-white border-b-2 border-[#BF5AF2]" : "text-white/35 hover:text-white/60")}
              style={{ borderColor: tab === t ? "#BF5AF2" : "transparent" }}>
              {t === "messages" ? `Messages (${msgs.length})` : `Participants`}
            </button>
          ))}
        </div>

        {/* MESSAGES TAB */}
        {tab === "messages" && (
          <>
            {/* Quick poll / stats card */}
            <div className="mx-2 mt-2 rounded-xl p-2 flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)" }}>
              <p className="text-[10px] font-semibold text-white/50 uppercase tracking-widest mb-2">Session Poll</p>
              <p className="text-[11px] text-white/70 mb-2">How confident are you about Bab 3?</p>
              {[
                { label: "Very confident", pct: 25 },
                { label: "Somewhat confident", pct: 50 },
                { label: "Need more revision", pct: 25 },
              ].map(({ label, pct }) => (
                <div key={label} className="mb-1.5">
                  <div className="flex justify-between text-[9.5px] text-white/45 mb-0.5">
                    <span>{label}</span><span>{pct}%</span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full rounded-full bg-[#BF5AF2]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
              <div className="mt-3 flex items-start gap-1.5 pt-2 border-t border-white/10">
                <Sparkles className="h-2.5 w-2.5 text-[#BF5AF2] flex-shrink-0 mt-0.5" />
                <p className="text-[9px] text-white/50 leading-tight">
                  Most are 'Somewhat Confident'. Focus on the <span className="text-[#BF5AF2] font-semibold">1957 Draft</span> process to clear the confusion.
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-2 py-2 space-y-2" style={{ scrollbarWidth: "none" }}>
              {msgs.map((m) => (
                <motion.div key={m.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  className={cn("flex flex-col", m.self ? "items-end" : "items-start")}>
                  {!m.self && <p className="text-[10px] font-semibold text-white/50 mb-1 ml-1">{m.user}</p>}
                  {m.self && <p className="text-[9px] text-white/30 mb-1 mr-1">You</p>}
                  <div className="max-w-[85%] rounded-2xl px-3 py-2 text-[11.5px] leading-relaxed"
                    style={{
                      background: m.self ? "rgba(191,90,242,0.22)" : "rgba(255,255,255,0.07)",
                      border: m.self ? "1px solid rgba(191,90,242,0.30)" : "1px solid rgba(255,255,255,0.09)",
                      color: "rgba(255,255,255,0.82)",
                      borderRadius: m.self ? "18px 4px 18px 18px" : "4px 18px 18px 18px",
                    }}>
                    {m.text}
                  </div>
                  <p className="text-[8.5px] text-white/25 mt-0.5 px-1">{m.time}</p>
                </motion.div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-3 pb-3 pt-2 flex-shrink-0" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-center gap-2 rounded-xl px-3 py-2.5"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }}>
                <button className="text-white/30 hover:text-white/55 transition-colors flex-shrink-0">
                  <ImageIcon className="h-4 w-4" />
                </button>
                <input value={draft} onChange={e => setDraft(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && sendMsg()}
                  placeholder="Write message here"
                  className="flex-1 bg-transparent text-[12px] text-white/80 placeholder:text-white/25 outline-none" />
                <button onClick={sendMsg}
                  className="flex h-7 w-7 items-center justify-center rounded-lg flex-shrink-0 transition-all hover:scale-105"
                  style={{ background: draft.trim() ? "rgba(191,90,242,0.40)" : "rgba(255,255,255,0.08)" }}>
                  <Send className="h-3.5 w-3.5 text-white/70" />
                </button>
              </div>
            </div>
          </>
        )}

        {/* PARTICIPANTS TAB */}
        {tab === "participants" && (
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2" style={{ scrollbarWidth: "none" }}>
            {PARTICIPANTS.map(p => (
              <div key={p.id} className="flex items-center gap-3 rounded-xl px-3 py-2.5"
                style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${p.speaking ? p.color + "30" : "rgba(255,255,255,0.07)"}` }}>
                <div className="relative flex-shrink-0">
                  <div className="h-9 w-9 rounded-full flex items-center justify-center text-[12px] font-black text-white"
                    style={{ background: `linear-gradient(135deg, ${p.color}cc, ${p.color}55)` }}>{p.initials}</div>
                  <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 flex items-center justify-center"
                    style={{ background: p.speaking ? "#30D158" : "#FF9F0A", borderColor: "rgba(8,12,26,1)" }}>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-white/85 truncate">
                    {p.name} {p.id === 1 && <span className="text-[9px] text-[#BF5AF2] font-normal">(You)</span>}
                  </p>
                  <p className="text-[9.5px] text-white/35">{p.speaking ? "Speaking..." : p.muted ? "Muted" : "Listening"}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {p.muted ? <MicOff className="h-3.5 w-3.5 text-[#FF3B30]/70" /> : <Mic className="h-3.5 w-3.5 text-white/30" />}
                  {!p.cam && <VideoOff className="h-3.5 w-3.5 text-[#FF9F0A]/70" />}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ══ MEETING NOTES OVERLAY ══ */}
      <AnimatePresence>
        {showNotes && (
          <motion.div
            key="notes"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-12 right-[300px] bottom-0 w-[320px] flex flex-col z-30"
            style={{
              background: "rgba(6,10,24,0.96)",
              backdropFilter: "blur(32px)",
              borderLeft: "1px solid rgba(255,255,255,0.09)",
              borderRight: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b flex-shrink-0"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}>
              <div>
                <h3 className="text-[14px] font-bold text-white/90">Meeting Notes</h3>
                <p className="text-[10px] text-white/40 mt-0.5">Transcript · {ROOM_SUBJECT}</p>
              </div>
              <button onClick={() => setShowNotes(false)}
                className="flex h-7 w-7 items-center justify-center rounded-xl hover:bg-white/10 text-white/40 hover:text-white/70 transition-all">
                <XIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4" style={{ scrollbarWidth: "none" }}>

              {/* Summary */}
              <div className="rounded-2xl p-4 space-y-1"
                style={{ background: "rgba(191,90,242,0.10)", border: "1px solid rgba(191,90,242,0.20)" }}>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#BF5AF2]/70">AI Summary</p>
                <p className="text-[12.5px] text-white/75 leading-relaxed">
                  Students focused on Bab 3–5 Sejarah revision. Discussion centred on essay format
                  and key events (Perlembagaan Malaysia, Peristiwa 13 Mei). Strong engagement from all 5 participants.
                </p>
              </div>

              {/* Action items */}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-white/35 mb-2">Action Items</p>
                <ol className="space-y-2 pl-1">
                  {[
                    { item: "Complete Bab 3 past-year essay questions", who: "All" },
                    { item: "Ahmad to share Perlembagaan notes PDF", who: "Ahmad" },
                    { item: "Nurul to focus on essay format structure", who: "Nurul" },
                    { item: "Next session: Bab 4 (Pembangunan Negara)", who: "Group" },
                    { item: "Review SPM 2022 paper Section B", who: "All" },
                  ].map(({ item, who }, i) => (
                    <li key={i} className="flex items-start gap-3 text-[12px]">
                      <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white"
                        style={{ background: "rgba(191,90,242,0.30)", border: "1px solid rgba(191,90,242,0.40)" }}>
                        {i + 1}
                      </span>
                      <span className="flex-1 text-white/70 leading-snug">{item}</span>
                      <span className="text-[9px] font-semibold rounded-full px-2 py-0.5 flex-shrink-0"
                        style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.40)" }}>
                        {who}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Transcript snippets */}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-white/35 mb-2">Transcript</p>
                <div className="space-y-2.5">
                  {[
                    { name: "Siti",  color: "#5AC8FA", text: "Let's start with Bab 3 — Perlembagaan Malaysia. Who wants to explain the formation process?" },
                    { name: "Haziq", color: "#30D158", text: "I'll go. The constitution was drafted in 1957 with 181 articles and was based on the Federation of Malaya Agreement." },
                    { name: "Nurul", color: "#FF9F0A", text: "Can we also talk about the essay format? I keep losing marks in Section B." },
                    { name: "Ahmad", color: "#BF5AF2", text: "Sure! For SPM Sejarah essays, always start with a strong intro defining the concept, then 3–4 points with evidence." },
                  ].map((t, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <div className="h-5 w-5 rounded-full flex-shrink-0 flex items-center justify-center text-[8px] font-black text-white mt-0.5"
                        style={{ background: `${t.color}55`, border: `1px solid ${t.color}60` }}>
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="text-[9px] font-semibold mb-0.5" style={{ color: t.color }}>{t.name}</p>
                        <p className="text-[11px] text-white/60 leading-snug">{t.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer — participant avatars */}
            <div className="px-5 py-3 flex-shrink-0 border-t"
              style={{ borderColor: "rgba(255,255,255,0.07)" }}>
              <p className="text-[9.5px] text-white/35 mb-2">Session participants</p>
              <div className="flex -space-x-2 hover:space-x-1 transition-all duration-300">
                {PARTICIPANTS.map((p) => (
                  <div key={p.id}
                    className="h-8 w-8 rounded-full flex items-center justify-center text-[10px] font-black text-white ring-2 flex-shrink-0"
                    style={{
                      background: `linear-gradient(135deg,${p.color}cc,${p.color}55)`,
                      ringColor: "rgba(6,10,24,1)",
                      boxShadow: "0 0 0 2px rgba(6,10,24,1)",
                    }}
                    title={p.name}
                  >
                    {p.initials}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
