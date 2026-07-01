"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { PenLine, Send, X, CheckCircle, ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import React from "react";
import type { MasterDoc, Signature } from "@/lib/types";

const SIGNATURE_THRESHOLD = 25;

export default function ManifestoPage() {
  const { user } = useAuth();
  const [doc, setDoc] = useState<MasterDoc | null>(null);
  const [signatures, setSignatures] = useState<Signature[]>([]);
  const [showSignModal, setShowSignModal] = useState(false);
  const [signMessage, setSignMessage] = useState("");
  const [signing, setSigning] = useState(false);
  const [signed, setSigned] = useState(false);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const [docRes, sigRes] = await Promise.all([
        supabase.from("master_doc").select("*").single(),
        supabase.from("signatures").select("*").order("signed_at", { ascending: false }),
      ]);
      if (docRes.data) setDoc(docRes.data);
      if (sigRes.data) setSignatures(sigRes.data);
      if (user && sigRes.data) {
        setSigned(sigRes.data.some((s: Signature) => s.user_id === user.id));
      }
      setLoading(false);
    };
    fetchData();
  }, [supabase, user]);

  const handleSign = async () => {
    if (!user) { router.push("/auth"); return; }
    setSigning(true);
    const displayName = user.user_metadata?.full_name || user.email?.split("@")[0] || "Anonym";
    const { error } = await supabase.from("signatures").insert({
      user_id: user.id, display_name: displayName, message: signMessage,
    });
    if (!error) {
      setSigned(true); setShowSignModal(false); setSignMessage("");
      const { data } = await supabase.from("signatures").select("*").order("signed_at", { ascending: false });
      if (data) setSignatures(data);
    }
    setSigning(false);
  };

  const progress = Math.min((signatures.length / SIGNATURE_THRESHOLD) * 100, 100);
  const reached = signatures.length >= SIGNATURE_THRESHOLD;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--cream)" }}>
        <div className="w-8 h-8 border-2 rounded-full animate-spin" style={{ borderColor: "var(--cream-dark)", borderTopColor: "var(--red)" }} />
      </div>
    );
  }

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
          }}>01</span>
          <h1 style={{
            fontSize: "clamp(3rem, 10vw, 8rem)", fontWeight: 900, lineHeight: 0.82,
            letterSpacing: "-0.05em", color: "var(--navy)",
            fontFamily: "var(--font-sans), sans-serif", marginBottom: "3rem",
          }}>
            {doc?.title || (
              <>NÅR<br />SCENEN<br /><span style={{ color: "var(--red)" }}>MISTER<br />MAGIEN</span></>
            )}
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <div style={{ width: "4rem", height: "3px", background: "var(--red)" }} />
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--red)" }}>
              Ungdommen Ved Teaterhuset Munken
            </span>
          </div>
        </div>
      </section>

      {/* DOCUMENT + SIGN */}
      <section style={{ padding: "0 clamp(2rem, 8vw, 8rem) clamp(4rem, 10vw, 10rem)" }}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12" style={{ gap: "clamp(3rem, 6vw, 6rem)" }}>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-8">
              <span style={{
                fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem",
                letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--grey)",
                display: "block", marginBottom: "1.5rem",
              }}>Dokument</span>
              <h2 style={{
                fontSize: "1.5rem", fontWeight: 900, textTransform: "uppercase",
                letterSpacing: "-0.02em", color: "var(--navy)",
                fontFamily: "var(--font-sans), sans-serif", marginBottom: "2rem",
              }}>
                Fullt<br />Manifest
              </h2>
              <p style={{ fontSize: "0.875rem", lineHeight: 2, color: "var(--grey)", marginBottom: "3rem" }}>
                Les hele dokumentet skrevet av Sondre Wiger på vegne av Teaterhuset Munkens ungdom.
              </p>

              {/* Progress bar */}
              <div style={{ marginBottom: "2rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--grey)" }}>
                    Fremskritt
                  </span>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", letterSpacing: "0.1em", color: "var(--navy)", fontWeight: 700 }}>
                    {signatures.length} / {SIGNATURE_THRESHOLD}
                  </span>
                </div>
                <div style={{ width: "100%", height: "4px", background: "var(--cream-dark)" }}>
                  <div style={{ width: `${progress}%`, height: "100%", background: reached ? "var(--red)" : "var(--navy)", transition: "width 0.5s ease" }} />
                </div>
                {!reached && (
                  <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", letterSpacing: "0.05em", color: "var(--grey)", marginTop: "0.75rem" }}>
                    {SIGNATURE_THRESHOLD - signatures.length} signaturer til
                  </p>
                )}
                {reached && (
                  <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", letterSpacing: "0.05em", color: "var(--red)", marginTop: "0.75rem", fontWeight: 700 }}>
                    Målet er nådd!
                  </p>
                )}
              </div>

              {/* Sign button */}
              {signed ? (
                <div style={{
                  display: "flex", alignItems: "center", gap: "0.75rem", padding: "1.25rem",
                  background: "var(--cream-dark)", border: "1px solid var(--navy)", marginBottom: "3rem",
                }}>
                  <CheckCircle size={16} style={{ color: "var(--red)" }} />
                  <span style={{ fontWeight: 700, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--navy)" }}>Signert</span>
                </div>
              ) : (
                <button onClick={() => { user ? setShowSignModal(true) : router.push("/auth"); }}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem",
                    padding: "1.5rem", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase",
                    letterSpacing: "0.15em", background: "var(--red)", color: "var(--cream)",
                    fontFamily: "var(--font-mono), monospace", border: "none", cursor: "pointer", marginBottom: "3rem",
                  }}>
                  <PenLine size={16} />
                  {user ? "Signer Manifestet" : "Logg Inn For Å Signere"}
                </button>
              )}

              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", paddingTop: "2.5rem", borderTop: "1px solid var(--navy)" }}>
                <div className="text-center">
                  <div style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--red)", fontFamily: "var(--font-mono), monospace" }}>{signatures.length}</div>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--grey)" }}>Signaturer</span>
                </div>
                <div style={{ height: "2.5rem", width: "1px", background: "var(--grey-light)" }} />
                <div className="text-center">
                  <div style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--navy)", fontFamily: "var(--font-mono), monospace" }}>5</div>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--grey)" }}>Krav</span>
                </div>
              </div>
            </div>
          </div>

          {/* Document */}
          <div className="lg:col-span-8">
            <div style={{ padding: "clamp(2.5rem, 5vw, 5rem)", background: "var(--white)", border: "1px solid var(--navy)" }}>
              <ReactMarkdown
                components={{
                  h2: ({ children }) => (
                    <div style={{ marginTop: "6rem", marginBottom: "3rem" }}>
                      <div style={{ width: "2.5rem", height: "3px", background: "var(--red)", marginBottom: "2rem" }} />
                      <h2 style={{
                        fontSize: "1.75rem", fontWeight: 900, textTransform: "uppercase",
                        letterSpacing: "-0.02em", color: "var(--navy)",
                        fontFamily: "var(--font-sans), sans-serif",
                      }}>
                        {children}
                      </h2>
                    </div>
                  ),
                  h3: ({ children }) => (
                    <h3 style={{
                      fontSize: "1rem", fontWeight: 700, marginTop: "4rem", marginBottom: "1.5rem",
                      textTransform: "uppercase", letterSpacing: "0.05em",
                      color: "var(--red)", fontFamily: "var(--font-mono), monospace",
                    }}>
                      {children}
                    </h3>
                  ),
                  p: ({ children }) => (
                    <p style={{ lineHeight: 2.2, marginBottom: "2.5rem", fontSize: "1rem", color: "var(--black)" }}>{children}</p>
                  ),
                  strong: ({ children }) => (
                    <strong style={{ fontWeight: 700, color: "var(--navy)" }}>{children}</strong>
                  ),
                  ol: ({ children }) => {
                    let idx = 0;
                    const elements = React.Children.toArray(children).filter(React.isValidElement);
                    return (
                      <ol style={{
                        marginTop: "4rem", marginBottom: "4rem",
                        paddingLeft: 0, listStyle: "none",
                      }}>
                        {elements.map((child) => {
                          idx++;
                          const el = child as React.ReactElement<{ children?: React.ReactNode }>;
                          return (
                            <li key={idx} style={{
                              display: "flex", alignItems: "flex-start", gap: "1.5rem",
                              marginBottom: "2rem", listStyle: "none",
                            }}>
                              <span style={{
                                flexShrink: 0, width: "2.5rem", height: "2.5rem",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                fontSize: "0.75rem", fontWeight: 900, color: "white",
                                background: "var(--red)", fontFamily: "var(--font-mono), monospace",
                              }}>{idx}</span>
                              <div style={{ lineHeight: 2.2, color: "var(--black)" }}>
                                {el.props.children}
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    );
                  },
                  hr: () => (
                    <div style={{ marginTop: "5rem", marginBottom: "5rem", height: "1px", background: "var(--grey-light)" }} />
                  ),
                  blockquote: ({ children }) => (
                    <blockquote style={{
                      marginTop: "4rem", marginBottom: "4rem", paddingLeft: "2rem",
                      borderLeft: "2px solid var(--red)", fontStyle: "italic",
                      fontSize: "1.125rem", lineHeight: 2.2, color: "var(--navy)",
                    }}>
                      {children}
                    </blockquote>
                  ),
                  em: ({ children }) => (
                    <em style={{ fontStyle: "italic", color: "var(--grey)" }}>{children}</em>
                  ),
                }}
              >
                {doc?.content || ""}
              </ReactMarkdown>
            </div>

            {/* Signatures */}
            <div style={{ marginTop: "clamp(4rem, 8vw, 8rem)" }}>
              <h3 style={{
                fontSize: "0.875rem", fontWeight: 900, textTransform: "uppercase",
                letterSpacing: "0.1em", color: "var(--navy)", marginBottom: "3rem",
              }}>Signaturer</h3>

              {signatures.length === 0 ? (
                <div style={{ padding: "6rem 0", textAlign: "center" }}>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--grey)" }}>
                    Ingen signaturer ennå
                  </span>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                  {signatures.map((sig, i) => (
                    <motion.div key={sig.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      style={{
                        padding: "clamp(2rem, 3vw, 3rem)",
                        background: "var(--white)",
                        border: "1px solid var(--navy)",
                        position: "relative",
                        overflow: "hidden",
                      }}>
                      {/* Decorative number */}
                      <span style={{
                        position: "absolute", top: "1rem", right: "1.5rem",
                        fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem",
                        letterSpacing: "0.1em", color: "var(--grey-light)",
                      }}>
                        #{String(i + 1).padStart(2, "0")}
                      </span>

                      {/* Signature name - large cursive, faded */}
                      <div style={{
                        fontFamily: "var(--font-caveat), cursive",
                        fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                        fontWeight: 700,
                        lineHeight: 1,
                        color: "var(--navy)",
                        opacity: 0.15,
                        marginBottom: "1rem",
                        transform: "rotate(-2deg)",
                      }}>
                        {sig.display_name}
                      </div>

                      {/* Printed name + date */}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: sig.message ? "1rem" : 0 }}>
                        <span style={{ fontWeight: 700, fontSize: "0.875rem", color: "var(--navy)" }}>
                          {sig.display_name}
                        </span>
                        <span style={{ fontSize: "0.75rem", color: "var(--grey)", fontFamily: "var(--font-mono), monospace" }}>
                          {new Date(sig.signed_at).toLocaleDateString("nb-NO", { day: "numeric", month: "short", year: "numeric" })}
                        </span>
                      </div>

                      {sig.message && (
                        <p style={{ fontSize: "0.875rem", fontStyle: "italic", lineHeight: 1.8, color: "var(--grey)", margin: 0 }}>
                          &ldquo;{sig.message}&rdquo;
                        </p>
                      )}

                      {/* Thin red accent line at bottom */}
                      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "2px", background: "var(--red)", opacity: 0.3 }} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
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

      {/* SIGN MODAL */}
      <AnimatePresence>
        {showSignModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{
              position: "fixed", inset: 0, zIndex: 50,
              display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem",
              background: "rgba(10, 30, 61, 0.6)", backdropFilter: "blur(4px)",
            }}
            onClick={() => setShowSignModal(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%", maxWidth: "32rem", padding: "clamp(2rem, 4vw, 3.5rem)",
                background: "var(--white)", border: "2px solid var(--navy)",
              }}>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "3.5rem" }}>
                <div>
                  <span style={{
                    fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem",
                    letterSpacing: "0.1em", color: "var(--red)", border: "1px solid var(--red)",
                    padding: "3px 8px", display: "inline-block", marginBottom: "0.75rem",
                  }}>Signatur</span>
                  <h3 style={{
                    fontSize: "1.5rem", fontWeight: 900, textTransform: "uppercase",
                    letterSpacing: "-0.02em", color: "var(--navy)",
                  }}>Legg Til Din Signatur</h3>
                </div>
                <button onClick={() => setShowSignModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--navy)", padding: "0.5rem" }}>
                  <X size={20} />
                </button>
              </div>

              <p style={{ fontSize: "0.875rem", marginBottom: "2.5rem", color: "var(--grey)" }}>
                Signerer som <span style={{ fontWeight: 700, color: "var(--navy)" }}>{user?.user_metadata?.full_name || user?.email?.split("@")[0]}</span>
              </p>

              <div style={{ marginBottom: "2.5rem" }}>
                <label style={{
                  display: "block", fontSize: "0.75rem", fontWeight: 500, textTransform: "uppercase",
                  letterSpacing: "0.1em", marginBottom: "1rem", color: "var(--navy)",
                  fontFamily: "var(--font-mono), monospace",
                }}>
                  Din melding (valgfritt)
                </label>
                <textarea value={signMessage} onChange={(e) => setSignMessage(e.target.value)}
                  placeholder="Hvorfor signer du?" rows={4}
                  style={{
                    width: "100%", padding: "1rem 1.25rem", fontSize: "0.875rem",
                    resize: "none", outline: "none",
                    background: "var(--cream)", border: "1px solid var(--navy)", color: "var(--black)",
                  }} />
              </div>

              <button onClick={handleSign} disabled={signing}
                style={{
                  width: "100%", padding: "1.25rem", fontSize: "0.875rem", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.15em",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem",
                  background: "var(--red)", color: "var(--cream)",
                  fontFamily: "var(--font-mono), monospace", border: "none", cursor: "pointer",
                  opacity: signing ? 0.5 : 1,
                }}>
                {signing ? (
                  <div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: "rgba(255,255,255,0.3)", borderTopColor: "white" }} />
                ) : (<><Send size={16} /> Signer Nå</>)}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
