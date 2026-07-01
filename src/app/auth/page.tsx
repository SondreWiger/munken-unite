"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Mail, Lock, User, Eye, EyeOff } from "lucide-react";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
      if (!name.trim()) {
        setError("Navn er påkrevd");
        setLoading(false);
        return;
      }
      const { error } = await supabase.auth.signUp({
        email, password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: { full_name: name.trim() },
        },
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

  if (message) {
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
          style={{ width: "100%", maxWidth: "28rem", textAlign: "center" }}>
          <div style={{
            width: "4rem", height: "4rem", display: "flex", alignItems: "center",
            justifyContent: "center", margin: "0 auto 2rem",
            background: "var(--navy)",
          }}>
            <Mail size={24} style={{ color: "white" }} />
          </div>
          <h1 style={{
            fontSize: "clamp(2rem, 4vw, 2.5rem)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.03em", marginBottom: "1.5rem",
            color: "var(--navy)", fontFamily: "var(--font-sans), sans-serif",
          }}>Sjekk E-posten Din</h1>
          <div style={{ width: "3rem", height: "3px", background: "var(--red)", margin: "0 auto 2rem" }} />
          <p style={{ fontSize: "0.9375rem", lineHeight: 1.8, color: "var(--grey)", marginBottom: "1rem" }}>
            Vi har sendt en bekreftelseslenke til
          </p>
          <p style={{ fontSize: "0.9375rem", fontWeight: 700, color: "var(--navy)", marginBottom: "3rem" }}>
            {email}
          </p>
          <p style={{ fontSize: "0.8125rem", lineHeight: 1.7, color: "var(--grey)", marginBottom: "3rem" }}>
            Klikk på lenken i e-posten for å bekrefte kontoen din. Sjekk også søppelposten dersom du ikke finner den.
          </p>
          <button onClick={() => { setMessage(""); setEmail(""); setPassword(""); setName(""); setIsSignUp(false); }}
            style={{
              padding: "0.875rem 2rem", fontSize: "0.75rem", fontWeight: 700,
              textTransform: "uppercase", letterSpacing: "0.15em",
              background: "none", color: "var(--navy)", border: "1px solid var(--navy)",
              fontFamily: "var(--font-mono), monospace", cursor: "pointer",
            }}>
            Tilbake til innlogging
          </button>
        </motion.div>
      </div>
    );
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "1rem 1.25rem", fontSize: "1rem",
    outline: "none", background: "var(--cream)",
    border: "1px solid var(--navy)", color: "var(--black)",
  };

  const labelStyle: React.CSSProperties = {
    display: "block", fontSize: "0.75rem", fontWeight: 500, textTransform: "uppercase",
    letterSpacing: "0.1em", marginBottom: "0.75rem", color: "var(--navy)",
    fontFamily: "var(--font-mono), monospace",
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
        style={{ width: "100%", maxWidth: "28rem" }}>

        <div style={{ marginBottom: "3rem", textAlign: "center" }}>
          <div style={{
            width: "3rem", height: "3rem", display: "flex", alignItems: "center",
            justifyContent: "center", color: "white", fontWeight: 900, fontSize: "1rem",
            background: "var(--red)", margin: "0 auto 1.5rem",
          }}>M</div>
          <h1 style={{
            fontSize: "clamp(2rem, 4vw, 2.5rem)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.03em", marginBottom: "1rem",
            color: "var(--navy)", fontFamily: "var(--font-sans), sans-serif",
          }}>
            {isSignUp ? "Bli Med" : "Logg Inn"}
          </h1>
          <p style={{ fontSize: "0.875rem", lineHeight: 1.6, color: "var(--grey)" }}>
            {isSignUp
              ? "Opprett konto for å signere manifestet"
              : "Logg inn for å signere og dele dine tanker"}
          </p>
        </div>

        <div style={{ padding: "clamp(2rem, 4vw, 3rem)", background: "var(--white)", border: "1px solid var(--navy)" }}>
          <form onSubmit={handleAuth} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <AnimatePresence mode="wait">
              {isSignUp && (
                <motion.div key="name"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ overflow: "hidden" }}>
                  <label style={labelStyle}>Fullt Navn</label>
                  <div style={{ position: "relative" }}>
                    <User size={16} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--grey)" }} />
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                      placeholder="Ola Nordmann" required={isSignUp}
                      style={{ ...inputStyle, paddingLeft: "2.75rem" }} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label style={labelStyle}>E-post</label>
              <div style={{ position: "relative" }}>
                <Mail size={16} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--grey)" }} />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="din@epost.no" required
                  style={{ ...inputStyle, paddingLeft: "2.75rem" }} />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Passord</label>
              <div style={{ position: "relative" }}>
                <Lock size={16} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--grey)" }} />
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minst 6 tegn" required minLength={6}
                  style={{ ...inputStyle, paddingLeft: "2.75rem", paddingRight: "2.75rem" }} />
                <button type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: "absolute", right: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--grey)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                style={{ padding: "0.875rem 1rem", fontSize: "0.8125rem", background: "rgba(192, 57, 43, 0.08)", border: "1px solid rgba(192, 57, 43, 0.25)", color: "var(--red)" }}>
                {error}
              </motion.div>
            )}

            <button type="submit" disabled={loading}
              style={{
                width: "100%", padding: "1rem", fontSize: "0.875rem", fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.15em",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem",
                background: "var(--red)", color: "var(--cream)",
                fontFamily: "var(--font-mono), monospace", border: "none", cursor: "pointer",
                opacity: loading ? 0.5 : 1, marginTop: "0.5rem",
              }}>
              {loading ? (
                <div style={{ width: "1rem", height: "1rem", borderWidth: "2px", borderStyle: "solid", borderColor: "rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.6s linear infinite" }} />
              ) : (<>{isSignUp ? "Opprett Konto" : "Logg Inn"} <span>→</span></>)}
            </button>
          </form>

          <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid var(--grey-light)", textAlign: "center" }}>
            <button onClick={() => { setIsSignUp(!isSignUp); setError(""); setMessage(""); setPassword(""); }}
              style={{
                fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em",
                color: "var(--navy)", fontFamily: "var(--font-mono), monospace",
                background: "none", border: "none", cursor: "pointer",
              }}>
              {isSignUp ? "Har du allerede konto? Logg inn" : "Har du ikke konto? Bli med"}
            </button>
          </div>
        </div>

        {isSignUp && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ marginTop: "1.5rem", fontSize: "0.75rem", lineHeight: 1.6, color: "var(--grey)", textAlign: "center" }}>
            Navnet ditt vises når du signerer manifestet.
          </motion.p>
        )}
      </motion.div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
