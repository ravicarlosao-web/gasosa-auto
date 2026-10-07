import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { NavLogo } from "../components/layout/NavLogo";
import { NOTICIAS_IMGS } from "../data/constants";
import { LazyImage } from "../components/ui/lazy-image";
import { NavThemeCtx } from "../lib/nav-theme";
import { NavPill } from "../components/layout/NavPill";
import { LangDropdown } from "../components/layout/LangDropdown";
import { MobileMenu } from "../components/layout/MobileMenu";
import { Footer } from "../components/layout/Footer";
import { useLang } from "../i18n";
import { useSEO } from "../lib/use-seo";

type NoticiaBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "image"; src: string; caption?: string };

const NOTICIAS_ARTICLES: {
  img: string;
  categoria: string;
  titulo: string;
  resumo: string;
  data?: string;
  conteudo: NoticiaBlock[];
}[] = [
  {
    img: NOTICIAS_IMGS[0],
    categoria: "Institucional",
    titulo: "Abertura da loja em Luanda",
    resumo: "Em janeiro de 2026, a Gasosa Auto Agro inaugurou a sua loja em Luanda, ampliando a sua presença e aproximando os seus produtos e serviços dos clientes da capital.",
    data: "Janeiro de 2026",
    conteudo: [],
  },
  {
    img: NOTICIAS_IMGS[1],
    categoria: "Institucional",
    titulo: "Novas instalações no Lubango em fase final de construção",
    resumo: "As obras das novas instalações da Gasosa Auto Agro no Lubango estão quase concluídas. Este investimento permitirá ampliar a capacidade operacional e oferecer melhores condições de atendimento aos nossos clientes.",
    conteudo: [],
  },
];

function NoticiaDrawer({
  article,
  onClose,
}: {
  article: (typeof NOTICIAS_ARTICLES)[0] | null;
  onClose: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [winW, setWinW] = useState(() => typeof window !== "undefined" ? window.innerWidth : 1280);
  const { t: drawerLang } = useLang();
  const drawerT = drawerLang.noticias;

  useEffect(() => {
    const onResize = () => setWinW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = winW < 768;

  useEffect(() => {
    if (article && scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [article]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = article ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [article]);

  return (
    <AnimatePresence>
      {article && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
            onClick={onClose}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.52)", zIndex: 300, cursor: "pointer" }}
          />

          <motion.div
            ref={scrollRef}
            initial={isMobile ? { y: "100%" } : { x: "100%" }}
            animate={isMobile
              ? { y: 0, transition: { type: "tween", duration: 0.62, ease: [0.16, 1, 0.3, 1] } }
              : { x: 0, transition: { type: "tween", duration: 0.78, ease: [0.16, 1, 0.3, 1] } }
            }
            exit={isMobile
              ? { y: "100%", transition: { type: "tween", duration: 0.36, ease: [0.4, 0, 1, 1] } }
              : { x: "100%", transition: { type: "tween", duration: 0.42, ease: [0.4, 0, 1, 1] } }
            }
            style={isMobile ? {
              position: "fixed", bottom: 0, left: 0, width: "100%", height: "92vh",
              borderRadius: "20px 20px 0 0", background: "#ffffff", zIndex: 301,
              overflowY: "auto", fontFamily: "'Poppins', sans-serif",
            } : {
              position: "fixed", top: 0, right: 0, width: "clamp(320px, 55vw, 860px)",
              height: "100vh", background: "#ffffff", zIndex: 301,
              overflowY: "auto", fontFamily: "'Poppins', sans-serif",
            }}
          >
            {isMobile && (
              <div style={{ display: "flex", justifyContent: "center", paddingTop: "14px", paddingBottom: "2px", flexShrink: 0 }}>
                <div style={{ width: "40px", height: "4px", borderRadius: "99px", background: "rgba(0,0,0,0.18)" }} />
              </div>
            )}

            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              style={{
                position: "sticky", top: isMobile ? "12px" : "20px", float: "right",
                marginRight: "20px", marginTop: isMobile ? "12px" : "20px",
                width: "44px", height: "44px", borderRadius: "50%", background: "#111111",
                color: "#ffffff", border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10, flexShrink: 0,
              }}
            >
              <X style={{ width: "16px", height: "16px" }} />
            </motion.button>

            <div style={{ clear: "both", padding: "clamp(48px, 7vh, 80px) clamp(28px, 5vw, 64px) clamp(24px, 4vh, 40px)", textAlign: "center" }}>
              <span style={{ display: "inline-block", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.12em", color: "rgba(0,0,0,0.6)", background: "rgba(0,0,0,0.08)", padding: "5px 14px", borderRadius: "99px", marginBottom: "22px", textTransform: "uppercase" }}>
                {article.categoria}
              </span>

              <h1 style={{ fontSize: "clamp(1.45rem, 1.0rem + 2.2vw, 2.6rem)", fontWeight: 500, color: "#111111", lineHeight: 1.18, letterSpacing: "-0.025em", margin: "0 auto 16px", maxWidth: "600px" }}>
                {article.titulo}
              </h1>

              {article.data && (
                <p style={{ fontSize: "0.8rem", color: "rgba(0,0,0,0.38)", marginBottom: "36px", letterSpacing: "0.02em" }}>
                  {article.data}
                </p>
              )}

              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.78rem", color: "rgba(0,0,0,0.38)", letterSpacing: "0.04em" }}>
                {drawerT.continuarLer}
              </div>
            </div>

            <div style={{ width: "100%", overflow: "hidden" }}>
              <LazyImage
                src={article.img}
                alt={article.titulo}
                aspectRatio="16/9"
                loading="lazy"
                shimmerColor="#e8e0d8"
              />
            </div>

            <div style={{ padding: "clamp(28px, 5vw, 56px) clamp(28px, 5vw, 64px) clamp(56px, 9vw, 100px)" }}>
              <p style={{ fontSize: "clamp(1rem, 0.88rem + 0.5vw, 1.2rem)", color: "#111111", lineHeight: 1.8, marginBottom: "40px", fontWeight: 400 }}>
                {article.resumo}
              </p>

              {article.conteudo.map((block, i) =>
                block.type === "heading" ? (
                  <h2 key={i} style={{ fontSize: "clamp(1.05rem, 0.9rem + 0.75vw, 1.45rem)", fontWeight: 500, color: "#111111", margin: "44px 0 18px", letterSpacing: "-0.02em", lineHeight: 1.3 }}>
                    {block.text}
                  </h2>
                ) : block.type === "paragraph" ? (
                  <p key={i} style={{ fontSize: "clamp(0.88rem, 0.82rem + 0.28vw, 1rem)", color: "rgba(0,0,0,0.68)", lineHeight: 1.82, marginBottom: "28px" }}>
                    {block.text}
                  </p>
                ) : block.type === "image" ? (
                  <div key={i} style={{ margin: "40px 0" }}>
                    <div style={{ borderRadius: "12px", overflow: "hidden" }}>
                      <img src={block.src} alt={block.caption ?? ""} loading="lazy" decoding="async" style={{ width: "100%", display: "block", objectFit: "cover" }} />
                    </div>
                    {block.caption && (
                      <p style={{ fontSize: "0.7rem", color: "rgba(0,0,0,0.36)", textAlign: "center", marginTop: "10px", letterSpacing: "0.02em" }}>
                        {block.caption}
                      </p>
                    )}
                  </div>
                ) : null
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function NoticiasCategorySection({
  titulo,
  articles,
  viewport,
  onSelect,
}: {
  titulo: string;
  articles: typeof NOTICIAS_ARTICLES;
  viewport: { once: boolean; amount: number };
  onSelect?: (a: (typeof NOTICIAS_ARTICLES)[0]) => void;
}) {
  const PAD = { paddingLeft: "clamp(20px, 5vw, 80px)", paddingRight: "clamp(20px, 5vw, 80px)" };
  const WRAP = { maxWidth: "1400px", margin: "0 auto", ...PAD };
  const { t: catLang } = useLang();
  const [winW, setWinW] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 1280));
  useEffect(() => {
    const onResize = () => setWinW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section style={{ ...WRAP, marginBottom: "clamp(64px, 9vw, 120px)" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: "20px", marginBottom: "clamp(24px, 3.5vw, 44px)" }}>
        <motion.h2
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontSize: "clamp(1.5rem, 1rem + 2.5vw, 3.2rem)", fontWeight: 500, color: "#111111", letterSpacing: "-0.025em", margin: 0, lineHeight: 1 }}
        >
          {titulo}
        </motion.h2>
        <motion.a
          href="#"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{ fontSize: "clamp(0.78rem, 0.7rem + 0.3vw, 0.92rem)", color: "rgba(0,0,0,0.45)", textDecoration: "none", whiteSpace: "nowrap", transition: "color 0.2s", letterSpacing: "0.01em" }}
          onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = "#111111")}
          onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(0,0,0,0.45)")}
        >
          {catLang.noticias.verTodos}
        </motion.a>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: winW < 580 ? "1fr" : winW < 900 ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
          gap: "clamp(10px, 1.8vw, 20px)",
        }}
      >
        {articles.map((article, i) => (
          <motion.article
            key={i}
            onClick={() => onSelect?.(article)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ type: "spring", stiffness: 80, damping: 20, delay: i * 0.07 }}
            style={{
              borderRadius: "14px", overflow: "hidden", background: "#f5f5f5",
              cursor: "pointer", display: "flex", flexDirection: "column",
              gridRow: i === 0 && winW >= 900 ? "span 2" : undefined,
            }}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            <LazyImage
              src={article.img}
              alt={article.titulo}
              aspectRatio={i === 0 ? "3/4" : "4/3"}
              loading="lazy"
              shimmerColor="#e8e0d8"
              wrapperStyle={{ flexShrink: 0 }}
              imgStyle={{ transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
            <div style={{ padding: "clamp(14px, 1.8vw, 22px)", display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
              <h3 style={{ fontSize: i === 0 ? "clamp(1rem, 0.85rem + 0.9vw, 1.45rem)" : "clamp(0.88rem, 0.78rem + 0.5vw, 1.08rem)", fontWeight: 600, color: "#111111", lineHeight: 1.28, letterSpacing: "-0.015em", margin: 0 }}>
                {article.titulo}
              </h3>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto", paddingTop: "10px" }}>
                {article.data && <span style={{ fontSize: "0.74rem", color: "rgba(0,0,0,0.38)" }}>{article.data}</span>}
                <span style={{ fontSize: "0.95rem", color: "rgba(0,0,0,0.35)" }}>→</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function NoticiasPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<(typeof NOTICIAS_ARTICLES)[0] | null>(null);
  const [winW, setWinW] = useState(() => typeof window !== "undefined" ? window.innerWidth : 1280);
  const { t } = useLang();

  useSEO({
    title: "Notícias e Novidades — Gasosa Auto Agro",
    description: "Notícias, novidades e actualidades da Gasosa Auto Agro — empresa angolana líder em peças automóveis, lubrificantes Nergytech e ferramentas agrícolas Pangulino.",
    path: "/notícias",
    breadcrumb: { name: "Notícias", path: "/notícias" },
  });

  useEffect(() => {
    const onResize = () => setWinW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = winW < 640;
  const isTablet = winW >= 640 && winW < 1024;
  const tn = t.noticias;

  const filterDefs = [
    { value: "Todos", label: tn.filterAll },
    ...[
      { value: "Automóvel", label: tn.filterAutomovel },
      { value: "Agrícola", label: tn.filterAgricola },
      { value: "Industrial", label: tn.filterIndustrial },
      { value: "Institucional", label: tn.filterInstitucional },
      { value: "Press", label: tn.filterPress },
    ].filter(({ value }) => NOTICIAS_ARTICLES.some((article) => article.categoria === value)),
  ];

  const filtered = activeFilter === "Todos"
    ? NOTICIAS_ARTICLES
    : NOTICIAS_ARTICLES.filter(a => a.categoria === activeFilter);

  const latest = filtered.slice(0, 3);
  const institucional = NOTICIAS_ARTICLES.filter(a => a.categoria === "Institucional" && !latest.includes(a)).slice(0, 3);
  const automovel    = NOTICIAS_ARTICLES.filter(a => a.categoria === "Automóvel" && !latest.includes(a)).slice(0, 3);

  const viewport = { once: true, amount: 0.12 } as const;
  const PAD = { paddingLeft: "clamp(20px, 5vw, 80px)", paddingRight: "clamp(20px, 5vw, 80px)" };
  const WRAP = { maxWidth: "1400px", margin: "0 auto", ...PAD };

  return (
    <div className="w-full flex flex-col" style={{ fontFamily: "'Poppins', sans-serif", background: "#ffffff" }}>

      {/* ── Header ── */}
      <NavThemeCtx.Provider value={false}>
        <header
          className="fixed top-0 left-0 right-0 z-50"
          style={{
            background: "rgba(245,239,233,0.92)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
          }}
        >
        <div
          className="w-full flex items-center justify-between"
          style={{
            maxWidth: "1600px",
            margin: "0 auto",
            padding: "clamp(12px, 2vh, 22px) clamp(16px, 2vw, 32px)",
          }}
        >
          <Link href="/" className="flex items-center">
            <NavLogo style={{ height: "clamp(38px, 5.5vw, 58px)" }} />
          </Link>
          <nav className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-0.5">
              {t.nav.map((item) => (
                <NavPill key={item} item={item} />
              ))}
            </div>
            <LangDropdown />
          </nav>
          <button
            className="lg:hidden"
            style={{ padding: "clamp(6px, 1.2vw, 10px)", color: "#111111", background: "none", border: "none", cursor: "pointer" }}
            onClick={() => setMobileMenuOpen(true)}
            aria-label={t.mobile.openMenu}
          >
            <Menu style={{ width: "clamp(20px, 3vw, 26px)", height: "clamp(20px, 3vw, 26px)" }} />
          </button>
        </div>
        </header>
      </NavThemeCtx.Provider>

      <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* ── Intro ── */}
      <section style={{ paddingTop: "clamp(130px, 18vh, 200px)", paddingBottom: "clamp(56px, 7vw, 96px)", textAlign: "center", ...PAD }}>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 28 }}
          style={{ fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.14em", color: "rgba(0,0,0,0.4)", marginBottom: "28px" }}
        >
          {tn.pageLabel}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 22, delay: 0.07 }}
          style={{ fontSize: "clamp(1.55rem, 0.9rem + 2.8vw, 3.4rem)", fontWeight: 500, color: "#111111", lineHeight: 1.18, letterSpacing: "-0.025em", maxWidth: "1060px", margin: "0 auto 44px" }}
        >
          {tn.pageTitle}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 180, damping: 26, delay: 0.18 }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: isMobile ? "flex-start" : "center",
            overflowX: isMobile ? "auto" : "visible",
            flexWrap: isMobile ? "nowrap" : "wrap",
            gap: "0",
            paddingBottom: isMobile ? "4px" : "0",
            paddingLeft: isMobile ? "clamp(20px, 5vw, 80px)" : "0",
            paddingRight: isMobile ? "clamp(20px, 5vw, 80px)" : "0",
            marginLeft: isMobile ? "clamp(-20px, -5vw, -80px)" : "0",
            marginRight: isMobile ? "clamp(-20px, -5vw, -80px)" : "0",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          } as React.CSSProperties}
        >
          {filterDefs.map(({ value, label }, i) => {
            const isActive = value === activeFilter;
            return (
              <button
                key={value}
                onClick={() => setActiveFilter(value)}
                style={{
                  fontSize: "clamp(0.72rem, 0.65rem + 0.3vw, 0.88rem)",
                  fontWeight: isActive ? 600 : 400,
                  background: isActive ? "#111111" : "transparent",
                  color: isActive ? "#ffffff" : "rgba(0,0,0,0.55)",
                  border: isActive ? "1.5px solid #111111" : "1.5px solid transparent",
                  borderRadius: "99px",
                  padding: "5px 18px",
                  cursor: "pointer",
                  marginRight: i < filterDefs.length - 1 ? "10px" : "0",
                  marginBottom: isMobile ? "0" : "8px",
                  transition: "all 0.2s ease",
                  fontFamily: "'Poppins', sans-serif",
                  letterSpacing: "0.01em",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                {label}
              </button>
            );
          })}
        </motion.div>
      </section>

      {/* ── Últimos Artigos ── */}
      <section style={{ ...WRAP, marginBottom: "clamp(64px, 9vw, 120px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "clamp(24px, 3vw, 40px)" }}>
          <span style={{ fontSize: "0.8rem", fontWeight: 500, color: "rgba(0,0,0,0.5)", letterSpacing: "0.04em" }}>{tn.ultimosArtigos}</span>
          <span style={{ fontSize: "0.85rem", color: "rgba(0,0,0,0.35)" }}>↓</span>
        </div>

        {latest.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
              gap: "clamp(12px, 2vw, 24px)",
            }}
          >
            {latest[0] && (
              <motion.article
                onClick={() => setSelectedArticle(latest[0])}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ type: "spring", stiffness: 85, damping: 22 }}
                style={{ gridColumn: isMobile ? "1" : "span 2", borderRadius: "16px", overflow: "hidden", background: "#f5f5f5", cursor: "pointer", display: "flex", flexDirection: "column" }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.99 }}
              >
                <LazyImage
                  src={latest[0].img}
                  alt={latest[0].titulo}
                  aspectRatio="16/9"
                  loading="lazy"
                  shimmerColor="#e8e0d8"
                  wrapperStyle={{ flexShrink: 0 }}
                  imgStyle={{ transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                />
                <div style={{ padding: "clamp(20px, 2.5vw, 32px)", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.14em", color: "#F5A000", textTransform: "uppercase" }}>{latest[0].categoria}</span>
                  <h2 style={{ fontSize: "clamp(1.15rem, 0.9rem + 1.2vw, 1.9rem)", fontWeight: 600, color: "#111111", lineHeight: 1.25, letterSpacing: "-0.02em", margin: 0 }}>{latest[0].titulo}</h2>
                  <p style={{ fontSize: "clamp(0.82rem, 0.76rem + 0.2vw, 0.95rem)", color: "rgba(0,0,0,0.5)", lineHeight: 1.65, margin: 0 }}>{latest[0].resumo}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "8px" }}>
                    {latest[0].data && <span style={{ fontSize: "0.78rem", color: "rgba(0,0,0,0.4)" }}>{latest[0].data}</span>}
                    <span style={{ fontSize: "1rem", color: "rgba(0,0,0,0.4)" }}>→</span>
                  </div>
                </div>
              </motion.article>
            )}

            {latest.slice(1).map((article, i) => (
              <motion.article
                key={i}
                onClick={() => setSelectedArticle(article)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ type: "spring", stiffness: 85, damping: 22, delay: (i + 1) * 0.07 }}
                style={{ borderRadius: "16px", overflow: "hidden", background: "#f5f5f5", cursor: "pointer", display: "flex", flexDirection: "column" }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.99 }}
              >
                <LazyImage
                  src={article.img}
                  alt={article.titulo}
                  aspectRatio="4/3"
                  loading="lazy"
                  shimmerColor="#e8e0d8"
                  wrapperStyle={{ flexShrink: 0 }}
                  imgStyle={{ transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                />
                <div style={{ padding: "clamp(16px, 2vw, 24px)", display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
                  <span style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.14em", color: "#F5A000", textTransform: "uppercase" }}>{article.categoria}</span>
                  <h3 style={{ fontSize: "clamp(0.95rem, 0.82rem + 0.6vw, 1.2rem)", fontWeight: 600, color: "#111111", lineHeight: 1.3, letterSpacing: "-0.015em", margin: 0 }}>{article.titulo}</h3>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto", paddingTop: "12px" }}>
                    {article.data && <span style={{ fontSize: "0.76rem", color: "rgba(0,0,0,0.4)" }}>{article.data}</span>}
                    <span style={{ fontSize: "1rem", color: "rgba(0,0,0,0.4)" }}>→</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {institucional.length > 0 && <NoticiasCategorySection titulo={tn.categoriaInstitucional} articles={institucional} viewport={viewport} onSelect={setSelectedArticle} />}
      {automovel.length > 0 && <NoticiasCategorySection titulo={tn.categoriaAutomovel} articles={automovel} viewport={viewport} onSelect={setSelectedArticle} />}

      {/* ── Newsletter ── */}
      <section style={{ paddingTop: "clamp(80px, 12vw, 160px)", paddingBottom: "clamp(80px, 12vw, 160px)", textAlign: "center", ...PAD }}>
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewport} transition={{ duration: 0.7 }} style={{ marginBottom: "28px", color: "rgba(0,0,0,0.2)", fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1 }}>↖</motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          style={{ fontSize: "clamp(1.8rem, 1.2rem + 3vw, 4rem)", fontWeight: 500, color: "#111111", lineHeight: 1.2, letterSpacing: "-0.025em", maxWidth: "680px", margin: "0 auto 40px" }}
        >
          {tn.newsletterTitle}
        </motion.h2>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={e => { e.preventDefault(); if (email.trim()) setSubscribed(true); }}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}
        >
          {subscribed ? (
            <motion.p initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ fontSize: "1rem", fontWeight: 500, color: "#003591" }}>
              {tn.newsletterSuccess}
            </motion.p>
          ) : (
            <>
              <div style={{ position: "relative", width: "100%", maxWidth: "480px" }}>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder={tn.emailPlaceholder}
                  required
                  style={{ width: "100%", padding: "16px 24px", borderRadius: "99px", border: "1.5px solid rgba(0,0,0,0.15)", background: "transparent", fontSize: "0.93rem", color: "#111111", fontFamily: "'Poppins', sans-serif", outline: "none", transition: "border-color 0.2s", boxSizing: "border-box" }}
                  onFocus={e => (e.currentTarget.style.borderColor = "#111111")}
                  onBlur={e => (e.currentTarget.style.borderColor = "rgba(0,0,0,0.15)")}
                />
              </div>
              <button
                type="submit"
                style={{ padding: "14px 36px", borderRadius: "99px", background: "#111111", color: "#ffffff", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.06em", border: "none", cursor: "pointer", fontFamily: "'Poppins', sans-serif", transition: "background 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#003591")}
                onMouseLeave={e => (e.currentTarget.style.background = "#111111")}
              >
                {tn.subscribeBtn}
              </button>
            </>
          )}
          <p style={{ fontSize: "0.72rem", color: "rgba(0,0,0,0.4)", maxWidth: "400px", lineHeight: 1.6, margin: 0 }}>
            {tn.privacyText}{" "}
            <a href="#" style={{ color: "rgba(0,0,0,0.55)", textDecoration: "underline" }}>{tn.privacyLink}</a>.
          </p>
        </motion.form>
      </section>

      <Footer />
      <NoticiaDrawer article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </div>
  );
}
