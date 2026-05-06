"use client";
import { useEffect, useRef, useState } from "react";
import React from "react";

// ─── Utility: useInView hook ───────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible] as const;
}

// ─── Floating particles background ─────────────────────────────────────────
function Particles() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const particles = Array.from({ length: 22 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    delay: Math.random() * 8,
    duration: Math.random() * 10 + 12,
    opacity: Math.random() * 0.4 + 0.1,
  }));

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            bottom: "-10px",
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: "#FFD600",
            opacity: p.opacity,
            animation: `floatUp ${p.duration}s ${p.delay}s infinite linear`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Animated ticker bar ────────────────────────────────────────────────────
function TickerBar() {
  const items = [
    "BTC/USD +2.4%",
    "ETH/USD +1.8%",
    "GOLD +0.6%",
    "S&P500 +0.9%",
    "AAPL +1.2%",
    "EUR/USD +0.3%",
    "Top Trader: +127% ROI",
    "Copy Trading: Live Now ✦",
  ];

  const doubled = [...items, ...items];

  return (
    <div
      style={{
        background: "#FFD600",
        color: "#0A0A0A",
        overflow: "hidden",
        whiteSpace: "nowrap",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: 1,
        padding: "6px 0",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ display: "inline-block", animation: "ticker 28s linear infinite" }}>
        {doubled.map((ticker, index) => (
          <span key={index} style={{ marginRight: 40 }}>
            ▲ {ticker}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Navbar ─────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: "sticky",
        top: 24,
        zIndex: 99,
        background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,214,0,0.15)" : "none",
        transition: "all 0.4s ease",
        padding: "12px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div
          style={{
            width: 28,
            height: 28,
            background: "#FFD600",
            borderRadius: 6,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            fontWeight: 900,
            color: "#0A0A0A",
          }}
        >
          C
        </div>
        <span
          style={{
            color: "#FFD600",
            fontWeight: 800,
            fontSize: 15,
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: 2,
          }}
        >
          TRADISCORD
        </span>
      </div>
      <a
        href="#start"
        style={{
          background: "#FFD600",
          color: "#0A0A0A",
          padding: "8px 18px",
          borderRadius: 999,
          fontSize: 12,
          fontWeight: 800,
          textDecoration: "none",
          letterSpacing: 0.5,
          boxShadow: "0 0 16px rgba(255,214,0,0.4)",
        }}
      >
        Start Now →
      </a>
    </nav>
  );
}

// ─── HERO ───────────────────────────────────────────────────────────────────
function Hero() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let n = 0;
    const interval = setInterval(() => {
      n += 127;
      if (n >= 47320) {
        setCount(47320);
        clearInterval(interval);
      } else {
        setCount(n);
      }
    }, 18);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#0A0A0A",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 16px 40px",
        overflow: "hidden",
        textAlign: "center",
      }}
      className="hero-section"
    >
      <Particles />

      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 280,
          height: 280,
          background: "radial-gradient(circle, rgba(255,214,0,0.18) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <h1
        style={{
          color: "#FFFFFF",
          fontSize: "clamp(42px, 12vw, 72px)",
          fontFamily: "'Bebas Neue', sans-serif",
          lineHeight: 1.1,
          letterSpacing: 2,
          marginBottom: 24,
          animation: "fadeInUp 0.8s 0.1s ease both",
          textAlign: "center",
        }}
        className="hero-title"
      >
        MAKE MONEY WHILE
        <br />
        <span
          style={{
            color: "#FFD600",
            textShadow: "0 0 50px rgba(255,214,0,0.6)",
            animation: "pulse 3s infinite, glow 2s infinite",
          }}
        >
          SLEEPING
        </span>
      </h1>

      <p
        style={{
          color: "rgba(255,255,255,0.8)",
          fontSize: 18,
          lineHeight: 1.6,
          maxWidth: 480,
          marginBottom: 24,
          animation: "fadeInUp 0.8s 0.3s ease both",
          textAlign: "center",
        }}
        className="hero-subtitle"
      >
        Copy trading lets you automatically mirror the trades of expert traders. Your account grows 24/7 while you live your life. No charts, no stress, just profits.
      </p>

      <div
        style={{
          background: "linear-gradient(135deg, rgba(255,214,0,0.15), rgba(255,214,0,0.08))",
          border: "2px solid rgba(255,214,0,0.3)",
          borderRadius: 16,
          padding: "16px 20px",
          marginBottom: 32,
          animation: "fadeInUp 0.8s 0.4s ease both",
          boxShadow: "0 0 20px rgba(255,214,0,0.2)",
        }}
        className="bonus-banner"
      >
        <p
          style={{
            color: "#FFD600",
            fontSize: 16,
            fontWeight: 800,
            textAlign: "center",
            margin: 0,
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
          className="bonus-text"
        >
          🎁 Join to get up to $100 deposit bonus!
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          width: "100%",
          maxWidth: 300,
          animation: "fadeInUp 0.8s 0.45s ease both",
        }}
        className="cta-buttons"
      >
        <a
          id="start"
          href="https://partner.bybit.com/b/tradepreneur"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "#FFD600",
            color: "#0A0A0A",
            padding: "16px 24px",
            borderRadius: 14,
            fontWeight: 900,
            fontSize: 16,
            textDecoration: "none",
            textAlign: "center",
            boxShadow: "0 0 32px rgba(255,214,0,0.45)",
            animation: "pulse 2.5s 1s infinite",
          }}
          className="cta-button"
        >
          🚀 Start Copy Trading Now
        </a>
        <a
          href="#how"
          style={{
            background: "transparent",
            color: "#FFD600",
            border: "1px solid rgba(255,214,0,0.4)",
            padding: "14px 24px",
            borderRadius: 14,
            fontWeight: 700,
            fontSize: 14,
            textDecoration: "none",
            textAlign: "center",
          }}
          className="secondary-button"
        >
          See How It Works ↓
        </a>
      </div>

      <div
        style={{
          marginTop: 44,
          display: "flex",
          alignItems: "center",
          gap: 12,
          animation: "fadeInUp 0.8s 0.6s ease both",
        }}
      >
        <div style={{ display: "flex" }}>
          {[1, 2, 3, 4].map((item, index) => (
            <div
              key={item}
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                border: "2px solid #0A0A0A",
                background: `hsl(${item * 40}, 70%, 60%)`,
                marginLeft: index > 0 ? -8 : 0,
                fontSize: 11,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontWeight: 700,
              }}
            >
              {["A", "B", "C", "D"][index]}
            </div>
          ))}
        </div>
        <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 13 }}>
          <span style={{ color: "#FFD600", fontWeight: 700 }}>{count.toLocaleString()}+</span> traders already earning
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 24,
          left: "50%",
          transform: "translateX(-50%)",
          animation: "bounce 1.8s infinite",
        }}
      >
        <div
          style={{
            width: 24,
            height: 36,
            border: "2px solid rgba(255,214,0,0.4)",
            borderRadius: 12,
            display: "flex",
            justifyContent: "center",
            paddingTop: 6,
          }}
        >
          <div
            style={{
              width: 4,
              height: 8,
              background: "#FFD600",
              borderRadius: 2,
              animation: "scrollDot 1.8s infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}

// ─── PROBLEM SECTION ────────────────────────────────────────────────────────
function ProblemSection() {
  const [ref, visible] = useInView();
  const pains = [
    {
      icon: "📊",
      title: "Trading is overwhelming",
      desc: "Charts, indicators, signals... it takes years to master.",
    },
    {
      icon: "💸",
      title: "Most traders lose money",
      desc: "Over 70% of retail traders lose. The odds are stacked against you.",
    },
    {
      icon: "⏰",
      title: "Markets never sleep",
      desc: "You can't monitor 24/7 trades while living your life.",
    },
    {
      icon: "🧠",
      title: "Emotions ruin decisions",
      desc: "Fear and greed destroy even good strategies every time.",
    },
  ];

  return (
    <section
      ref={ref}
      style={{
        background: "#111111",
        padding: "60px 16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: "linear-gradient(90deg, transparent, #FFD600, transparent)",
        }}
      />

      <div
        style={{
          textAlign: "center",
          marginBottom: 40,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.7s ease",
        }}
      >
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(32px, 10vw, 48px)",
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: 2,
            marginTop: 8,
            animation: "slideInLeft 0.8s ease",
          }}
        >
          TRADING IS HARD
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          maxWidth: 480,
          margin: "0 auto",
        }}
        className="grid-2"
      >
        {[
          { icon: "📊", title: "Complex Charts", desc: "Hours learning indicators" },
          { icon: "💸", title: "Lose Money", desc: "Most traders fail" },
          { icon: "⏰", title: "24/7 Monitoring", desc: "Can't sleep on profits" },
          { icon: "🧠", title: "Emotional Trading", desc: "Fear destroys gains" },
        ].map((pain, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16,
              padding: "20px 16px",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(40px)",
              transition: `all 0.6s ${0.1 * index + 0.2}s ease`,
              animation: visible ? `scaleIn 0.5s ${0.1 * index + 0.3}s ease both` : "none",
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>{pain.icon}</div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 13, marginBottom: 6 }}>{pain.title}</div>
            <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, lineHeight: 1.5 }}>{pain.desc}</div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 32,
          textAlign: "center",
          opacity: visible ? 1 : 0,
          transition: "all 0.7s 0.6s ease",
        }}
      >
        <div
          style={{
            background: "rgba(255,214,0,0.08)",
            border: "1px solid rgba(255,214,0,0.25)",
            borderRadius: 16,
            padding: "24px",
            maxWidth: 380,
            margin: "0 auto",
          }}
        >
          <p style={{ color: "#FFD600", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
            The Solution: Copy Trading
          </p>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 1.6 }}>
            Skip the learning curve. Mirror expert traders automatically.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── WHAT IS COPY TRADING ───────────────────────────────────────────────────
function WhatIsSection() {
  const [ref, visible] = useInView();
  const steps = [
    { icon: "🔗", label: "Connect Account" },
    { icon: "👨‍💼", label: "Pick Expert" },
    { icon: "🤖", label: "Auto Mirror" },
    { icon: "💰", label: "Earn Profits" },
  ];

  return (
    <section ref={ref} style={{ background: "#0A0A0A", padding: "60px 16px" }}>
      <div
        style={{
          textAlign: "center",
          marginBottom: 40,
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(30px)",
          transition: "all 0.7s ease",
        }}
      >
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(32px, 10vw, 48px)",
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: 2,
            marginTop: 8,
            animation: "slideInRight 0.8s ease",
          }}
        >
          HOW IT <span style={{ color: "#FFD600" }}>WORKS</span>
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.55)",
            fontSize: 16,
            maxWidth: 340,
            margin: "16px auto 0",
            lineHeight: 1.7,
          }}
        >
          Mirror expert traders automatically. Your account copies their every move.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
          flexWrap: "nowrap",
          maxWidth: 440,
          margin: "0 auto 32px",
        }}
        className="step-container"
      >
        {[
          { icon: "🔗", label: "Connect" },
          { icon: "👨‍💼", label: "Choose Expert" },
          { icon: "🤖", label: "Auto Copy" },
          { icon: "💰", label: "Profit" },
        ].map((step, index) => (
          <React.Fragment key={index}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                flex: 1,
                opacity: visible ? 1 : 0,
                transform: visible ? "scale(1)" : "scale(0.7)",
                transition: `all 0.5s ${0.15 * index + 0.2}s cubic-bezier(0.34,1.56,0.64,1)`,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "rgba(255,214,0,0.12)",
                  border: "2px solid rgba(255,214,0,0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  marginBottom: 8,
                }}
                className="step-icon"
              >
                {step.icon}
              </div>
              <div style={{ color: "#fff", fontSize: 12, fontWeight: 700, textAlign: "center", lineHeight: 1.3 }}>
                {step.label}
              </div>
            </div>
            {index < 3 && (
              <div
                style={{
                  width: 24,
                  height: 2,
                  background: "rgba(255,214,0,0.35)",
                  flexShrink: 0,
                  position: "relative",
                  top: -12,
                }}
              >
                <div style={{ position: "absolute", right: -6, top: -6, color: "#FFD600", fontSize: 12 }}>▶</div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

    </section>
  );
}

// ─── HOW IT WORKS ───────────────────────────────────────────────────────────
function HowItWorks() {
  const [ref, visible] = useInView();
  const steps = [
    {
      n: "01",
      icon: "📋",
      title: "Sign Up Free",
      desc: "Create account in 2 minutes",
    },
    {
      n: "02",
      icon: "💳",
      title: "Add Funds",
      desc: "Start with $50 minimum",
    },
    {
      n: "03",
      icon: "🔍",
      title: "Pick Trader",
      desc: "Choose from verified experts",
    },
    {
      n: "04",
      icon: "📌",
      title: "Start Copying",
      desc: "One click to begin",
    },
    {
      n: "05",
      icon: "📈",
      title: "Watch Profits",
      desc: "Money grows automatically",
    },
  ];

  return (
    <section ref={ref} id="how" style={{ background: "#111111", padding: "60px 16px", position: "relative" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: "linear-gradient(90deg, transparent, #FFD600, transparent)",
        }}
      />

      <div
        style={{
          textAlign: "center",
          marginBottom: 44,
          opacity: visible ? 1 : 0,
          transition: "all 0.7s ease",
        }}
      >
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(32px, 10vw, 48px)",
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: 2,
            marginTop: 8,
            animation: "slideInLeft 0.8s ease",
          }}
        >
          START IN <span style={{ color: "#FFD600" }}>5 MINUTES</span>
        </h2>
      </div>

      <div style={{ maxWidth: 420, margin: "0 auto", position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: 28,
            top: 20,
            bottom: 20,
            width: 2,
            background: "linear-gradient(180deg, #FFD600, rgba(255,214,0,0.1))",
          }}
        />

        {steps.map((step, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              gap: 16,
              marginBottom: 28,
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-30px)",
              transition: `all 0.6s ${0.12 * index + 0.15}s ease`,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                flexShrink: 0,
                background: "#FFD600",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                zIndex: 1,
                boxShadow: "0 0 20px rgba(255,214,0,0.35)",
              }}
            >
              {step.icon}
            </div>
            <div style={{ paddingTop: 6 }}>
              <div style={{ color: "rgba(255,214,0,0.5)", fontSize: 10, fontWeight: 700, letterSpacing: 2 }}>
                STEP {step.n}
              </div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 15, marginBottom: 4 }}>{step.title}</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, lineHeight: 1.5 }}>{step.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── WHY IT WORKS ───────────────────────────────────────────────────────────
function WhyItWorks() {
  const [ref, visible] = useInView();
  const reasons = [
    {
      icon: "🏆",
      title: "Expert Traders",
      desc: "Full-time professionals with proven track records",
    },
    {
      icon: "🔒",
      title: "Risk Management",
      desc: "Diversify across multiple traders automatically",
    },
    {
      icon: "🤖",
      title: "No Emotions",
      desc: "Remove fear and greed from trading decisions",
    },
    {
      icon: "📊",
      title: "Real Results",
      desc: "Transparent performance you can verify",
    },
  ];

  const stats = [
    { value: "127%", label: "Avg top trader ROI" },
    { value: "24/7", label: "Auto execution" },
    { value: "$50", label: "Min to start" },
    { value: "2 min", label: "Setup time" },
  ];

  return (
    <section ref={ref} style={{ background: "#0A0A0A", padding: "60px 16px" }}>
      <div
        style={{
          textAlign: "center",
          marginBottom: 44,
          opacity: visible ? 1 : 0,
          transition: "all 0.7s ease",
        }}
      >
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(32px, 10vw, 48px)",
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: 2,
            marginTop: 8,
            animation: "slideInRight 0.8s ease",
          }}
        >
          WHY IT <span style={{ color: "#FFD600" }}>WORKS</span>
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          maxWidth: 420,
          margin: "0 auto 36px",
          opacity: visible ? 1 : 0,
          transition: "all 0.7s 0.1s ease",
        }}
      >
        {stats.map((stat, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255,214,0,0.06)",
              border: "1px solid rgba(255,214,0,0.2)",
              borderRadius: 14,
              padding: "18px 12px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                color: "#FFD600",
                fontSize: 28,
                fontWeight: 900,
                fontFamily: "'Bebas Neue', sans-serif",
                letterSpacing: 1,
              }}
            >
              {stat.value}
            </div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 420, margin: "0 auto" }}>
        {reasons.map((reason, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 16,
              padding: "18px 16px",
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(30px)",
              transition: `all 0.6s ${0.12 * index + 0.3}s ease`,
            }}
          >
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 10,
                background: "rgba(255,214,0,0.1)",
                border: "1px solid rgba(255,214,0,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                flexShrink: 0,
              }}
            >
              {reason.icon}
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{reason.title}</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, lineHeight: 1.5 }}>{reason.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── PASSIVE INCOME HOOK ────────────────────────────────────────────────────
function PassiveIncomeSection() {
  const [ref, visible] = useInView();

  return (
    <section
      ref={ref}
      style={{
        background: "linear-gradient(135deg, #1A1400 0%, #0A0A0A 50%, #1A1400 100%)",
        padding: "60px 16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 300,
          height: 300,
          background: "radial-gradient(circle, rgba(255,214,0,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 420,
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          opacity: visible ? 1 : 0,
          transition: "all 0.8s ease",
        }}
      >
        <div style={{ fontSize: 56, marginBottom: 16 }}>🌙</div>
        <h2
          style={{
            color: "#FFD600",
            fontSize: "clamp(32px, 10vw, 48px)",
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: 2,
            marginBottom: 20,
            animation: "slideInLeft 0.8s ease",
          }}
        >
          SLEEP ON PROFITS
        </h2>
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
          Your account trades 24/7 while you live your life. Wake up to more money.
        </p>

        <div style={{ marginBottom: 32 }}>
          <img
            src="/img.jpg"
            alt="Profit money illustration"
            style={{
              width: "100%",
              maxWidth: 300,
              height: "auto",
              borderRadius: 16,
              boxShadow: "0 0 40px rgba(255,214,0,0.3)",
            }}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 24 }}>
          {["💰 Money grows", "😴 While you sleep", "📱 Check anytime"].map((item, index) => (
            <div
              key={index}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12,
                padding: "12px 16px",
                flex: 1,
                textAlign: "center",
                color: "rgba(255,255,255,0.6)",
                fontSize: 14,
                lineHeight: 1.5,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SOCIAL PROOF ───────────────────────────────────────────────────────────
function SocialProof() {
  const [ref, visible] = useInView();
  const testimonials = [
    {
      name: "Sarah M.",
      location: "New York",
      text: "Turned $500 into $2,100 in 3 months. No trading experience needed.",
    },
    {
      name: "David K.",
      location: "London",
      text: "$1,000 became $3,500 in 6 months. Copy trading works.",
    },
    {
      name: "Maria L.",
      location: "Barcelona",
      text: "Quit my job after making $10K profit. This is life-changing.",
    },
  ];

  return (
    <section ref={ref} style={{ background: "#111111", padding: "60px 16px", position: "relative" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: "linear-gradient(90deg, transparent, #FFD600, transparent)",
        }}
      />

      <div
        style={{
          textAlign: "center",
          marginBottom: 40,
          opacity: visible ? 1 : 0,
          transition: "all 0.7s ease",
        }}
      >
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(32px, 10vw, 48px)",
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: 2,
            marginTop: 8,
            animation: "slideInRight 0.8s ease",
          }}
        >
          REAL <span style={{ color: "#FFD600" }}>RESULTS</span>
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 32,
          opacity: visible ? 1 : 0,
          transition: "all 0.7s 0.1s ease",
        }}
      >
        {["🔒 Secure Platform", "✅ Verified Traders", "🌍 150+ Countries", "⚡ Real-Time Sync"].map((badge, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255,214,0,0.08)",
              border: "1px solid rgba(255,214,0,0.2)",
              borderRadius: 999,
              padding: "6px 14px",
              color: "#FFD600",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {badge}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 420, margin: "0 auto" }}>
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16,
              padding: "20px 18px",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: `all 0.6s ${0.1 * index + 0.2}s ease`,
            }}
          >
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 14, lineHeight: 1.6, margin: 0, fontStyle: "italic" }}>
              "{testimonial.text}"
            </p>
            <div style={{ marginTop: 12, textAlign: "right" }}>
              <div style={{ color: "#FFD600", fontWeight: 700, fontSize: 13 }}>{testimonial.name}</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>{testimonial.location}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── FINAL CTA ──────────────────────────────────────────────────────────────
function FinalCTA() {
  const [ref, visible] = useInView();

  return (
    <section
      ref={ref}
      style={{
        background: "#0A0A0A",
        padding: "70px 16px 80px",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
      className="final-cta"
    >
      <Particles />
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 350,
          height: 350,
          background: "radial-gradient(circle, rgba(255,214,0,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          maxWidth: 400,
          margin: "0 auto",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s ease",
        }}
      >
        <div style={{ fontSize: 52, marginBottom: 16 }}>🚀</div>
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(32px, 10vw, 48px)",
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: 2,
            marginBottom: 16,
            animation: "slideInLeft 0.8s ease",
          }}
        >
          START MAKING MONEY
          <br />
          <span style={{ color: "#FFD600" }}>TODAY</span>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>
          Join thousands earning passive income through copy trading.
        </p>

        <div
          style={{
            background: "rgba(255,214,0,0.08)",
            border: "1px solid rgba(255,214,0,0.2)",
            borderRadius: 16,
            padding: 20,
            marginBottom: 28,
          }}
        >
          {[
            "✅ Start with $50",
            "✅ Copy expert traders",
            "✅ Profits 24/7",
            "✅ Withdraw anytime",
          ].map((item, index) => (
            <div key={index} style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, padding: "5px 0", textAlign: "left" }}>
              {item}
            </div>
          ))}
        </div>

        <a
          href="https://partner.bybit.com/b/tradepreneur"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "block",
            background: "#FFD600",
            color: "#0A0A0A",
            padding: "18px 24px",
            borderRadius: 16,
            fontWeight: 900,
            fontSize: 18,
            textDecoration: "none",
            marginBottom: 12,
            boxShadow: "0 0 40px rgba(255,214,0,0.5)",
            animation: visible ? "pulse 2.5s 0.8s infinite" : "none",
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: 2,
          }}
        >
          🚀 START COPY TRADING NOW
        </a>
        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>
          Risk disclosure: Trading involves risk. Only invest what you can afford to lose.
        </p>
      </div>
    </section>
  );
}

// ─── FOOTER ─────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer
      style={{
        background: "#080808",
        borderTop: "1px solid rgba(255,214,0,0.12)",
        padding: "20px 16px",
        textAlign: "center",
      }}
      className="footer"
    >
      <div style={{ color: "#FFD600", fontWeight: 800, fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: 3, marginBottom: 8 }}>
        TRADISCORD
      </div>
      <br />
      <br />
    </footer>
  );
}

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
  
  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  body {
    font-family: 'DM Sans', sans-serif;
    background: #0A0A0A;
    color: #fff;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-50px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(50px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.8); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes glow {
    0%, 100% { text-shadow: 0 0 20px rgba(255,214,0,0.5); }
    50% { text-shadow: 0 0 40px rgba(255,214,0,0.8); }
  }
  @keyframes ticker {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes floatUp {
    0% { transform: translateY(0) scale(1); opacity: 0; }
    10% { opacity: 0.4; }
    90% { opacity: 0.1; }
    100% { transform: translateY(-100vh) scale(0.5); opacity: 0; }
  }
  @keyframes bounce {
    0%, 100% { transform: translateX(-50%) translateY(0); }
    50% { transform: translateX(-50%) translateY(8px); }
  }
  @keyframes scrollDot {
    0%, 100% { transform: translateY(0); opacity: 1; }
    50% { transform: translateY(10px); opacity: 0.3; }
  }
  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 32px rgba(255,214,0,0.45); }
    50% { box-shadow: 0 0 56px rgba(255,214,0,0.75); }
  }

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    section {
      padding: 40px 12px !important;
    }
    
    .hero-section {
      padding: 40px 12px 20px !important;
      min-height: 90vh !important;
    }
    
    .hero-title {
      font-size: clamp(36px, 15vw, 56px) !important;
      margin-bottom: 16px !important;
    }
    
    .hero-subtitle {
      font-size: 16px !important;
      margin-bottom: 20px !important;
      max-width: 100% !important;
    }
    
    .bonus-banner {
      padding: 12px 16px !important;
      margin-bottom: 24px !important;
    }
    
    .bonus-text {
      font-size: 14px !important;
    }
    
    .cta-buttons {
      gap: 8px !important;
      width: 100% !important;
      max-width: 280px !important;
    }
    
    .cta-button {
      padding: 14px 20px !important;
      font-size: 14px !important;
    }
    
    .secondary-button {
      padding: 12px 20px !important;
      font-size: 12px !important;
    }
    
    .grid-2 {
      grid-template-columns: 1fr !important;
      gap: 12px !important;
    }
    
    .step-container {
      gap: 12px !important;
    }
    
    .step-icon {
      width: 48px !important;
      height: 48px !important;
      font-size: 20px !important;
    }
    
    .testimonial-card {
      padding: 16px 14px !important;
    }
    
    .final-cta {
      padding: 50px 12px 60px !important;
    }
    
    .footer {
      padding: 16px 12px !important;
    }
  }

  @media (max-width: 480px) {
    section {
      padding: 32px 10px !important;
    }
    
    .hero-section {
      padding: 32px 10px 16px !important;
    }
    
    .hero-title {
      font-size: clamp(32px, 18vw, 48px) !important;
    }
    
    .bonus-banner {
      padding: 10px 14px !important;
      margin-bottom: 20px !important;
    }
    
    .bonus-text {
      font-size: 13px !important;
    }
    
    .cta-buttons {
      max-width: 260px !important;
    }
    
    .cta-button {
      padding: 12px 18px !important;
      font-size: 13px !important;
    }
    
    .secondary-button {
      padding: 10px 18px !important;
      font-size: 11px !important;
    }
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #0A0A0A; }
  ::-webkit-scrollbar-thumb { background: #FFD600; border-radius: 2px; }
`;

export default function CopyTradingLanding() {
  return (
    <>
      <style>{globalStyles}</style>
      <div style={{ maxWidth: "100vw", background: "#0A0A0A" }}>
        <TickerBar />
        <Navbar />
        <Hero />
        <ProblemSection />
        <WhatIsSection />
        <HowItWorks />
        <WhyItWorks />
        <PassiveIncomeSection />
        <SocialProof />
        <FinalCTA />
        <Footer />
      </div>
    </>
  );
}
