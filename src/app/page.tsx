"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { motion } from "framer-motion";
import Link from "next/link";

const DEMANDS = [
  { num: "01", title: "Gjeninnfør Rampelys", desc: "La de mest dedikerte få en arena der de kan pushe seg selv, velge egne prosjekter, og drive autonomt under teaterets paraply." },
  { num: "02", title: "Fjern kravet om ferske kurs", desc: "Gå tilbake til ordningen der to gjennomførte kurs én gang i livet er nok." },
  { num: "03", title: "Brist malen for forestillinger", desc: "La repertoiret være mer variert. Prøv nye stykker, mer teknisk krevende produksjoner." },
  { num: "04", title: "Ungdoms-task force", desc: "Opprett en egen gruppe av ungdommer med mandat til å møte ledelsen regelmessig." },
  { num: "05", title: "Spør oss. Lytt.", desc: "Snakk med oss. Spør hva vi drømmer om. Vis at dere bryr dere." },
];

const VOICES = [
  { name: "Sondre", role: "Forfatter", quote: "Vi skriver ikke fordi vi vil kritisere. Vi skriver fordi vi bryr oss." },
  { name: "Rampelys", role: "Gruppe", quote: "Fjerningen har ikke fjernet behovet   det har bare flyttet det ut av huset." },
  { name: "De dedikerte", role: "Medlemmer", quote: "De vil ikke slutte fordi de ikke vil være med   de vil, fordi systemet ikke lar dem." },
  { name: "Ungdommen", role: "Styret", quote: "To seter blant voksne er ikke nok. Det er ikke nærme nok." },
];

export default function Home() {
  const { user } = useAuth();
  const [signatureCount, setSignatureCount] = useState(0);
  const supabase = createClient();

  useEffect(() => {
    const fetchCount = async () => {
      const { count } = await supabase.from("signatures").select("*", { count: "exact", head: true });
      setSignatureCount(count ?? 0);
    };
    fetchCount();
  }, [supabase]);

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-end" style={{ padding: "0 clamp(2rem, 8vw, 8rem)", paddingTop: "4rem" }}>
        <div className="max-w-[1200px] mx-auto w-full pb-32">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: "clamp(4rem, 14vw, 14rem)",
              fontWeight: 900,
              lineHeight: 0.82,
              letterSpacing: "-0.05em",
              color: "var(--navy)",
              fontFamily: "var(--font-sans), sans-serif",
              marginBottom: "clamp(3rem, 6vw, 6rem)",
            }}
          >
            VI<br />
            <span style={{ color: "var(--red)" }}>ER</span>{" "}
            <span className="italic">MUNKEN</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div style={{ width: "4rem", height: "3px", background: "var(--red)", marginBottom: "2rem" }} />
            <p style={{ fontSize: "1.125rem", lineHeight: 1.9, color: "var(--navy)", marginBottom: "2.5rem", maxWidth: "36rem" }}>
              Vi er skuespillerne, regissørene, teknikerne, drømmerne, skaperne.
            </p>
            <p style={{ fontSize: "0.875rem", lineHeight: 1.8, color: "var(--grey)", marginBottom: "3rem", maxWidth: "36rem" }}>
              Stå sammen mot reformer som stilner våre stemmer. Vern vårt teater.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/manifesto"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.75rem",
                  padding: "1.25rem 2.5rem", fontSize: "0.75rem", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.15em",
                  background: "var(--navy)", color: "var(--cream)",
                  fontFamily: "var(--font-mono), monospace",
                }}>
                Les Manifestet →
              </Link>
              <Link href="/feelings"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.75rem",
                  padding: "1.25rem 2.5rem", fontSize: "0.75rem", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "0.15em",
                  border: "1px solid var(--navy)", color: "var(--navy)",
                  fontFamily: "var(--font-mono), monospace",
                }}>
                Uttrykk Deg
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
                <br></br>
      {/* STATS */}
      <section style={{ borderTop: "1px solid var(--navy)", borderBottom: "1px solid var(--navy)" }}>
          <div className="grid grid-cols-3">
            {[
              { value: `${signatureCount}/25`, label: "Signaturer", color: signatureCount >= 25 ? "var(--red)" : "var(--navy)" },
              { value: "5", label: "Kjernekrav", color: "var(--red)" },
              { value: "1", label: "Felleskap", color: "var(--navy)" },
            ].map((stat, i) => (
              <div key={stat.label}
                className="text-center"
                style={{
                  padding: "clamp(3rem, 6vw, 5rem) 1rem",
                  borderRight: i < 2 ? "1px solid var(--navy)" : "none",
                }}>
                <div style={{
                  fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 900, marginBottom: "0.5rem",
                  color: stat.color, fontFamily: "var(--font-mono), monospace",
                }}>
                  {stat.value}
                </div>
                <span style={{
                  fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem",
                  letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--grey)",
                }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
          {/* Progress bar */}
          <div style={{ padding: "0 clamp(2rem, 8vw, 8rem) clamp(2rem, 4vw, 3rem)" }}>
            <div style={{ width: "100%", height: "3px", background: "var(--cream-dark)" }}>
              <div style={{
                width: `${Math.min((signatureCount / 25) * 100, 100)}%`,
                height: "100%",
                background: signatureCount >= 25 ? "var(--red)" : "var(--navy)",
                transition: "width 0.5s ease",
              }} />
            </div>
          </div>
      </section>

      {/* WHY WE FIGHT */}
      <section style={{ padding: "clamp(4rem, 10vw, 10rem) clamp(2rem, 8vw, 8rem)" }}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2" style={{ gap: "clamp(3rem, 6vw, 6rem)" }}>
          <div>
            <span style={{
              fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem",
              letterSpacing: "0.1em", color: "var(--red)", border: "1px solid var(--red)",
              padding: "3px 8px", display: "inline-block", marginBottom: "2rem",
            }}>02</span>
            <h2 style={{
              fontSize: "clamp(3rem, 6vw, 5rem)", fontWeight: 900, textTransform: "uppercase",
              letterSpacing: "-0.04em", lineHeight: 0.85, marginBottom: "2rem",
              color: "var(--navy)", fontFamily: "var(--font-sans), sans-serif",
            }}>
              Når<br />Scenen<br />
              <span style={{ color: "var(--red)" }}>Mister<br />Magien</span>
            </h2>
            <div style={{ width: "4rem", height: "3px", background: "var(--red)" }} />
          </div>

          <div style={{ paddingTop: "clamp(2rem, 5vw, 5rem)" }}>
            <p style={{ fontSize: "1.125rem", lineHeight: 2.2, color: "var(--black)", marginBottom: "2.5rem" }}>
              Teaterhuset Munken har i mange år vært Larviks primære barne- og ungdomsteater.
              For hundrevis av ungdommer har det vært et andre hjem   et sted der kreativitet
              blomstret, der vennskap ble smidd i kulissene.
            </p>
            <p style={{ fontSize: "1rem", lineHeight: 2.2, color: "var(--grey)", marginBottom: "4rem" }}>
              Men de siste årene har noe endret seg. En gradvis, men tydelig utvikling har ført
              teateret i en retning som fjerner seg fra det som engang gjorde det spesielt.
            </p>

            <blockquote style={{
              padding: "2.5rem", borderLeft: "4px solid var(--red)",
              background: "var(--navy)", color: "var(--cream)",
            }}>
              <p style={{ fontSize: "1.25rem", fontWeight: 700, lineHeight: 1.4, marginBottom: "1.5rem", fontFamily: "var(--font-sans), sans-serif" }}>
                &ldquo;Et teater uten ungdommens stemme er bare en bygning.&rdquo;
              </p>
              <footer style={{ fontSize: "0.875rem", color: "var(--grey-light)" }}>  Ungdommen Ved Teaterhuset Munken</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* DEMANDS */}
      <section style={{ padding: "clamp(4rem, 10vw, 10rem) clamp(2rem, 8vw, 8rem)", background: "var(--cream-dark)" }}>
        <div className="max-w-[1200px] mx-auto">
          <span style={{
            fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem",
            letterSpacing: "0.1em", color: "var(--red)", border: "1px solid var(--red)",
            padding: "3px 8px", display: "inline-block", marginBottom: "2rem",
          }}>03</span>
          <h2 style={{
            fontSize: "clamp(3rem, 6vw, 5rem)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.04em", lineHeight: 0.85, marginBottom: "clamp(4rem, 8vw, 8rem)",
            color: "var(--navy)", fontFamily: "var(--font-sans), sans-serif",
          }}>
            Fem Krav<br />
            <span style={{ color: "var(--red)" }}>Ingen Kompromiss</span>
          </h2>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {DEMANDS.map((demand) => (
              <div key={demand.num}
                style={{
                  display: "flex", alignItems: "flex-start", gap: "2rem",
                  padding: "clamp(2rem, 4vw, 4rem) 0",
                  borderBottom: "1px solid var(--navy)",
                }}>
                <span style={{
                  fontSize: "clamp(3rem, 5vw, 4.5rem)", fontWeight: 900, flexShrink: 0,
                  color: "var(--red)", fontFamily: "var(--font-mono), monospace",
                }}>
                  {demand.num}
                </span>
                <div>
                  <h3 style={{
                    fontSize: "1.125rem", fontWeight: 900, textTransform: "uppercase",
                    letterSpacing: "0.02em", marginBottom: "1rem",
                    color: "var(--navy)", fontFamily: "var(--font-sans), sans-serif",
                  }}>
                    {demand.title}
                  </h3>
                  <p style={{ fontSize: "0.9375rem", lineHeight: 2, color: "var(--grey)", maxWidth: "40rem" }}>
                    {demand.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VOICES */}
      <section style={{ padding: "clamp(4rem, 10vw, 10rem) clamp(2rem, 8vw, 8rem)" }}>
        <div className="max-w-[1200px] mx-auto">
          <span style={{
            fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem",
            letterSpacing: "0.1em", color: "var(--red)", border: "1px solid var(--red)",
            padding: "3px 8px", display: "inline-block", marginBottom: "2rem",
          }}>04</span>
          <h2 style={{
            fontSize: "clamp(3rem, 6vw, 5rem)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.04em", lineHeight: 0.85, marginBottom: "clamp(4rem, 8vw, 8rem)",
            color: "var(--navy)", fontFamily: "var(--font-sans), sans-serif",
          }}>
            Hva <span style={{ color: "var(--red)" }}>De</span> Sier
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "1px", background: "var(--navy)" }}>
            {VOICES.map((voice) => (
              <div key={voice.name} style={{ padding: "clamp(2.5rem, 5vw, 4rem)", background: "var(--cream)" }}>
                <span style={{
                  fontSize: "clamp(3rem, 4vw, 4rem)", fontWeight: 900, lineHeight: 1, display: "block",
                  color: "var(--red)", fontFamily: "var(--font-mono), monospace", marginBottom: "2rem",
                }}>
                  &ldquo;
                </span>
                <p style={{ fontSize: "1.125rem", lineHeight: 2, color: "var(--navy)", marginBottom: "2.5rem" }}>
                  {voice.quote}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{
                    width: "2.5rem", height: "2.5rem", display: "flex", alignItems: "center",
                    justifyContent: "center", color: "white", fontSize: "0.875rem", fontWeight: 900,
                    background: "var(--navy)",
                  }}>
                    {voice.name[0]}
                  </div>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: "0.875rem", color: "var(--navy)", display: "block" }}>
                      {voice.name}
                    </span>
                    <span style={{
                      fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem",
                      letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--grey)",
                    }}>
                      {voice.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 clamp(2rem, 8vw, 8rem) clamp(4rem, 10vw, 10rem)" }}>
        <div style={{
          padding: "clamp(3rem, 6vw, 6rem)", maxWidth: "1200px", margin: "0 auto",
          background: "var(--navy)", color: "var(--cream)",
        }}>
          <span style={{
            fontFamily: "var(--font-mono), monospace", fontSize: "0.625rem",
            letterSpacing: "0.1em", color: "var(--red)", border: "1px solid var(--red)",
            padding: "3px 8px", display: "inline-block", marginBottom: "2rem",
          }}>05</span>
          <h2 style={{
            fontSize: "clamp(1.875rem, 4vw, 3rem)", fontWeight: 900, marginBottom: "2rem",
            lineHeight: 1.2, fontFamily: "var(--font-sans), sans-serif",
          }}>
            Klar til å gjøre<br />
            <span style={{ color: "var(--red)" }}>stemmen din hørt?</span>
          </h2>
          <p style={{ fontSize: "0.875rem", lineHeight: 1.6, marginBottom: "3rem", maxWidth: "30rem", color: "var(--grey-light)" }}>
            {user
              ? "Du er logget inn. Gå til manifestet og legg til din signatur."
              : `Vi trenger 25 signaturer. Nå har vi ${signatureCount}. Bli med og gjør forskjell.`}
          </p>
          <Link href={user ? "/manifesto" : "/auth"}
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.75rem",
              padding: "1.5rem 3rem", fontSize: "0.75rem", fontWeight: 700,
              textTransform: "uppercase", letterSpacing: "0.15em",
              background: "var(--red)", color: "var(--cream)",
              fontFamily: "var(--font-mono), monospace",
            }}>
            {user ? "Signer Manifestet" : "Bli Med"} →
          </Link>
        </div>
      </section>

      {/* FOOTER */}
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
