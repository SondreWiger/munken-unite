"use client";

import { useAuth } from "@/lib/auth-context";
import { createClient } from "@/lib/supabase/client";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { LogOut, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
    setMobileOpen(false);
  };

  if (pathname === "/auth") return null;

  const navLink = (active: boolean): React.CSSProperties => ({
    fontSize: "0.75rem",
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.15em",
    color: active ? "var(--red)" : "var(--navy)",
    fontFamily: "var(--font-mono), monospace",
    textDecoration: "none",
  });

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: "var(--cream)", borderBottom: "1px solid var(--navy)",
      }}>
        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          padding: "0 clamp(2rem, 8vw, 8rem)",
          height: "4rem", display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}
            onClick={() => setMobileOpen(false)}>
            <div style={{
              width: "2rem", height: "2rem", display: "flex", alignItems: "center",
              justifyContent: "center", color: "white", fontWeight: 900, fontSize: "0.75rem",
              background: "var(--red)", flexShrink: 0,
            }}>M</div>
            <span style={{
              fontWeight: 900, fontSize: "0.875rem", letterSpacing: "0.2em",
              textTransform: "uppercase", color: "var(--navy)",
              display: isDesktop ? "block" : "none",
            }}>Munken</span>
          </Link>

          {/* Desktop links */}
          {isDesktop && (
            <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
              <Link href="/manifesto" style={navLink(pathname === "/manifesto")}>Manifest</Link>
              <Link href="/feelings" style={navLink(pathname === "/feelings")}>Fellesskap</Link>
            </div>
          )}

          {/* Desktop auth */}
          {isDesktop && (
            <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
              {!loading && (
                user ? (
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <span style={{ fontSize: "0.75rem", color: "var(--grey)", fontFamily: "var(--font-mono), monospace" }}>
                      {user.user_metadata?.full_name || user.email?.split("@")[0]}
                    </span>
                    <button onClick={handleSignOut}
                      style={{ padding: "0.375rem", color: "var(--navy)", background: "none", border: "none", cursor: "pointer" }}
                      title="Logg ut">
                      <LogOut size={16} />
                    </button>
                  </div>
                ) : (
                  <Link href="/auth" style={{
                    padding: "0.5rem 1.25rem", fontSize: "0.75rem", fontWeight: 700,
                    textTransform: "uppercase", letterSpacing: "0.15em", color: "white",
                    background: "var(--navy)", fontFamily: "var(--font-mono), monospace",
                    textDecoration: "none",
                  }}>Logg inn</Link>
                )
              )}
            </div>
          )}

          {/* Mobile hamburger */}
          {!isDesktop && (
            <button style={{ padding: "0.5rem", color: "var(--navy)", background: "none", border: "none", cursor: "pointer" }}
              onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && !isDesktop && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 40,
          background: "var(--cream)", padding: "clamp(2rem, 8vw, 8rem)",
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <Link href="/manifesto"
              style={{ fontSize: "1.25rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", ...navLink(pathname === "/manifesto"), textDecoration: "none" }}
              onClick={() => setMobileOpen(false)}>Manifest</Link>
            <Link href="/feelings"
              style={{ fontSize: "1.25rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", ...navLink(pathname === "/feelings"), textDecoration: "none" }}
              onClick={() => setMobileOpen(false)}>Fellesskap</Link>
            <div style={{ height: "1px", background: "var(--navy)" }} />
            {!loading && (
              user ? (
                <>
                  <span style={{ fontSize: "0.875rem", color: "var(--grey)", fontFamily: "var(--font-mono), monospace" }}>
                    {user.user_metadata?.full_name || user.email?.split("@")[0]}
                  </span>
                  <button onClick={handleSignOut} style={{
                    textAlign: "left", fontSize: "0.875rem", textTransform: "uppercase",
                    letterSpacing: "0.15em", color: "var(--navy)", fontFamily: "var(--font-mono), monospace",
                    background: "none", border: "none", cursor: "pointer",
                  }}>Logg ut</button>
                </>
              ) : (
                <Link href="/auth" style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  padding: "0.75rem 2rem", fontSize: "0.875rem", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.15em", color: "white",
                  background: "var(--navy)", fontFamily: "var(--font-mono), monospace",
                  textDecoration: "none", width: "fit-content",
                }} onClick={() => setMobileOpen(false)}>Logg inn</Link>
              )
            )}
          </div>
        </div>
      )}
    </>
  );
}
