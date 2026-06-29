"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();
  const supabase = createClient();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(""); setMessage("");
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({
        email, password, options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) setError(error.message);
      else setMessage("Sjekk e-posten din for bekreftelseslenken!");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError(error.message);
      else { router.push("/"); router.refresh(); }
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "clamp(2rem, 8vw, 8rem)", background: "var(--cream)",
    }}>
      <button onClick={() => router.push("/")}
        style={{
          position: "fixed", top: "2rem", left: "clamp(2rem, 8vw, 8rem)",
          display: "flex", alignItems: "center", gap: "0.5rem",
          fontSize: "0.75rem", fontWeight: 500, textTransform: "uppercase",
          letterSpacing: "0.15em", color: "var(--navy)",
          fontFamily: "var(--font-mono), monospace", background: "none", border: "none", cursor: "pointer",
        }}>
        <ArrowLeft size={12} /> Tilbake
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        style={{ width: "100%", maxWidth: "32rem" }}>

        <div style={{ marginBottom: "5rem" }}>
          <span style={{
            fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem",
            letterSpacing: "0.1em", color: "var(--red)", border: "1px solid var(--red)",
            padding: "3px 8px", display: "inline-block", marginBottom: "2rem",
          }}>Auth</span>
          <h1 style={{
            fontSize: "clamp(2.5rem, 5vw, 3.5rem)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.03em", marginBottom: "2rem",
            color: "var(--navy)", fontFamily: "var(--font-sans), sans-serif",
          }}>
            {isSignUp ? "Bli Med" : "Velkommen Tilbake"}
          </h1>
          <div style={{ width: "3rem", height: "3px", background: "var(--red)", marginBottom: "2rem" }} />
          <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "var(--grey)" }}>
            {isSignUp ? "Opprett konto for å signere manifestet" : "Logg inn for å legge til din stemme"}
          </p>
        </div>

        <div style={{ padding: "clamp(2rem, 4vw, 3.5rem)", background: "var(--white)", border: "1px solid var(--navy)" }}>
          <form onSubmit={handleAuth} style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            <div>
              <label style={{
                display: "block", fontSize: "0.75rem", fontWeight: 500, textTransform: "uppercase",
                letterSpacing: "0.1em", marginBottom: "1rem", color: "var(--navy)",
                fontFamily: "var(--font-mono), monospace",
              }}>E-post</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="din@epost.no" required
                style={{
                  width: "100%", padding: "1rem 1.25rem", fontSize: "1rem",
                  outline: "none", background: "var(--cream)",
                  border: "1px solid var(--navy)", color: "var(--black)",
                }} />
            </div>
            <div>
              <label style={{
                display: "block", fontSize: "0.75rem", fontWeight: 500, textTransform: "uppercase",
                letterSpacing: "0.1em", marginBottom: "1rem", color: "var(--navy)",
                fontFamily: "var(--font-mono), monospace",
              }}>Passord</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Ditt passord" required minLength={6}
                style={{
                  width: "100%", padding: "1rem 1.25rem", fontSize: "1rem",
                  outline: "none", background: "var(--cream)",
                  border: "1px solid var(--navy)", color: "var(--black)",
                }} />
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                style={{ padding: "1rem 1.25rem", fontSize: "0.875rem", background: "rgba(192, 57, 43, 0.1)", border: "1px solid rgba(192, 57, 43, 0.3)", color: "var(--red)" }}>
                {error}
              </motion.div>
            )}
            {message && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                style={{ padding: "1rem 1.25rem", fontSize: "0.875rem", background: "rgba(10, 30, 61, 0.05)", border: "1px solid rgba(10, 30, 61, 0.2)", color: "var(--navy)" }}>
                {message}
              </motion.div>
            )}

            <button type="submit" disabled={loading}
              style={{
                width: "100%", padding: "1rem", fontSize: "0.875rem", fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.15em",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem",
                background: "var(--red)", color: "var(--cream)",
                fontFamily: "var(--font-mono), monospace", border: "none", cursor: "pointer",
                opacity: loading ? 0.5 : 1,
              }}>
              {loading ? (
                <div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: "rgba(255,255,255,0.3)", borderTopColor: "white" }} />
              ) : (<>{isSignUp ? "Opprett Konto" : "Logg Inn"} <span>→</span></>)}
            </button>
          </form>

          <div style={{ marginTop: "3.5rem", paddingTop: "3rem", borderTop: "1px solid var(--grey-light)" }}>
            <button onClick={() => { setIsSignUp(!isSignUp); setError(""); setMessage(""); }}
              style={{
                fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em",
                color: "var(--navy)", fontFamily: "var(--font-mono), monospace",
                background: "none", border: "none", cursor: "pointer",
              }}>
              {isSignUp ? "Har du allerede konto? Logg inn" : "Har du ikke konto? Bli med"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
