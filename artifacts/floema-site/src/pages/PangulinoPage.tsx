import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { Menu } from "lucide-react";
import { NavLogo }       from "../components/layout/NavLogo";
import heroImg           from "@assets/pangulino-hero-optimized.jpg";
import wheelbarrowImg    from "@assets/ChatGPT_Image_6_de_jun._de_2026,_01_23_38_1780705424458.png";
import nergyImg1         from "@assets/ChatGPT_Image_26_de_mai._de_2026,_14_26_17_2_1780147809888.png";
import nergyImg2         from "@assets/ChatGPT_Image_26_de_mai._de_2026,_14_26_17_3_1780147827214.png";
import nergyImg3         from "@assets/IMG_20250903_113401_1780387574299.jpg";
import nergyImg4         from "@assets/IMG_20250903_111532_1780387597136.jpg";
import nergyImg5         from "@assets/1000015282_1780387656692.jpg";
import ag55WorkshopImg   from "@assets/ChatGPT_Image_28_de_set._de_2026,_21_55_44_1790636440030.png";
import ag55Img2          from "@assets/20250903_124326_1780417637563.jpg";
import { LazyImage }     from "../components/ui/lazy-image";
import { NavThemeCtx, NavAccentCtx } from "../lib/nav-theme";
import { NavPill }       from "../components/layout/NavPill";
import { LangDropdown }  from "../components/layout/LangDropdown";
import { MobileMenu }    from "../components/layout/MobileMenu";
import { Footer }        from "../components/layout/Footer";
import { FADE_UP }       from "../lib/motion-variants";
import { useLang }       from "../i18n";
import { useIsMobile }   from "@/hooks/use-mobile";
import { useSEO, PANGULINO_PRODUCT_SCHEMA } from "../lib/use-seo";

const GREEN  = "#2D7A22";
const AMBER  = "#F5A000";
const NAVY   = "#003591";
const DARK   = "#0a1628";
const GOLD   = "#C49A10";

type BrandId = "todas" | "ag55" | "pangulino" | "nergytech";

const BRAND_TABS: { id: BrandId; label: string; accent: string }[] = [
  { id: "todas",     label: "Todas as Marcas", accent: NAVY   },
  { id: "ag55",      label: "AG55",            accent: GOLD   },
  { id: "pangulino", label: "Pangulino",        accent: GREEN  },
  { id: "nergytech", label: "Nergytech",        accent: NAVY   },
];

const viewport = { once: false, amount: 0.18 } as const;

/* ── Pangulino product icons ── */
const PRODUCT_ICONS = [
  <svg key="a" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 22l10-10" /><path d="M16 8c1.5-1.5 4-1.5 5.5 0s1.5 4 0 5.5L12 23l-9-9 9.5-9.5c.5-.5 1.2-.7 1.9-.7" />
    <path d="M15 9l-6 6" />
  </svg>,
  <svg key="b" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
  </svg>,
  <svg key="c" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 22 16 8" /><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94z" />
    <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94z" />
    <path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94z" />
    <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4z" />
    <path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0z" />
  </svg>,
];

/* ══════════════════════════════════════════
   BRAND CONTENT SECTIONS
══════════════════════════════════════════ */

function TodasSection({ onSelect }: { onSelect: (id: BrandId) => void }) {
  const isMobile = useIsMobile();

  const CARDS = [
    {
      id: "ag55" as BrandId,
      accent: GOLD,
      label: "AG55",
      tagline: "Baterias para cada aplicação",
      desc: "A AG55 disponibiliza baterias para veículos, máquinas agrícolas, equipamentos industriais e motociclos. Soluções desenvolvidas para garantir potência de arranque, estabilidade e desempenho consistente.",
      img: ag55WorkshopImg,
    },
    {
      id: "pangulino" as BrandId,
      accent: GREEN,
      label: "Pangulino",
      tagline: "Ferramentas agrícolas para Angola",
      desc: "Marca própria da Gasosa Auto Agro, inspirada no pangolim. Uma linha completa de ferramentas agrícolas de alta durabilidade, desenvolvida especificamente para as condições do campo angolano.",
      img: wheelbarrowImg,
    },
    {
      id: "nergytech" as BrandId,
      accent: NAVY,
      label: "Nergytech",
      tagline: "Filtragem para um desempenho consistente",
      desc: "Mais soluções para a sua viatura: dos filtros aos componentes de travagem, das escovas limpa-para-brisas a uma vasta gama de acessórios automóveis, a Nergytech oferece soluções para as necessidades de manutenção de cada viatura.",
      img: nergyImg1,
    },
  ];

  return (
    <div style={{ background: "#ffffff", fontFamily: "'Poppins', sans-serif", padding: "clamp(48px,8vw,96px) clamp(20px,5vw,80px)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.h2
          variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
          style={{ fontSize: "clamp(1.6rem,1rem+2.5vw,3rem)", fontWeight: 700, color: "#111111", letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 clamp(40px,6vw,72px)" }}
        >
          As marcas que nos<br />definem.
        </motion.h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)",
          gap: "clamp(16px,2.5vw,32px)",
        }}>
          {CARDS.map((card, i) => (
            <motion.div
              key={card.id}
              variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.15 }} custom={i * 0.1}
              onClick={() => onSelect(card.id)}
              style={{
                cursor: "pointer",
                border: "1px solid rgba(0,0,0,0.08)",
                borderRadius: "16px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                transition: "box-shadow 0.25s ease, transform 0.25s ease",
              }}
              whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }}
            >
              {/* Image */}
              <div style={{ position: "relative", height: "clamp(180px,22vw,260px)", overflow: "hidden", background: "#f4f4f4" }}>
                <img src={card.img} alt={card.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.35) 100%)" }} />
              </div>

              {/* Body */}
              <div style={{ padding: "clamp(20px,3vw,32px)", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "28px", height: "3px", background: card.accent, borderRadius: "2px", display: "inline-block", flexShrink: 0 }} />
                  <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.16em", color: card.accent }}>{card.label.toUpperCase()}</span>
                </div>
                <h3 style={{ fontSize: "clamp(1rem,0.85rem+0.6vw,1.2rem)", fontWeight: 600, color: "#111111", letterSpacing: "-0.02em", lineHeight: 1.25, margin: 0 }}>
                  {card.tagline}
                </h3>
                <p style={{ fontSize: "clamp(0.8rem,0.72rem+0.3vw,0.9rem)", color: "rgba(0,0,0,0.55)", lineHeight: 1.75, margin: 0, flex: 1 }}>
                  {card.desc}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.75rem", fontWeight: 700, color: card.accent, marginTop: "8px" }}>
                  Ver marca <span>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Ag55Section() {
  const isMobile = useIsMobile();

  const PRODUCTS = [
    { name: "Baterias automotivas", desc: "Concebidas para proporcionar potência de arranque, estabilidade e desempenho consistente, destinam-se a uma ampla variedade de veículos.", detalhe: "Automóveis • Comerciais • Pesados" },
    { name: "Baterias para máquinas e equipamentos", desc: "Desenvolvidas para aplicações profissionais que exigem robustez, resistência e fiabilidade. Proporcionam a potência necessária para acompanhar diferentes condições de trabalho e operação.", detalhe: "Indústria • Tratores • Equipamentos" },
    { name: "Baterias para motociclos", desc: "Desenvolvidas para responder às necessidades específicas dos veículos de duas rodas, combinam dimensões compactas, eficiência e potência de arranque.", detalhe: "Motociclos • Duas rodas • Compactas" },
  ];

  const ICONS = [
    <svg key="a" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
    </svg>,
    <svg key="b" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>,
    <svg key="c" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>
    </svg>,
  ];

  const APPLICATIONS = [
    { label: "AUTOMOTIVO", title: "Energia para a mobilidade diária.", desc: "Soluções para automóveis, veículos comerciais e veículos pesados, adaptadas às diferentes necessidades do mercado." },
    { label: "INDUSTRIAL & AGRÍCOLA", title: "Potência para o trabalho profissional.", desc: "Baterias para máquinas industriais, tratores, equipamentos agrícolas e outras aplicações que exigem robustez e continuidade." },
    { label: "MOTOCICLOS", title: "Desempenho em duas rodas.", desc: "Uma gama compacta e eficiente, com potência de arranque adequada a motociclos e outros veículos de duas rodas." },
  ];

  const QUALITY_POINTS = [
    {
      label: "QUALIDADE ORIENTADA PARA O DESEMPENHO",
      title: "Tecnologia e rigor em cada produto.",
      desc: "Na AG55, cada produto é desenvolvido com foco na qualidade, consistência e fiabilidade. A seleção de materiais, os processos de fabricação e os critérios de controlo de qualidade são orientados para responder às exigências de diferentes aplicações e mercados.",
    },
    {
      label: "A ASSINATURA AG55",
      title: "Soluções de energia confiáveis.",
      desc: "A combinação entre tecnologia, engenharia e rigor no processo de fabricação permite oferecer produtos orientados para um desempenho consistente, acompanhando as necessidades dos clientes e parceiros nos segmentos automotivo, industrial, agrícola e de motociclos.",
    },
  ];

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Manifesto */}
      <div style={{
        background: "#ffffff",
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        minHeight: isMobile ? "auto" : "520px",
      }}>
        <motion.div
          variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
          style={{
            display: "flex", flexDirection: "column", justifyContent: "center",
            padding: isMobile ? "clamp(48px,10vw,72px) clamp(24px,6vw,48px)" : "clamp(64px,8vw,100px) clamp(40px,5.5vw,80px)",
          }}
        >
          <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: GOLD, display: "block", marginBottom: "16px" }}>
            AG55
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem,1rem+3vw,3.5rem)", fontWeight: 600, color: "#111111", letterSpacing: "-0.03em", lineHeight: 1.08, margin: "0 0 28px" }}>
            Energia confiável.<br />Desempenho consistente.
          </h2>
          <p style={{ fontSize: "clamp(0.88rem,0.78rem+0.38vw,1rem)", color: "rgba(0,0,0,0.62)", lineHeight: 1.78, margin: "0 0 18px" }}>
            Disponibilizámos uma linha completa de baterias. Com capacidades de 6 Ah a 200 Ah, oferecemos soluções para uma ampla variedade de aplicações desde motociclos e veículos ligeiros até viaturas pesadas, máquinas e equipamentos.
          </p>
          <p style={{ fontSize: "clamp(0.88rem,0.78rem+0.38vw,1rem)", color: "rgba(0,0,0,0.62)", lineHeight: 1.78, margin: "0 0 32px" }}>
            A diversidade da gama AG55 permite encontrar a bateria certa para cada necessidade, combinando energia, resistência e desempenho para manter o seu veículo ou equipamento sempre pronto para trabalhar.
          </p>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.06em", color: GOLD }}>
            <span style={{ width: "28px", height: "2px", background: GOLD, display: "inline-block" }} />
            Qualidade, tecnologia e engenharia
          </span>
        </motion.div>

        <motion.div
          variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.12}
          style={{ position: "relative", overflow: "hidden", minHeight: isMobile ? "260px" : "auto", background: "#e8e4dc" }}
        >
          <LazyImage fill src={ag55WorkshopImg} alt="AG55 — baterias automotivas e industriais" objectPosition="center 40%" />
        </motion.div>
      </div>

      {/* Stats strip */}
      <div style={{ background: DARK, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)" }}>
        {[
          { value: "3",    label: isMobile ? "Segmentos" : "Segmentos de aplicação" },
          { value: "100%", label: isMobile ? "Fiabilidade" : "Foco na fiabilidade" },
          { value: "AG55", label: isMobile ? "Energia" : "Energia para cada aplicação" },
        ].map((s, i) => (
          <motion.div
            key={i}
            variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} custom={i * 0.1}
            style={{
              padding: isMobile ? "clamp(20px,3.5vh,32px) clamp(20px,5vw,40px)" : "clamp(28px,5vh,52px) clamp(16px,3vw,40px)",
              borderRight: !isMobile && i < 2 ? "1px solid rgba(255,255,255,0.1)" : "none",
              borderBottom: isMobile && i < 2 ? "1px solid rgba(255,255,255,0.1)" : "none",
              textAlign: "center",
              display: "flex", alignItems: "center",
              gap: isMobile ? "16px" : "0",
              justifyContent: isMobile ? "flex-start" : "center",
              flexDirection: isMobile ? "row" : "column",
            }}
          >
            <div style={{ fontSize: isMobile ? "clamp(1.8rem,6vw,2.6rem)" : "clamp(2.2rem,1rem+4vw,4.5rem)", fontWeight: 700, color: GOLD, letterSpacing: "-0.04em", lineHeight: 1, margin: isMobile ? "0" : "0 0 8px", flexShrink: 0 }}>
              {s.value}
            </div>
            <div style={{ fontSize: "clamp(0.68rem,0.58rem+0.38vw,0.82rem)", fontWeight: 500, color: "rgba(255,255,255,0.55)", letterSpacing: "0.08em", textTransform: "uppercase", textAlign: isMobile ? "left" : "center" }}>
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Product categories */}
      <div style={{ background: "#111111" }}>
        <div style={{ padding: "clamp(48px,7vh,80px) clamp(20px,5vw,80px) clamp(24px,4vh,48px)", maxWidth: "1200px", margin: "0 auto" }}>
          <motion.span variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
            style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: GOLD, marginBottom: "14px" }}>
            GAMA DE PRODUTOS
          </motion.span>
          <motion.h2 variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.06}
            style={{ fontSize: "clamp(1.8rem,1rem+2.8vw,3.2rem)", fontWeight: 600, color: "#ffffff", letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 48px" }}>
            Uma gama completa de soluções.
          </motion.h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit,minmax(240px,1fr))", gap: "2px", paddingBottom: "2px" }}>
          {PRODUCTS.map((item, i) => (
            <motion.div key={i} variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.15 }} custom={i * 0.1}
              style={{
                background: i === 1 ? "#1a1a1a" : "#141414",
                padding: "clamp(36px,5vw,56px) clamp(24px,4vw,48px)",
                display: "flex", flexDirection: "column", gap: "20px",
                borderTop: `3px solid ${i === 0 ? GOLD : i === 1 ? "#888" : DARK}`,
              }}
            >
              <div style={{ color: i === 0 ? GOLD : i === 1 ? "#888" : "#5a8fd4" }}>{ICONS[i]}</div>
              <h3 style={{ fontSize: "clamp(1.2rem,0.9rem+1.2vw,1.7rem)", fontWeight: 600, color: "#ffffff", letterSpacing: "-0.02em", lineHeight: 1.15, margin: 0 }}>
                {item.name}
              </h3>
              <p style={{ fontSize: "clamp(0.82rem,0.72rem+0.35vw,0.95rem)", color: "rgba(255,255,255,0.6)", lineHeight: 1.78, margin: 0, flex: 1 }}>
                {item.desc}
              </p>
              <div style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.06em", color: i === 0 ? GOLD : i === 1 ? "#888" : "#5a8fd4", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "18px" }}>
                {item.detalhe}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quality and applications */}
      <div style={{ background: "#f7f5ef", padding: "clamp(64px,10vh,112px) clamp(20px,5vw,80px)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.span
            variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
            style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: GOLD, marginBottom: "14px" }}
          >
            QUALIDADE AG55
          </motion.span>
          <motion.h2
            variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.06}
            style={{ fontSize: "clamp(1.8rem,1rem+2.8vw,3.2rem)", fontWeight: 600, color: "#111111", letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 clamp(36px,6vh,64px)", maxWidth: "760px" }}
          >
            Energia preparada para acompanhar cada desafio.
          </motion.h2>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2,1fr)", gap: "clamp(20px,3vw,36px)" }}>
            {QUALITY_POINTS.map((point, i) => (
              <motion.article
                key={point.label}
                variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }} custom={i * 0.12}
                style={{
                  background: "#ffffff",
                  padding: "clamp(28px,4vw,48px)",
                  border: "1px solid rgba(196,154,16,0.16)",
                  borderTop: `3px solid ${GOLD}`,
                  boxShadow: "0 12px 36px rgba(65,49,0,0.05)",
                }}
              >
                <span style={{ display: "block", fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.16em", color: GOLD, marginBottom: "18px" }}>
                  {point.label}
                </span>
                <h3 style={{ fontSize: "clamp(1.15rem,0.95rem+0.9vw,1.55rem)", fontWeight: 600, color: "#111111", lineHeight: 1.2, letterSpacing: "-0.02em", margin: "0 0 16px" }}>
                  {point.title}
                </h3>
                <p style={{ fontSize: "clamp(0.84rem,0.75rem+0.3vw,0.96rem)", color: "rgba(0,0,0,0.58)", lineHeight: 1.8, margin: 0 }}>
                  {point.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: "#111111", padding: "clamp(64px,10vh,112px) clamp(20px,5vw,80px)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.span
            variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
            style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: GOLD, marginBottom: "14px" }}
          >
            DESENVOLVIDA PARA DIFERENTES APLICAÇÕES
          </motion.span>
          <motion.h2
            variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.06}
            style={{ fontSize: "clamp(1.8rem,1rem+2.8vw,3.2rem)", fontWeight: 600, color: "#ffffff", letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 clamp(36px,6vh,64px)", maxWidth: "720px" }}
          >
            Uma gama que acompanha a mobilidade, o trabalho e a energia.
          </motion.h2>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: "2px" }}>
            {APPLICATIONS.map((item, i) => (
              <motion.article
                key={item.label}
                variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.18 }} custom={i * 0.1}
                style={{ background: i === 1 ? "#1a1a1a" : "#141414", padding: "clamp(28px,4vw,48px)", borderTop: `3px solid ${GOLD}`, display: "flex", flexDirection: "column", minHeight: isMobile ? "auto" : "260px" }}
              >
                <span style={{ display: "block", fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.16em", color: GOLD, marginBottom: "22px" }}>
                  {item.label}
                </span>
                <h3 style={{ fontSize: "clamp(1.15rem,0.9rem+0.9vw,1.55rem)", fontWeight: 600, color: "#ffffff", lineHeight: 1.2, letterSpacing: "-0.02em", margin: "0 0 16px" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "clamp(0.82rem,0.72rem+0.3vw,0.94rem)", color: "rgba(255,255,255,0.6)", lineHeight: 1.78, margin: 0 }}>
                  {item.desc}
                </p>
              </motion.article>
            ))}
          </div>
          <p style={{ color: "rgba(255,255,255,0.42)", fontSize: "clamp(0.72rem,0.66rem+0.18vw,0.8rem)", letterSpacing: "0.08em", margin: "28px 0 0", textTransform: "uppercase" }}>
            Automotivo&nbsp; | &nbsp;Industrial &amp; Agrícola&nbsp; | &nbsp;Motociclos
          </p>
        </div>
      </div>

      {/* CTA */}
      <div style={{
        background: `linear-gradient(135deg, ${GOLD} 0%, #8B6800 100%)`,
        padding: "clamp(64px,10vh,100px) clamp(20px,5vw,80px)",
        display: "flex", flexDirection: "column",
        alignItems: isMobile ? "flex-start" : "center",
        textAlign: isMobile ? "left" : "center",
      }}>
        <motion.h2 variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
          style={{ fontSize: "clamp(2rem,1rem+4vw,5rem)", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.04em", lineHeight: 1.05, margin: "0 0 20px", maxWidth: "800px" }}>
          Energia confiável.<br />Desempenho consistente.
        </motion.h2>
        <motion.p variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.1}
          style={{ fontSize: "clamp(0.88rem,0.78rem+0.38vw,1.05rem)", color: "rgba(255,255,255,0.72)", lineHeight: 1.75, margin: "0 0 36px", maxWidth: "520px" }}>
          A AG55 acompanha as necessidades dos seus clientes e parceiros com soluções de energia confiáveis para diferentes aplicações.
        </motion.p>
        <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.18}>
          <Link href="/contactos" style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "clamp(13px,2vh,18px) clamp(28px,4vw,44px)",
            background: "#ffffff", color: GOLD,
            fontWeight: 700, fontSize: "clamp(0.82rem,0.72rem+0.35vw,0.95rem)",
            letterSpacing: "0.06em", textDecoration: "none", borderRadius: "4px",
          }}>
            Contactar →
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

function PangulinoSection() {
  const isMobile = useIsMobile();
  const p = useLang().t.pangulino;

  const STATS = [
    { value: "3",    label: isMobile ? "Províncias" : "Províncias cobertas" },
    { value: "20+",  label: isMobile ? "Produtos" : "Produtos na gama" },
    { value: "100%", label: isMobile ? "Angola" : "Desenvolvido para Angola" },
  ];

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Manifesto */}
      <div style={{ background: "#ffffff", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", minHeight: isMobile ? "auto" : "540px" }}>
        <motion.div
          variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
          style={{ display: "flex", flexDirection: "column", justifyContent: "center",
            padding: isMobile ? "clamp(48px,10vw,72px) clamp(24px,6vw,48px)" : "clamp(64px,8vw,100px) clamp(40px,5.5vw,80px) clamp(64px,8vw,100px) clamp(28px,5vw,72px)" }}
        >
          <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: GREEN, display: "block", marginBottom: "16px" }}>{p.manifesto.tag}</span>
          <h2 style={{ fontSize: "clamp(1.8rem,1rem+3vw,3.5rem)", fontWeight: 600, color: "#111111", letterSpacing: "-0.03em", lineHeight: 1.08, margin: "0 0 28px", whiteSpace: "pre-line" }}>
            {p.manifesto.heading}
          </h2>
          <p style={{ fontSize: "clamp(0.88rem,0.78rem+0.38vw,1rem)", color: "rgba(0,0,0,0.62)", lineHeight: 1.78, margin: "0 0 18px" }}>{p.manifesto.body1}</p>
          <p style={{ fontSize: "clamp(0.88rem,0.78rem+0.38vw,1rem)", color: "rgba(0,0,0,0.62)", lineHeight: 1.78, margin: "0 0 32px" }}>{p.manifesto.body2}</p>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.06em", color: GREEN }}>
            <span style={{ width: "28px", height: "2px", background: GREEN, display: "inline-block" }} />
            {p.manifesto.badge}
          </span>
        </motion.div>
        <motion.div
          variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.12}
          style={{ position: "relative", overflow: "hidden", minHeight: isMobile ? "280px" : "auto", background: "#d4e8d0" }}
        >
          <LazyImage fill src={wheelbarrowImg} alt="Pangulino — ferramentas agrícolas" objectPosition="center 60%" />
        </motion.div>
      </div>

      {/* Stats */}
      <div style={{ background: NAVY, display: "grid", gridTemplateColumns: isMobile ? "1fr" : `repeat(${STATS.length},1fr)` }}>
        {STATS.map((s, i) => (
          <motion.div key={i} variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} custom={i * 0.1}
            style={{ padding: isMobile ? "clamp(20px,3.5vh,32px) clamp(20px,5vw,40px)" : "clamp(28px,5vh,52px) clamp(16px,3vw,40px)",
              borderRight: !isMobile && i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.12)" : "none",
              borderBottom: isMobile && i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.12)" : "none",
              textAlign: "center", display: "flex", alignItems: "center",
              gap: isMobile ? "16px" : "0", justifyContent: isMobile ? "flex-start" : "center", flexDirection: isMobile ? "row" : "column" }}
          >
            <div style={{ fontSize: isMobile ? "clamp(1.8rem,6vw,2.6rem)" : "clamp(2.2rem,1rem+4vw,4.5rem)", fontWeight: 700, color: AMBER, letterSpacing: "-0.04em", lineHeight: 1, margin: isMobile ? "0" : "0 0 8px", flexShrink: 0 }}>{s.value}</div>
            <div style={{ fontSize: "clamp(0.68rem,0.58rem+0.38vw,0.82rem)", fontWeight: 500, color: "rgba(255,255,255,0.55)", letterSpacing: "0.08em", textTransform: "uppercase", textAlign: isMobile ? "left" : "center" }}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Products */}
      <div style={{ background: "#111111" }}>
        <div style={{ padding: "clamp(48px,7vh,80px) clamp(20px,5vw,80px) clamp(24px,4vh,48px)", maxWidth: "1200px", margin: "0 auto" }}>
          <motion.span variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
            style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: GREEN, marginBottom: "14px" }}>{p.produtos.tag}</motion.span>
          <motion.h2 variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.06}
            style={{ fontSize: "clamp(1.8rem,1rem+2.8vw,3.2rem)", fontWeight: 600, color: "#ffffff", letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 48px" }}>{p.produtos.heading}</motion.h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: "2px", paddingBottom: "2px" }}>
          {p.produtos.items.map((item, i) => (
            <motion.div key={i} variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.15 }} custom={i * 0.1}
              style={{ background: i === 1 ? "#1a1a1a" : "#141414", padding: "clamp(36px,5vw,56px) clamp(24px,4vw,48px)", display: "flex", flexDirection: "column", gap: "20px", borderTop: `3px solid ${i === 0 ? GREEN : i === 1 ? AMBER : NAVY}` }}>
              <div style={{ color: i === 0 ? GREEN : i === 1 ? AMBER : "#5a8fd4" }}>{PRODUCT_ICONS[i]}</div>
              <h3 style={{ fontSize: "clamp(1.2rem,0.9rem+1.2vw,1.7rem)", fontWeight: 600, color: "#ffffff", letterSpacing: "-0.02em", lineHeight: 1.15, margin: 0 }}>{item.name}</h3>
              <p style={{ fontSize: "clamp(0.82rem,0.72rem+0.35vw,0.95rem)", color: "rgba(255,255,255,0.6)", lineHeight: 1.78, margin: 0, flex: 1 }}>{item.desc}</p>
              <div style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.06em", color: i === 0 ? GREEN : i === 1 ? AMBER : "#5a8fd4", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "18px" }}>{item.detalhe}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pillars */}
      <div style={{ background: "#ffffff", padding: "clamp(64px,10vh,100px) clamp(20px,5vw,80px)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.span variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
            style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: GREEN, marginBottom: "14px" }}>{p.pilares.tag}</motion.span>
          <motion.h2 variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.06}
            style={{ fontSize: "clamp(1.8rem,1rem+2.8vw,3.2rem)", fontWeight: 600, color: "#111111", letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 clamp(40px,7vh,68px)" }}>{p.pilares.heading}</motion.h2>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: isMobile ? "32px" : "clamp(32px,5vw,64px)" }}>
            {p.pilares.items.map((item, i) => (
              <motion.div key={i} variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }} custom={i * 0.12}>
                <div style={{ fontSize: "clamp(3rem,1.5rem+4vw,5.5rem)", fontWeight: 700, color: "rgba(0,0,0,0.07)", letterSpacing: "-0.06em", lineHeight: 1, margin: "0 0 20px" }}>{item.num}</div>
                <div style={{ width: "36px", height: "3px", background: GREEN, marginBottom: "20px", borderRadius: "2px" }} />
                <h3 style={{ fontSize: "clamp(1.05rem,0.85rem+0.8vw,1.35rem)", fontWeight: 600, color: "#111111", letterSpacing: "-0.02em", lineHeight: 1.25, margin: "0 0 14px" }}>{item.title}</h3>
                <p style={{ fontSize: "clamp(0.82rem,0.72rem+0.32vw,0.93rem)", color: "rgba(0,0,0,0.55)", lineHeight: 1.78, margin: 0 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: `linear-gradient(135deg,${GREEN} 0%,#1a5212 100%)`, padding: "clamp(64px,10vh,100px) clamp(20px,5vw,80px)", display: "flex", flexDirection: "column", alignItems: isMobile ? "flex-start" : "center", textAlign: isMobile ? "left" : "center" }}>
        <motion.h2 variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
          style={{ fontSize: "clamp(2rem,1rem+4vw,5rem)", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.04em", lineHeight: 1.05, margin: "0 0 20px", whiteSpace: "pre-line", maxWidth: "800px" }}>{p.cta.heading}</motion.h2>
        <motion.p variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.1}
          style={{ fontSize: "clamp(0.88rem,0.78rem+0.38vw,1.05rem)", color: "rgba(255,255,255,0.72)", lineHeight: 1.75, margin: "0 0 36px", maxWidth: "520px" }}>{p.cta.body}</motion.p>
        <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.18}>
          <Link href="/contactos" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "clamp(13px,2vh,18px) clamp(28px,4vw,44px)", background: "#ffffff", color: GREEN, fontWeight: 700, fontSize: "clamp(0.82rem,0.72rem+0.35vw,0.95rem)", letterSpacing: "0.06em", textDecoration: "none", borderRadius: "4px" }}>
            {p.cta.btn}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

function NergySection() {
  const isMobile = useIsMobile();

  const PRODUCTS = [
    { name: "Filtros de Óleo", desc: "Protegem o sistema de lubrificação através da remoção de partículas metálicas e resíduos de combustão, prolongando a vida útil do motor e reduzindo o desgaste prematuro.", detalhe: "Lubrificação • Motor • Desgaste" },
    { name: "Filtros de Ar", desc: "Garantem ar limpo para uma combustão eficiente, protegendo os componentes internos contra poeiras e partículas abrasivas.", detalhe: "Combustão • Poeiras • Protecção" },
    { name: "Filtros de Combustível", desc: "Removem partículas e água antes que atinjam bombas e injetores, assegurando maior eficiência, menor consumo e proteção do sistema de injeção.", detalhe: "Água • Injecção • Eficiência" },
    { name: "Filtros Hidráulicos", desc: "Contribuem para a limpeza dos circuitos hidráulicos, protegendo bombas, válvulas e cilindros, reduzindo paragens e aumentando a produtividade.", detalhe: "Bombas • Válvulas • Cilindros" },
    { name: "Filtros de Ar Condicionado", desc: "Ajudam a reter poeiras e impurezas no sistema de climatização, contribuindo para um ambiente mais limpo e confortável no interior da viatura.", detalhe: "Climatização • Ar limpo • Conforto" },
    { name: "Separadores de Água", desc: "Separam a água do combustível antes que esta alcance a bomba e os injetores, ajudando a proteger o sistema de alimentação e o desempenho do motor.", detalhe: "Combustível • Proteção • Desempenho" },
  ];

  const BRAKE_PRODUCTS = [
    "Pastilhas de travão",
    "Cintas de travão",
    "Discos de travão",
    "Tambores de travão",
    "Acessórios de travagem",
  ];

  const AUTOMOTIVE_ACCESSORIES = [
    "Lâmpadas automotivas 12V e 24V para viaturas ligeiras e aplicações industriais",
    "Velas de ignição e de aquecimento",
    "Escovas limpa para-brisas para todas as aplicações",
  ];

  const ICONS = [
    <svg key="a" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>
    </svg>,
    <svg key="b" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
    </svg>,
    <svg key="c" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 22 16 8"/><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94z"/>
      <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94z"/>
    </svg>,
    <svg key="d" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 4 6v5c0 5.25 3.4 8.45 8 10 4.6-1.55 8-4.75 8-10V6l-8-3Z"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>,
    <svg key="e" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v3M12 18v3M4.2 7.5l2.6 1.5M17.2 15l2.6 1.5M4.2 16.5 6.8 15M17.2 9l2.6-1.5"/>
      <circle cx="12" cy="12" r="4"/>
      <path d="M2 12h2M20 12h2"/>
    </svg>,
    <svg key="f" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11Z"/>
      <path d="M5 20h14"/>
      <path d="M8.5 15.5c.5 1 1.5 1.5 2.5 1.5"/>
    </svg>,
  ];

  const QUALITY_POINTS = [
    {
      label: "TECNOLOGIA",
      title: "Filtragem pensada para ambientes exigentes.",
      desc: "Os nossos meios filtrantes são concebidos para maximizar a retenção de contaminantes. A estrutura reforçada, os vedantes de elevada resistência e os materiais cuidadosamente selecionados garantem desempenho estável durante todo o intervalo de serviço.",
    },
    {
      label: "CONTROLO DE QUALIDADE",
      title: "Consistência em cada componente.",
      desc: "Cada componente é sujeito a processos rigorosos de inspeção para assegurar consistência dimensional, resistência estrutural e eficiência de filtragem. O compromisso com a qualidade traduz-se em produtos preparados para operar sob condições severas.",
    },
  ];

  const SECTORS = [
    "Veículos ligeiros",
    "Transporte pesado",
    "Agricultura",
    "Construção",
    "Mineração",
    "Equipamentos industriais",
    "Grupos geradores",
  ];

  const REASONS = [
    "Engenharia orientada para o desempenho",
    "Materiais filtrantes de elevada eficiência",
    "Compatibilidade com milhares de aplicações",
    "Elevada durabilidade e fiabilidade comprovada",
    "Suporte técnico especializado",
  ];

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Manifesto */}
      <div style={{ background: "#ffffff", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", minHeight: isMobile ? "auto" : "540px" }}>
        <motion.div
          variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
          style={{ display: "flex", flexDirection: "column", justifyContent: "center",
            padding: isMobile ? "clamp(48px,10vw,72px) clamp(24px,6vw,48px)" : "clamp(64px,8vw,100px) clamp(40px,5.5vw,80px) clamp(64px,8vw,100px) clamp(28px,5vw,72px)" }}
        >
          <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: NAVY, display: "block", marginBottom: "16px" }}>
            NERGYTECH
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem,1rem+3vw,3.5rem)", fontWeight: 600, color: "#111111", letterSpacing: "-0.03em", lineHeight: 1.08, margin: "0 0 28px" }}>
            Soluções para cada sistema
          </h2>
          <p style={{ fontSize: "clamp(0.88rem,0.78rem+0.38vw,1rem)", color: "rgba(0,0,0,0.62)", lineHeight: 1.78, margin: "0 0 18px" }}>
            A Nergytech apresenta uma gama de produtos para a manutenção de viaturas e equipamentos, com soluções para diferentes sistemas e aplicações:
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "22px" }}>
            <p style={{ fontSize: "clamp(0.84rem,0.76rem+0.3vw,0.96rem)", color: "rgba(0,0,0,0.62)", lineHeight: 1.7, margin: 0 }}>
              <strong style={{ color: "#111111" }}>Filtros</strong> — filtros de óleo, ar, combustível, ar condicionado, hidráulicos e separadores de água, destinados à proteção de motores, sistemas hidráulicos e outros componentes.
            </p>
            <p style={{ fontSize: "clamp(0.84rem,0.76rem+0.3vw,0.96rem)", color: "rgba(0,0,0,0.62)", lineHeight: 1.7, margin: 0 }}>
              <strong style={{ color: "#111111" }}>Componentes de travagem</strong> — pastilhas, calços, discos, tambores e outros acessórios para a manutenção do sistema de travagem.
            </p>
            <p style={{ fontSize: "clamp(0.84rem,0.76rem+0.3vw,0.96rem)", color: "rgba(0,0,0,0.62)", lineHeight: 1.7, margin: 0 }}>
              <strong style={{ color: "#111111" }}>Escovas limpa-para-brisas</strong> — soluções para diferentes modelos de viaturas, que ajudam a manter a visibilidade em condições de chuva e poeira.
            </p>
            <p style={{ fontSize: "clamp(0.84rem,0.76rem+0.3vw,0.96rem)", color: "rgba(0,0,0,0.62)", lineHeight: 1.7, margin: 0 }}>
              <strong style={{ color: "#111111" }}>Acessórios automóveis</strong> — uma vasta gama de artigos para manutenção, substituição e conservação de viaturas.
            </p>
          </div>
          <p style={{ fontSize: "clamp(0.84rem,0.76rem+0.3vw,0.96rem)", color: "rgba(0,0,0,0.62)", lineHeight: 1.7, margin: "0 0 18px" }}>
            Com aplicações nos setores automóvel, agrícola, industrial, da construção e da mineração, a Nergytech oferece opções para as necessidades de cada operação.
          </p>
          <p style={{ fontSize: "clamp(0.84rem,0.76rem+0.3vw,0.96rem)", color: NAVY, lineHeight: 1.6, fontWeight: 600, margin: 0 }}>
            Uma gama completa para acompanhar cada desafio.
          </p>
        </motion.div>

        <motion.div
          variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.12}
          style={{ position: "relative", overflow: "hidden", minHeight: isMobile ? "280px" : "auto", background: "#1a2640" }}
        >
          <LazyImage fill src={nergyImg1} alt="Nergytech lubrificantes" objectPosition="center center" />
        </motion.div>
      </div>

      {/* Stats */}
      <div style={{ background: NAVY, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)" }}>
        {[
          { value: "7",    label: isMobile ? "Setores" : "Setores de aplicação" },
          { value: "6",    label: isMobile ? "Soluções" : "Tipos de filtros" },
          { value: "100%", label: isMobile ? "Foco" : "Foco no desempenho" },
        ].map((s, i) => (
          <motion.div key={i} variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} custom={i * 0.1}
            style={{ padding: isMobile ? "clamp(20px,3.5vh,32px) clamp(20px,5vw,40px)" : "clamp(28px,5vh,52px) clamp(16px,3vw,40px)",
              borderRight: !isMobile && i < 2 ? "1px solid rgba(255,255,255,0.12)" : "none",
              borderBottom: isMobile && i < 2 ? "1px solid rgba(255,255,255,0.12)" : "none",
              textAlign: "center", display: "flex", alignItems: "center",
              gap: isMobile ? "16px" : "0", justifyContent: isMobile ? "flex-start" : "center", flexDirection: isMobile ? "row" : "column" }}
          >
            <div style={{ fontSize: isMobile ? "clamp(1.8rem,6vw,2.6rem)" : "clamp(2.2rem,1rem+4vw,4.5rem)", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.04em", lineHeight: 1, margin: isMobile ? "0" : "0 0 8px", flexShrink: 0 }}>{s.value}</div>
            <div style={{ fontSize: "clamp(0.68rem,0.58rem+0.38vw,0.82rem)", fontWeight: 500, color: "rgba(255,255,255,0.55)", letterSpacing: "0.08em", textTransform: "uppercase", textAlign: isMobile ? "left" : "center" }}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Gallery strip */}
      <div style={{ background: "#0a0a0a", display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)", gap: "2px" }}>
        {[nergyImg2, nergyImg3, nergyImg4, nergyImg5].map((src, i) => (
          <motion.div key={i} variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }} custom={i * 0.08}
            style={{ aspectRatio: "3/4", overflow: "hidden", position: "relative" }}>
            <img src={src} alt={`Nergytech ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </motion.div>
        ))}
      </div>

      {/* Products */}
      <div style={{ background: "#111111" }}>
        <div style={{ padding: "clamp(48px,7vh,80px) clamp(20px,5vw,80px) clamp(24px,4vh,48px)", maxWidth: "1200px", margin: "0 auto" }}>
          <motion.span variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
            style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: "#5a8fd4", marginBottom: "14px" }}>
            GAMA DE PRODUTOS
          </motion.span>
          <motion.h2 variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.06}
            style={{ fontSize: "clamp(1.8rem,1rem+2.8vw,3.2rem)", fontWeight: 600, color: "#ffffff", letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 48px" }}>
            Filtragem para cada aplicação.
          </motion.h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit,minmax(240px,1fr))", gap: "2px", paddingBottom: "2px" }}>
          {PRODUCTS.map((item, i) => (
            <motion.div key={i} variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.15 }} custom={i * 0.1}
              style={{ background: i === 1 ? "#1a1a1a" : "#141414", padding: "clamp(36px,5vw,56px) clamp(24px,4vw,48px)", display: "flex", flexDirection: "column", gap: "20px", borderTop: `3px solid ${NAVY}` }}>
              <div style={{ color: "#5a8fd4" }}>{ICONS[i]}</div>
              <h3 style={{ fontSize: "clamp(1.2rem,0.9rem+1.2vw,1.7rem)", fontWeight: 600, color: "#ffffff", letterSpacing: "-0.02em", lineHeight: 1.15, margin: 0 }}>{item.name}</h3>
              <p style={{ fontSize: "clamp(0.82rem,0.72rem+0.35vw,0.95rem)", color: "rgba(255,255,255,0.6)", lineHeight: 1.78, margin: 0, flex: 1 }}>{item.desc}</p>
              <div style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.06em", color: "#5a8fd4", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "18px" }}>{item.detalhe}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Braking components and automotive accessories */}
      <div style={{ background: "#ffffff" }}>
        <section style={{ padding: "clamp(64px,9vh,112px) clamp(20px,5vw,80px)", borderBottom: "1px solid rgba(0,53,145,0.1)" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "0.85fr 1.15fr", gap: "clamp(36px,7vw,108px)", alignItems: "start" }}>
            <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}>
              <span style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: NAVY, marginBottom: "16px" }}>
                COMPONENTES DE TRAVAGEM
              </span>
              <h2 style={{ fontSize: "clamp(1.8rem,1rem+2.8vw,3.2rem)", fontWeight: 600, color: "#111111", letterSpacing: "-0.03em", lineHeight: 1.08, margin: 0 }}>
                TRAVAGEM NERGYTECH
              </h2>
            </motion.div>

            <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.1}>
              <p style={{ fontSize: "clamp(0.9rem,0.8rem+0.35vw,1.04rem)", color: "rgba(0,0,0,0.65)", lineHeight: 1.82, margin: "0 0 20px" }}>
                NergyTech reúne uma gama de componentes para a manutenção de sistemas de travagem. Pastilhas, cintas, discos, tambores e acessórios que respondem às necessidades de diferentes viaturas, desde ligeiras e comerciais até pesadas. Uma oferta abrangente para quem procura manter a segurança e a capacidade de resposta da sua frota em cada percurso.
              </p>
              <p style={{ fontSize: "clamp(0.9rem,0.8rem+0.35vw,1.04rem)", color: "rgba(0,0,0,0.65)", lineHeight: 1.82, margin: "0 0 28px" }}>
                Acessórios de travagem com elevada resistência ao desgaste e desempenho consistente em diferentes condições de utilização.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2,1fr)", gap: "10px 24px", borderTop: "2px solid rgba(0,53,145,0.14)", paddingTop: "20px" }}>
                {BRAKE_PRODUCTS.map((product) => (
                  <div key={product} style={{ display: "flex", alignItems: "center", gap: "10px", color: "#111111", fontSize: "clamp(0.8rem,0.72rem+0.25vw,0.92rem)", fontWeight: 600 }}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: NAVY, flexShrink: 0 }} />
                    {product}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section style={{ background: "#f6f8fb", padding: "clamp(64px,9vh,112px) clamp(20px,5vw,80px)" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "0.85fr 1.15fr", gap: "clamp(36px,7vw,108px)", alignItems: "start" }}>
            <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}>
              <span style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: NAVY, marginBottom: "16px" }}>
                ACESSÓRIOS AUTOMOTIVOS
              </span>
              <h2 style={{ fontSize: "clamp(1.8rem,1rem+2.8vw,3.2rem)", fontWeight: 600, color: "#111111", letterSpacing: "-0.03em", lineHeight: 1.08, margin: "0 0 18px" }}>
                Soluções para cuidar de cada detalhe da sua viatura.
              </h2>
            </motion.div>

            <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.1}>
              <p style={{ fontSize: "clamp(0.9rem,0.8rem+0.35vw,1.04rem)", color: "rgba(0,0,0,0.65)", lineHeight: 1.82, margin: "0 0 28px" }}>
                NergyTech dispõe de produtos para os sistemas: elétrico, de iluminação, ignição, pré-aquecimento e visibilidade, contribuindo para o funcionamento seguro e eficiente do veículo.
              </p>
              <span style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.15em", color: NAVY, marginBottom: "14px" }}>
                PRODUTOS DISPONÍVEIS
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {AUTOMOTIVE_ACCESSORIES.map((product) => (
                  <div key={product} style={{ display: "flex", alignItems: "flex-start", gap: "12px", color: "#111111", fontSize: "clamp(0.84rem,0.75rem+0.3vw,0.98rem)", lineHeight: 1.55 }}>
                    <span style={{ color: NAVY, fontWeight: 700, fontSize: "1.1rem", lineHeight: 1.3 }}>•</span>
                    <span>{product}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Technology and quality */}
      <div style={{ background: "#f6f8fb", padding: "clamp(64px,10vh,112px) clamp(20px,5vw,80px)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.span
            variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
            style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: NAVY, marginBottom: "14px" }}
          >
            ENGENHARIA NERGYTECH
          </motion.span>
          <motion.h2
            variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.06}
            style={{ fontSize: "clamp(1.8rem,1rem+2.8vw,3.2rem)", fontWeight: 600, color: "#111111", letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 clamp(36px,6vh,64px)", maxWidth: "720px" }}
          >
            Proteção inteligente para aumentar a vida útil dos equipamentos.
          </motion.h2>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2,1fr)", gap: "clamp(20px,3vw,36px)" }}>
            {QUALITY_POINTS.map((point, i) => (
              <motion.article
                key={point.label}
                variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }} custom={i * 0.12}
                style={{
                  background: "#ffffff",
                  padding: "clamp(28px,4vw,48px)",
                  border: "1px solid rgba(0,53,145,0.1)",
                  borderTop: `3px solid ${NAVY}`,
                  boxShadow: "0 12px 36px rgba(0,31,92,0.05)",
                }}
              >
                <span style={{ display: "block", fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.18em", color: NAVY, marginBottom: "18px" }}>
                  {point.label}
                </span>
                <h3 style={{ fontSize: "clamp(1.15rem,0.95rem+0.9vw,1.55rem)", fontWeight: 600, color: "#111111", lineHeight: 1.2, letterSpacing: "-0.02em", margin: "0 0 16px" }}>
                  {point.title}
                </h3>
                <p style={{ fontSize: "clamp(0.84rem,0.75rem+0.3vw,0.96rem)", color: "rgba(0,0,0,0.58)", lineHeight: 1.8, margin: 0 }}>
                  {point.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Application sectors and reasons */}
      <div style={{ background: NAVY, padding: "clamp(64px,10vh,112px) clamp(20px,5vw,80px)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.05fr 0.95fr", gap: "clamp(48px,8vw,112px)", alignItems: "start" }}>
          <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}>
            <span style={{ display: "block", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", color: "#8eb7f4", marginBottom: "14px" }}>
              SETORES DE APLICAÇÃO
            </span>
            <h2 style={{ fontSize: "clamp(1.8rem,1rem+2.8vw,3.2rem)", fontWeight: 600, color: "#ffffff", letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 22px" }}>
              Uma solução para cada ambiente de trabalho.
            </h2>
            <p style={{ fontSize: "clamp(0.86rem,0.76rem+0.35vw,1rem)", color: "rgba(255,255,255,0.64)", lineHeight: 1.8, margin: "0 0 32px", maxWidth: "540px" }}>
              Da estrada ao campo e da obra à indústria, a Nergytech ajuda a manter os equipamentos protegidos, produtivos e prontos para trabalhar.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {SECTORS.map((sector) => (
                <span
                  key={sector}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: "38px",
                    padding: "8px 14px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "rgba(255,255,255,0.82)",
                    fontSize: "clamp(0.72rem,0.66rem+0.18vw,0.8rem)",
                    fontWeight: 500,
                    letterSpacing: "0.02em",
                  }}
                >
                  {sector}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.12}
            style={{ background: "#ffffff", padding: "clamp(28px,4vw,48px)", color: "#111111" }}
          >
            <span style={{ display: "block", fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.18em", color: NAVY, marginBottom: "18px" }}>
              PORQUE ESCOLHER A NOSSA MARCA
            </span>
            <h3 style={{ fontSize: "clamp(1.35rem,1rem+1vw,1.8rem)", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em", margin: "0 0 26px" }}>
              Desempenho que se traduz em confiança.
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "16px" }}>
              {REASONS.map((reason) => (
                <li key={reason} style={{ display: "flex", alignItems: "flex-start", gap: "12px", color: "rgba(0,0,0,0.64)", fontSize: "clamp(0.82rem,0.74rem+0.28vw,0.92rem)", lineHeight: 1.5 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, width: "20px", height: "20px", borderRadius: "50%", background: NAVY, color: "#ffffff", fontSize: "0.7rem", marginTop: "1px" }}>
                    ✓
                  </span>
                  {reason}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: `linear-gradient(135deg,${NAVY} 0%,#001f5c 100%)`, padding: "clamp(64px,10vh,100px) clamp(20px,5vw,80px)", display: "flex", flexDirection: "column", alignItems: isMobile ? "flex-start" : "center", textAlign: isMobile ? "left" : "center" }}>
        <motion.h2 variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0}
          style={{ fontSize: "clamp(2rem,1rem+4vw,5rem)", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.04em", lineHeight: 1.05, margin: "0 0 20px", maxWidth: "800px" }}>
          Encontre a solução<br />ideal para a sua aplicação.
        </motion.h2>
        <motion.p variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.1}
          style={{ fontSize: "clamp(0.88rem,0.78rem+0.38vw,1.05rem)", color: "rgba(255,255,255,0.72)", lineHeight: 1.75, margin: "0 0 36px", maxWidth: "520px" }}>
          A nossa equipa está preparada para ajudar a selecionar o filtro mais adequado e garantir proteção, desempenho e máxima eficiência operacional.
        </motion.p>
        <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={viewport} custom={0.18}>
          <Link href="/contactos" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "clamp(13px,2vh,18px) clamp(28px,4vw,44px)", background: "#ffffff", color: NAVY, fontWeight: 700, fontSize: "clamp(0.82rem,0.72rem+0.35vw,0.95rem)", letterSpacing: "0.06em", textDecoration: "none", borderRadius: "4px" }}>
            Contactar →
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   FILTER TAB BAR
══════════════════════════════════════════ */
function BrandFilterBar({ active, onChange }: { active: BrandId; onChange: (id: BrandId) => void }) {
  return (
    <div style={{
      position: "sticky",
      top: "clamp(72px,10vh,92px)",
      zIndex: 40,
      background: "#ffffff",
      borderBottom: "1px solid rgba(0,0,0,0.1)",
    }}>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(16px,4vw,64px)",
          display: "flex",
          gap: "4px",
          overflowX: "auto",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {BRAND_TABS.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              style={{
                flexShrink: 0,
                padding: "clamp(12px,1.8vh,16px) clamp(14px,2vw,24px)",
                fontSize: "clamp(0.72rem,0.62rem+0.35vw,0.82rem)",
                fontWeight: 600,
                letterSpacing: "0.06em",
                fontFamily: "'Poppins', sans-serif",
                color: isActive ? "#ffffff" : "rgba(0,0,0,0.45)",
                background: isActive ? "#111111" : "transparent",
                border: "none",
                borderRadius: "0",
                cursor: "pointer",
                transition: "color 0.2s ease, background 0.2s ease",
                whiteSpace: "nowrap",
                position: "relative",
              }}
            >
              {tab.label}
              {isActive && (
                <motion.span
                  layoutId="brand-underline"
                  style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "2px", background: tab.accent }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════ */
export function PangulinoPage() {
  const { t } = useLang();

  useSEO({
    title: "Marcas que Representamos — Pangulino, Nergytech & ag55 | Gasosa Auto Agro",
    description: "Conheça as marcas da Gasosa Auto Agro: ag55 (peças automóveis), Pangulino (ferramentas agrícolas) e Nergytech (representação exclusiva de lubrificantes premium em Angola).",
    path: "/nossas-marcas",
    breadcrumb: { name: "Marcas que Representamos", path: "/nossas-marcas" },
    schema: [PANGULINO_PRODUCT_SCHEMA],
  });

  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeBrand, setActiveBrand] = useState<BrandId>("todas");
  const [scrolledPast, setScrolledPast] = useState(false);
  const p = t.pangulino;

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroTitleY         = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroOverlayOpacity = useTransform(heroScroll, [0, 0.8], [0.62, 0.88]);

  useEffect(() => {
    function onScroll() {
      setScrolledPast(window.scrollY > window.innerHeight * 0.75);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="w-full flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>

      {/* ── Header ── */}
      <NavAccentCtx.Provider value={GREEN}>
      <NavThemeCtx.Provider value={!scrolledPast}>
        <header
          className="fixed top-0 left-0 right-0 z-50"
          style={{
            background: scrolledPast ? "#ffffff" : "transparent",
            borderBottom: scrolledPast ? "1px solid rgba(0,0,0,0.1)" : "none",
            transition: "background 0.35s ease, border-color 0.35s ease",
          }}
        >
          <div className="w-full flex items-center justify-between"
            style={{ maxWidth: "1600px", margin: "0 auto", padding: "clamp(12px,2vh,22px) clamp(16px,2vw,32px)" }}>
            <Link href="/" className="flex items-center">
              <NavLogo style={{ height: "clamp(32px,4.5vw,48px)" }} />
            </Link>
            <nav className="hidden lg:flex items-center gap-3">
              <div className="flex items-center gap-0.5">
                {t.nav.map((item) => <NavPill key={item} item={item} />)}
              </div>
              <LangDropdown />
            </nav>
            <motion.button
              className="lg:hidden"
              style={{ padding: "clamp(6px,1.2vw,10px)" }}
              animate={{ color: scrolledPast ? "#111111" : "#ffffff" }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t.mobile.openMenu}
            >
              <Menu style={{ width: "clamp(20px,3vw,26px)", height: "clamp(20px,3vw,26px)" }} />
            </motion.button>
          </div>
        </header>
      </NavThemeCtx.Provider>
      </NavAccentCtx.Provider>

      <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* ── Hero ── */}
      <div ref={heroRef} style={{ position: "relative", width: "100%", height: "100dvh", minHeight: "560px", overflow: "hidden", background: DARK, display: "flex", alignItems: "flex-end", justifyContent: "flex-start" }}>
        <img src={heroImg} alt="Marcas que Representamos — Gasosa Auto Agro" loading="eager" fetchPriority="high" decoding="async"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%", filter: "saturate(0.7)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(45,122,34,0.35) 0%,transparent 60%)", zIndex: 1 }} />
        <motion.div style={{ position: "absolute", inset: 0, background: "#000", opacity: heroOverlayOpacity, zIndex: 1 }} />
        {/* top vignette so header is always legible on the dark hero */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "180px", background: "linear-gradient(to bottom,rgba(0,0,0,0.55) 0%,transparent 100%)", zIndex: 2, pointerEvents: "none" }} />

        <motion.div style={{ position: "relative", zIndex: 2, y: heroTitleY, width: "100%", maxWidth: "1280px", boxSizing: "border-box", padding: "clamp(32px,5vw,80px) clamp(20px,5vw,80px)", paddingBottom: "clamp(60px,9vh,110px)" }}>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.16,1,0.3,1], delay: 0.1 }}
            style={{ fontSize: "clamp(0.65rem,0.55rem+0.4vw,0.8rem)", fontWeight: 600, color: GREEN, letterSpacing: "0.18em", textTransform: "uppercase", margin: "0 0 14px" }}>
            {p.hero.supra}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 80, damping: 22, delay: 0.15 }}
            style={{ fontSize: "clamp(4rem, 1.5rem + 8vw, 9rem)", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.04em", lineHeight: 0.88, margin: "0 0 32px", maxWidth: "1200px" }}>
            {p.hero.heading}
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.0, ease: [0.16,1,0.3,1], delay: 0.38 }}>
            <p style={{ fontSize: "clamp(0.88rem,0.72rem+0.6vw,1.1rem)", fontWeight: 500, color: "rgba(255,255,255,0.88)", letterSpacing: "0.01em", margin: "0 0 6px" }}>{p.hero.sub1}</p>
            <p style={{ fontSize: "clamp(0.82rem,0.68rem+0.5vw,1rem)", fontWeight: 400, color: "rgba(255,255,255,0.52)", letterSpacing: "0.01em", margin: 0 }}>{p.hero.sub2}</p>
          </motion.div>
        </motion.div>

        {/* scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.8 }}
          style={{ position: "absolute", bottom: "clamp(28px,4vh,48px)", left: "50%", transform: "translateX(-50%)", zIndex: 2 }}>
          <motion.div animate={{ y: [0,8,0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: "1px", height: "48px", background: "linear-gradient(to bottom,transparent,rgba(255,255,255,0.45))" }} />
        </motion.div>
      </div>

      {/* ── Brand Filter Tab Bar ── */}
      <BrandFilterBar active={activeBrand} onChange={setActiveBrand} />

      {/* ── Brand Content ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeBrand}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: [0.16,1,0.3,1] }}
        >
          {activeBrand === "todas"     && <TodasSection onSelect={setActiveBrand} />}
          {activeBrand === "ag55"      && <Ag55Section />}
          {activeBrand === "pangulino" && <PangulinoSection />}
          {activeBrand === "nergytech" && <NergySection />}
        </motion.div>
      </AnimatePresence>

      <Footer />
    </div>
  );
}
