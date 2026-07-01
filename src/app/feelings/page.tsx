"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowLeft, Send, Trash2 } from "lucide-react";
import type { Feeling } from "@/lib/types";

const EMOJI_OPTIONS = [
  { emoji: "✊", label: "Solidaritet" }, { emoji: "🎭", label: "Teater" },
  { emoji: "🔥", label: "Brann" }, { emoji: "💔", label: "Hjertesorg" },
  { emoji: "🎵", label: "Musikk" }, { emoji: "⭐", label: "Håp" },
  { emoji: "☕", label: "Tankefull" }, { emoji: "❤️", label: "Kjærlighet" },
];

const COLOR_OPTIONS = [
  { bg: "#c0392b" }, { bg: "#0a1e3d" }, { bg: "#1a3a6b" }, { bg: "#2c3e50" },
  { bg: "#7f8c8d" }, { bg: "#8e44ad" }, { bg: "#16a085" }, { bg: "#d35400" },
];

export default function FeelingsPage() {
  const { user } = useAuth();
  const [feelings, setFeelings] = useState<Feeling[]>([]);
  const [content, setContent] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState("✊");
  const [selectedColor, setSelectedColor] = useState("#c0392b");
  const [posting, setPosting] = useState(false);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const fetchFeelings = async () => {
      const { data } = await supabase.from("feelings").select("*").order("created_at", { ascending: false });
      if (data) setFeelings(data);
      setLoading(false);
    };
    fetchFeelings();
  }, [supabase]);

  const handlePost = async () => {
    if (!user || !content.trim()) return;
    setPosting(true);
    const displayName = user.user_metadata?.full_name || user.email?.split("@")[0] || "Anonym";
    const { error } = await supabase.from("feelings").insert({
      user_id: user.id, author_name: displayName, emoji: selectedEmoji, content: content.trim(), color: selectedColor,
    });
    if (!error) {
      setContent("");
      const { data } = await supabase.from("feelings").select("*").order("created_at", { ascending: false });
      if (data) setFeelings(data);
    }
    setPosting(false);
  };

  const handleDelete = async (id: string) => {
    await supabase.from("feelings").delete().eq("id", id);
    setFeelings((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>

      {/* Back */}
      <div style={{ padding: "2rem clamp(2rem, 8vw, 8rem)", paddingTop: "6rem" }}>
        <button onClick={() => router.push("/")}
          style={{
            display: "flex", alignItems: "center", gap: "0.5rem",
            fontSize: "0.75rem", fontWeight: 500, textTransform: "uppercase",
            letterSpacing: "0.15em", color: "var(--navy)",
            fontFamily: "var(--font-mono), monospace", background: "none", border: "none", cursor: "pointer",
          }}>
          <ArrowLeft size={12} /> Hovedside
        </button>
      </div>

      {/* HERO */}
      <section style={{ padding: "0 clamp(2rem, 8vw, 8rem) clamp(4rem, 8vw, 8rem)" }}>
        <div className="max-w-[1200px] mx-auto">
          <span style={{
            fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem",
            letterSpacing: "0.1em", color: "var(--red)", border: "1px solid var(--red)",
            padding: "3px 8px", display: "inline-block", marginBottom: "2rem",
          }}>03</span>
          <h1 style={{
            fontSize: "clamp(3.5rem, 12vw, 10rem)", fontWeight: 900, lineHeight: 0.82,
            letterSpacing: "-0.05em", color: "var(--navy)",
            fontFamily: "var(--font-sans), sans-serif", marginBottom: "3rem",
          }}>
            HVA FØLER<br /><span style={{ color: "var(--red)" }}>DU?</span>
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <div style={{ width: "4rem", height: "3px", background: "var(--red)" }} />
            <p style={{ fontSize: "0.875rem", maxWidth: "30rem", lineHeight: 1.6, color: "var(--grey)" }}>
              Del tankene dine, frustrasjonene, håpene og drømmene dine. Dette er vårt rom.
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section style={{ padding: "0 clamp(2rem, 8vw, 8rem) clamp(4rem, 10vw, 10rem)" }}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12" style={{ gap: "clamp(3rem, 6vw, 6rem)" }}>

          {/* Form */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-8">
              <span style={{
                fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem",
                letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--grey)",
                display: "block", marginBottom: "1.5rem",
              }}>Ditt Innlegg</span>
              <h2 style={{
                fontSize: "1.5rem", fontWeight: 900, textTransform: "uppercase",
                letterSpacing: "-0.02em", color: "var(--navy)",
                fontFamily: "var(--font-sans), sans-serif", marginBottom: "2.5rem",
              }}>
                Del Din<br />Stemme
              </h2>

              {user ? (
                <div style={{ padding: "clamp(2rem, 3vw, 2.5rem)", background: "var(--white)", border: "1px solid var(--navy)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "2rem" }}>
                    <span style={{ fontSize: "1.5rem" }}>{selectedEmoji}</span>
                    <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--grey)", fontFamily: "var(--font-mono), monospace" }}>
                      Som <span style={{ fontWeight: 700, color: "var(--navy)" }}>{user.user_metadata?.full_name || user.email?.split("@")[0]}</span>
                    </span>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
                    {EMOJI_OPTIONS.map((opt) => (
                      <button key={opt.emoji} onClick={() => setSelectedEmoji(opt.emoji)}
                        style={{
                          display: "flex", alignItems: "center", gap: "0.375rem",
                          padding: "0.375rem 0.75rem", fontSize: "0.75rem", textTransform: "uppercase",
                          letterSpacing: "0.05em", cursor: "pointer",
                          background: selectedEmoji === opt.emoji ? "var(--navy)" : "var(--cream)",
                          color: selectedEmoji === opt.emoji ? "var(--cream)" : "var(--navy)",
                          border: `1px solid ${selectedEmoji === opt.emoji ? "var(--navy)" : "var(--grey-light)"}`,
                          fontFamily: "var(--font-mono), monospace",
                        }}>
                        <span>{opt.emoji}</span>
                        <span className="hidden sm:inline">{opt.label}</span>
                      </button>
                    ))}
                  </div>

                  <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }}>
                    {COLOR_OPTIONS.map((opt) => (
                      <button key={opt.bg} onClick={() => setSelectedColor(opt.bg)}
                        style={{
                          width: "1.75rem", height: "1.75rem", cursor: "pointer",
                          background: opt.bg, outline: selectedColor === opt.bg ? "2px solid var(--navy)" : "none",
                          outlineOffset: "3px", border: "none",
                        }} />
                    ))}
                  </div>

                  <textarea value={content} onChange={(e) => setContent(e.target.value)}
                    placeholder="Hva har du på hjertet?" rows={4}
                    style={{
                      width: "100%", padding: "1rem 1.25rem", fontSize: "0.875rem",
                      resize: "none", outline: "none", marginBottom: "2rem",
                      background: "var(--cream)", border: "1px solid var(--navy)", color: "var(--black)",
                    }} />

                  <button onClick={handlePost} disabled={posting || !content.trim()}
                    style={{
                      width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem",
                      padding: "1rem", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase",
                      letterSpacing: "0.15em", background: "var(--red)", color: "var(--cream)",
                      fontFamily: "var(--font-mono), monospace", border: "none", cursor: "pointer",
                      opacity: posting || !content.trim() ? 0.5 : 1,
                    }}>
                    {posting ? (
                      <div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: "rgba(255,255,255,0.3)", borderTopColor: "white" }} />
                    ) : (<><Send size={16} /> Del</>)}
                  </button>
                </div>
              ) : (
                <div style={{ padding: "3rem", textAlign: "center", background: "var(--white)", border: "1px solid var(--navy)" }}>
                  <p style={{ fontSize: "0.875rem", marginBottom: "2rem", color: "var(--grey)" }}>Logg inn for å dele følelsene dine</p>
                  <button onClick={() => router.push("/auth")}
                    style={{
                      padding: "0.75rem 2rem", fontSize: "0.75rem", fontWeight: 700,
                      textTransform: "uppercase", letterSpacing: "0.15em", color: "white",
                      background: "var(--navy)", fontFamily: "var(--font-mono), monospace",
                      border: "none", cursor: "pointer",
                    }}>Logg Inn</button>
                </div>
              )}
            </div>
          </div>

          {/* Feelings */}
          <div className="lg:col-span-7">
            <h3 style={{
              fontSize: "0.875rem", fontWeight: 900, textTransform: "uppercase",
              letterSpacing: "0.1em", color: "var(--navy)", marginBottom: "3rem",
            }}>Fellesskapets Stemmer</h3>

            {loading ? (
              <div style={{ padding: "8rem 0", textAlign: "center" }}>
                <div className="w-8 h-8 border-2 rounded-full animate-spin" style={{ borderColor: "var(--cream-dark)", borderTopColor: "var(--red)" }} />
              </div>
            ) : feelings.length === 0 ? (
              <div style={{ padding: "8rem 0", textAlign: "center" }}>
                <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--grey)" }}>
                  Ingen følelser delt ennå. Bli den første!
                </span>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column" }}>
                <AnimatePresence>
                  {feelings.map((feeling) => (
                    <motion.div key={feeling.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      style={{
                        padding: "clamp(2rem, 3vw, 2.5rem)",
                        borderBottom: "1px solid var(--navy)",
                        position: "relative",
                      }}>
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                          <span style={{ fontSize: "1.25rem" }}>{feeling.emoji}</span>
                          <div>
                            <span style={{ fontWeight: 700, fontSize: "0.875rem", color: "var(--navy)" }}>{feeling.author_name}</span>
                            <div style={{ fontSize: "0.75rem", color: "var(--grey)", fontFamily: "var(--font-mono), monospace" }}>
                              {new Date(feeling.created_at).toLocaleDateString("nb-NO", { day: "numeric", month: "short" })}
                            </div>
                          </div>
                        </div>
                        {user?.id === feeling.user_id && (
                          <button onClick={() => handleDelete(feeling.id)}
                            style={{ padding: "0.5rem", opacity: 0, transition: "opacity 0.2s", color: "var(--grey)", background: "none", border: "none", cursor: "pointer" }}
                            className="group-hover:opacity-100"
                            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                            onMouseLeave={(e) => (e.currentTarget.style.opacity = "0")}>
                            <Trash2 size={12} />
                          </button>
                        )}
                      </div>
                      <p style={{ fontSize: "0.875rem", lineHeight: 2, color: "var(--black)" }}>{feeling.content}</p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid var(--navy)", background: "var(--cream-dark)",
      }}>
        <div className="max-w-[1200px] mx-auto" style={{ padding: "clamp(3rem, 6vw, 5rem) clamp(2rem, 8vw, 8rem)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "clamp(2rem, 4vw, 4rem)", marginBottom: "clamp(2rem, 4vw, 4rem)" }}>
            <div>
              <div style={{ width: "2rem", height: "2rem", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--red)", color: "var(--cream)", fontWeight: 900, fontSize: "0.75rem", marginBottom: "1.5rem" }}>M</div>
              <p style={{ fontSize: "0.8125rem", lineHeight: 1.7, color: "var(--grey)", maxWidth: "16rem" }}>
                Munken Unite er en plattform for Teaterhuset Munken's ungdom. Vi kjemper for vårt teater.
              </p>
            </div>
            <div>
              <h4 style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--navy)", marginBottom: "1.5rem" }}>Navigasjon</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <Link href="/" style={{ fontSize: "0.8125rem", color: "var(--grey)", textDecoration: "none" }}>Hjem</Link>
                <Link href="/manifesto" style={{ fontSize: "0.8125rem", color: "var(--grey)", textDecoration: "none" }}>Manifest</Link>
                <Link href="/feelings" style={{ fontSize: "0.8125rem", color: "var(--grey)", textDecoration: "none" }}>Følelser</Link>
                <Link href="/auth" style={{ fontSize: "0.8125rem", color: "var(--grey)", textDecoration: "none" }}>Logg Inn</Link>
              </div>
            </div>
            <div>
              <h4 style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--navy)", marginBottom: "1.5rem" }}>Lenker</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <a href="https://teaterhusetmunken.no/" target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.8125rem", color: "var(--grey)", textDecoration: "none" }}>Teaterhuset Munken ↗</a>
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid var(--navy)", paddingTop: "1.5rem", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
            <div style={{ display: "flex", gap: "2rem" }}>
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--grey)" }}>Munken Unite</span>
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--red)" }}>MMXXV</span>
            </div>
            <a href="https://northem.group" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--grey)", textDecoration: "none" }}>
              Utviklet av og med <span style={{ color: "var(--navy)", fontWeight: 700 }}>Northem</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
