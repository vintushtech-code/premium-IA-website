import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FaqSection from "./FaqSection.jsx";
import ContactSection from "./ContactSection.jsx";
import ClientPortal from "./ClientPortal.jsx";

gsap.registerPlugin(ScrollTrigger);

const TEAM_MEMBERS = [
  {
    id: "raghavendra",
    name: "Raghavendra Kulkarni",
    role: "Principal Officer & Founder • CFA, CFP",
    image: "/assets/team-1.png",
    rotate: "-2.2deg",
    offsetY: "14px",
  },
  {
    id: "meera",
    name: "Meera Deshmukh",
    role: "Compliance & Grievance Officer • ACS",
    image: "/assets/team-2.png",
    rotate: "2deg",
    offsetY: "-10px",
  },
  {
    id: "vikram",
    name: "Vikramaditya Rao",
    role: "Quantitative Research Director • FRM",
    image: "/assets/team-3.png",
    rotate: "-1.6deg",
    offsetY: "12px",
  },
];

const MANDATES = [
  {
    id: "discovery",
    index: "01",
    title: "Discovery & CAS Audit",
    status: "Days 1–3",
    image: "/assets/ia-consultation-family.jpg",
    summary:
      "Review CAMS/KFintech CAS, RSUs, insurance policies, and identify regular-plan commission drag across every family folio.",
    deliverables: ["CAS Scan", "RSU Review", "Commission Drag"],
  },
  {
    id: "risk",
    index: "02",
    title: "Risk Profile & MITC",
    status: "Days 4–10",
    image: "/assets/ia-portfolio-review.jpg",
    summary:
      "Complete CKYC verification, SEBI-mandated Risk Profiling, and sign the transparent Advisory Agreement & MITC.",
    deliverables: ["CKYC Check", "Risk Profile", "Signed MITC"],
  },
  {
    id: "ips",
    index: "03",
    title: "Written IPS & Plan",
    status: "Days 11–20",
    image: "/assets/ia-step3-committee.jpg",
    summary:
      "Receive a binding Investment Policy Statement, 5–7 fund Direct core, and a tax-harvested transition schedule.",
    deliverables: ["Written IPS", "Direct Core", "Switch Schedule"],
  },
  {
    id: "reviews",
    index: "04",
    title: "Quarterly Reviews",
    status: "Ongoing",
    image: "/assets/mandate-retirement.jpg",
    summary:
      "Rolling fund health diagnostics, LTCG harvesting every March, and direct Principal Officer portal access.",
    deliverables: ["Fund Health", "LTCG Harvest", "Portal Access"],
  },
];

const SERVICES_GRID = [
  {
    id: "comprehensive",
    title: "Comprehensive Plan",
    subtitle: "Core Mandate • 2–3 Weeks",
    tag: "₹45,000/yr",
    image: "/assets/mandate-planning.jpg",
    meta: ["Written IPS", "Cashflow", "HLV Audit", "Debt Plan"],
  },
  {
    id: "transition",
    title: "Regular to Direct",
    subtitle: "Portfolio Cleanup • Ongoing",
    tag: "0% Trail",
    image: "/assets/mandate-transition.jpg",
    meta: ["CAS Audit", "Overlap", "₹1.25L LTCG", "5–7 Core"],
  },
  {
    id: "swp",
    title: "3-Bucket SWP",
    subtitle: "Retirement & Longevity",
    tag: "30-Yr Plan",
    image: "/assets/mandate-retirement.jpg",
    meta: ["Arbitrage", "Short Debt", "Direct Equity", "SWP"],
  },
  {
    id: "nri",
    title: "NRI & RNOR Desk",
    subtitle: "Cross-Border Advisory",
    tag: "Global",
    image: "/assets/mandate-nri.jpg",
    meta: ["NRE/NRO", "FCNR", "PFIC-Safe", "FEMA"],
  },
  {
    id: "founders",
    title: "Founders & CXOs",
    subtitle: "RSU & ESOP Liquidity",
    tag: "0.65% AUA",
    image: "/assets/ia-portfolio-review.jpg",
    meta: ["RSU Trim", "Direct Core", "Tax Pack", "Portal"],
  },
  {
    id: "family",
    title: "Family Office",
    subtitle: "₹5Cr+ Multi-Generational",
    tag: "≤ 2.5% Cap",
    image: "/assets/hero-hq.jpg",
    meta: ["Dedicated PO", "Yield Ladder", "Monthly", "Estate"],
  },
];

const TESTIMONIALS = [
  {
    id: "mehta",
    headline: "₹2.4L saved every year in trail commissions",
    quote:
      "“Moving 19 regular funds into a 6-fund Direct core gave us total clarity—without a single sales call or hidden expense.”",
    name: "Arjun & Neha Mehta",
    role: "Tech Executive Family • Mumbai",
    image: "/assets/mandate-planning.jpg",
  },
  {
    id: "nair",
    headline: "22 funds consolidated into 6 Direct cores",
    quote:
      "“For the first time in a decade, we have a binding written IPS and understand exactly why we hold every single rupee.”",
    name: "Priya Nair",
    role: "Founder & CFO • Bengaluru",
    image: "/assets/mandate-transition.jpg",
  },
  {
    id: "kulkarni",
    headline: "30-year SWP ladder built for inflation",
    quote:
      "“Our retirement cashflow is structured bucket by bucket. Market swings no longer disrupt our family’s monthly peace.”",
    name: "Dr. Suresh & Anjali Kulkarni",
    role: "Retired Surgeons • Pune",
    image: "/assets/mandate-retirement.jpg",
  },
  {
    id: "rao",
    headline: "RNOR window planned with zero tax surprises",
    quote:
      "“Returning from Singapore felt daunting until Vintushtech Demo IA sequenced our NRE, NRO, and PFIC-safe India allocations calmly.”",
    name: "Vikramaditya Rao",
    role: "Returning NRI • Hyderabad",
    image: "/assets/mandate-nri.jpg",
  },
  {
    id: "iyer",
    headline: "RSU concentration cut from 64% to 18%",
    quote:
      "“Tax-harvested exits every March de-risked our balance sheet without triggering avoidable capital gains.”",
    name: "Meera Iyer",
    role: "Senior VP Product • Gurugram",
    image: "/assets/hero-hq.jpg",
  },
];

export default function App() {
  const rootRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [testimonialProgress, setTestimonialProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [page, setPage] = useState(() =>
    typeof window !== "undefined" && window.location.pathname.startsWith("/client-portal")
      ? "portal"
      : "home"
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateTo = (targetPage, hash) => {
    setMobileMenuOpen(false);
    setPage(targetPage);

    if (targetPage === "portal") {
      if (window.location.pathname !== "/client-portal") {
        window.history.pushState({ page: "portal" }, "", "/client-portal");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const nextUrl = hash ? `/${hash}` : "/";
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({ page: "home", hash: hash || "" }, "", nextUrl);
    }

    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Sync browser Back/Forward buttons and direct hash loads
  useEffect(() => {
    const onPopState = () => {
      if (window.location.pathname.startsWith("/client-portal")) {
        setPage("portal");
      } else {
        setPage("home");
        const h = window.location.hash;
        if (h) {
          setTimeout(() => {
            const el = document.querySelector(h);
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }, 80);
        }
      }
    };
    window.addEventListener("popstate", onPopState);
    if (page === "home" && window.location.hash) {
      setTimeout(() => {
        const el = document.querySelector(window.location.hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 280);
    }
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    if (page !== "home") return;
    const ctx = gsap.context(() => {
      // Strictly hide "Trust" & hero UI until the home image finishes expanding
      gsap.set("#heroMaskedWord", { y: 260, opacity: 0 });
      gsap.set(".hero-kicker-row", { y: 22, opacity: 0 });
      gsap.set("#heroCtaFloat", { opacity: 0, y: 12 });
      gsap.set("#heroBottomBar", { y: 22, opacity: 0 });
      gsap.set("#siteHeader", { y: -24, opacity: 0 });

      // 1. Sequenced Opening: FIRST expand the house image to fullscreen, THEN reveal "Trust" from behind the roofline!
      const intro = gsap.timeline();
      intro
        .fromTo(
          "#heroFrame",
          { scale: 0.44, borderRadius: "28px", boxShadow: "0 40px 110px rgba(9,40,41,0.18)" },
          { scale: 1, borderRadius: "0px", boxShadow: "0 0 0 rgba(9,40,41,0)", duration: 1.2, ease: "power3.inOut" }
        )
        .to("#heroMaskedWord", { y: 0, opacity: 1, duration: 0.95, ease: "power3.out" }, "+=0.05")
        .to("#siteHeader", { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.72")
        .to(".hero-kicker-row", { y: 0, opacity: 1, duration: 0.65, ease: "power2.out" }, "-=0.55")
        .to("#heroCtaFloat", { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }, "-=0.35")
        .to("#heroBottomBar", { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.4");

      // 2. Scroll-Scrubbed 3D Depth inside Hero (columns stay horizontally aligned with the foundation below!)
      gsap.timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      })
        .to("#heroMaskedWord", { yPercent: 42, ease: "none" }, 0)
        .to("#heroUpperStack", { yPercent: -26, opacity: 0.15, ease: "none" }, 0)
        .to("#heroCtaFloat", { opacity: 0, y: -20, ease: "none" }, 0)
        .to("#heroBottomBar", { opacity: 0, ease: "none" }, 0);

      // 3. Seamless "Strong Foundations" Cross-Section + Subtle Interactive Clouds
      gsap.timeline({
        scrollTrigger: {
          trigger: "#seamClouds",
          start: "top 95%",
          end: "bottom 5%",
          scrub: 2.6,
        },
      })
        .to("#cloudA", { xPercent: -3.2, yPercent: -3.5, ease: "none" }, 0)
        .to("#cloudB", { xPercent: 3.8, yPercent: -2, ease: "none" }, 0)
        .to("#cloudC", { xPercent: -4.5, yPercent: 1.5, ease: "none" }, 0);

      // Very gentle mouse-interactive drift (soft, weighted, calm)
      const qA = gsap.quickTo("#cloudA", "x", { duration: 2.4, ease: "power2.out" });
      const qB = gsap.quickTo("#cloudB", "x", { duration: 2.0, ease: "power2.out" });
      const qC = gsap.quickTo("#cloudC", "x", { duration: 1.7, ease: "power2.out" });
      const qAY = gsap.quickTo("#cloudA", "y", { duration: 2.4, ease: "power2.out" });
      const qCY = gsap.quickTo("#cloudC", "y", { duration: 1.8, ease: "power2.out" });

      const onMouseMove = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        qA(nx * -10);
        qB(nx * 14);
        qC(nx * -18);
        qAY(ny * -4);
        qCY(ny * 6);
      };
      window.addEventListener("mousemove", onMouseMove, { passive: true });

      // Single continuous curvy undulating reveal matching the blueprint's scalloped top curve
      gsap.fromTo(
        "#blueprintImg",
        { opacity: 0.65, scale: 1.02, transformOrigin: "50% 0%" },
        {
          opacity: 1,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".blueprint-seamless-wrap",
            start: "top 88%",
            end: "bottom 66%",
            scrub: 1.5,
          },
        }
      );

      gsap.fromTo(
        "#curvyRevealWave",
        { attr: { transform: "translate(0 -0.82)" } },
        {
          attr: { transform: "translate(0 0.14)" },
          ease: "none",
          scrollTrigger: {
            trigger: ".blueprint-seamless-wrap",
            start: "top 90%",
            end: "bottom 62%",
            scrub: 1.6,
          },
        }
      );

      // 4. Mandates & Fees Reveal
      gsap.from(".mandates-layout", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#mandates",
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });

      // 4. Services Header & Cards Scroll-Appear Choreography
      gsap.fromTo(
        ".services-header h2, .services-header p",
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#services",
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".service-card",
        { y: 56, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: { amount: 0.55, from: "start" },
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".services-grid",
            start: "top 90%",
            end: "center 55%",
            scrub: 1.1,
          },
        }
      );

      // 4B. Smooth Editorial About Scroll Reveal (reaches 100% crisp visibility quickly!)
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#about",
          start: "top 88%",
          end: "top 26%",
          scrub: 0.65,
        },
      });

      aboutTl
        .fromTo(
          ".about-ed-header > *",
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, ease: "power2.out" },
          0
        )
        .fromTo(
          ".about-ed-photo-wrap",
          { clipPath: "inset(0% 100% 0% 0% round 22px)" },
          { clipPath: "inset(0% 0% 0% 0% round 22px)", ease: "power2.out" },
          0.05
        )
        .fromTo(
          ".about-ed-photo-wrap img",
          { scale: 1.08 },
          { scale: 1, ease: "power2.out" },
          0.05
        )
        .fromTo(
          ".about-ed-quote, .about-ed-metrics > div",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.06, ease: "power2.out" },
          0.12
        )
        .fromTo(
          ".about-ed-pillar",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, ease: "power2.out" },
          0.14
        )
        .fromTo(
          ".about-ed-meta-row",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, ease: "power2.out" },
          0.28
        );

      // 4C. Team Section — Pinned Wavy Line Drawing Left → Right (OVER → UNDER → OVER)
      const teamBack = document.querySelector("#teamCurveBack");
      const teamFront = document.querySelector("#teamCurveFront");
      if (teamBack && teamFront) {
        const len = teamFront.getTotalLength();
        gsap.set([teamBack, teamFront], {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        gsap.to([teamBack, teamFront], {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#team",
            start: "top top",
            end: "+=1400",
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 2,
            scrub: 0.7,
          },
        });
      }

      // 5. Scroll-Triggered Horizontal Expanding Testimonials Carousel (slower, silkier pacing on mobile)
      const isMobileViewport = window.matchMedia("(max-width: 768px)").matches;
      ScrollTrigger.create({
        trigger: "#testimonials",
        start: "top top",
        end: isMobileViewport ? "+=4400" : "+=2600",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 3,
        scrub: isMobileViewport ? 1.4 : 0.6,
        onUpdate: (self) => {
          setTestimonialProgress(self.progress);
          const idx = Math.min(
            TESTIMONIALS.length - 1,
            Math.floor(self.progress * TESTIMONIALS.length)
          );
          setActiveTestimonial(idx);
        },
      });

      // Sort & refresh all ScrollTriggers in strict top-to-bottom DOM order so pinned
      // #testimonials and #faq spacers never overlap or miscalculate offsets.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      const refreshTimer = setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 250);

      return () => {
        clearTimeout(refreshTimer);
        window.removeEventListener("mousemove", onMouseMove);
      };
    }, rootRef);

    return () => ctx.revert();
  }, [page]);

  const activeMandate = MANDATES[activeIndex];

  // Full-screen Client Portal shell (uses its own dark forest sidebar & top bar)
  if (page === "portal") {
    return <ClientPortal onExit={() => navigateTo("home")} />;
  }

  return (
    <div ref={rootRef}>
      {/* Global SVG mask definition kept OUTSIDE masked container for cross-browser reliability */}
      <svg width="0" height="0" style={{ position: "absolute", pointerEvents: "none" }} aria-hidden="true">
        <defs>
          <filter id="curveFeather" x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation="0.012" />
          </filter>
          <mask id="blueprintCurveMask" maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
            <rect x="0" y="0" width="1" height="1" fill="#000" />
            {/* Keep top lawn transition permanently visible */}
            <rect x="0" y="0" width="1" height="0.18" fill="#fff" />
            {/* Single continuous scalloped curvy wave matching the blueprint's organic soil cutaway */}
            <path
              id="curvyRevealWave"
              fill="#fff"
              filter="url(#curveFeather)"
              d="M -0.04,-1.2 L 1.04,-1.2 L 1.04,0.88 C 0.96,0.98 0.89,0.80 0.80,0.92 C 0.71,1.04 0.63,0.82 0.54,0.94 C 0.45,1.06 0.36,0.81 0.27,0.93 C 0.18,1.04 0.09,0.82 -0.04,0.92 Z"
            />
          </mask>
        </defs>
      </svg>

      {/* =========================================================
          MINIMALIST FLOATING HEADER
          ========================================================= */}
      <header className={`site-header ${scrolled || page !== "home" ? "scrolled" : ""}`} id="siteHeader">
        <div className="header-inner">
          <a
            href="#hero"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("home");
            }}
          >
            <img
              src="/assets/vintushtech-logo.png"
              alt="Vintushtech Demo IA"
              className="vt-logo-img"
            />
            <span className="brand-name">Vintushtech Demo IA</span>
          </a>

          <nav className="header-nav" aria-label="Primary">
            <a
              href="#hero"
              className="active"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("home");
              }}
            >
              Home
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("home", "#services");
              }}
            >
              Services
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("home", "#about");
              }}
            >
              About
            </a>
            <a
              href="#team"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("home", "#team");
              }}
            >
              Team
            </a>
            <a
              href="/client-portal"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("portal");
              }}
            >
              Client Portal
            </a>
          </nav>

          <div className="header-actions">
            <a
              href="#contact"
              className="btn-pill header-cta-desktop"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("home", "#contact");
              }}
            >
              Book Discovery Call <span aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              className={`mobile-menu-btn ${mobileMenuOpen ? "open" : ""}`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Drawer */}
        <div className={`mobile-nav-drawer ${mobileMenuOpen ? "open" : ""}`} aria-hidden={!mobileMenuOpen}>
          <a href="#hero" onClick={(e) => { e.preventDefault(); navigateTo("home"); }}>Home</a>
          <a href="#services" onClick={(e) => { e.preventDefault(); navigateTo("home", "#services"); }}>Services</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); navigateTo("home", "#about"); }}>About</a>
          <a href="#team" onClick={(e) => { e.preventDefault(); navigateTo("home", "#team"); }}>Team</a>
          <a href="/client-portal" onClick={(e) => { e.preventDefault(); navigateTo("portal"); }}>Client Portal</a>
          <a
            href="#contact"
            className="btn-pill mobile-drawer-cta"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("home", "#contact");
            }}
          >
            Book Discovery Call <span aria-hidden="true">→</span>
          </a>
        </div>
      </header>

      {page === "home" && (
        <>

          {/* =========================================================
          1. OPENING EXPAND & 3D DEPTH-MASKED ARCHITECTURAL HERO
          ========================================================= */}
          <section className="hero-section" id="hero">
            <div className="hero-expand-frame" id="heroFrame">
              {/* Layer 1: Full Golden-Hour Advisory Office Photo */}
              <img
                src="/assets/hero-pavilion.jpg"
                alt="Vintushtech Demo IA Registered Advisory Office"
                className="hero-layer hero-bg"
                id="heroBgImg"
              />

              {/* Layer 2: 3D Masked Typography ("Investment Advisor" tucks cleanly behind the roofline) */}
              <div className="hero-title-wrap">
                <div className="hero-kicker-row" id="heroUpperStack">
                  <span className="hero-side-note mono">SEBI Reg. INA000019482</span>
                  <p className="hero-upper-line">
                    Fee-only <em>fiduciary</em> practice
                  </p>
                  <span className="hero-side-note mono">BASL-2184 • Zero Commission</span>
                </div>
                <h1 className="hero-masked-word" id="heroMaskedWord">
                  Investment Advisor
                </h1>
              </div>

              {/* Layer 3: Building Foreground Mask (transparent sky -> hides lower half of "Trust" behind roofline) */}
              <img
                src="/assets/hero-pavilion-fg.png"
                alt=""
                aria-hidden="true"
                className="hero-layer hero-fg"
                id="heroFgImg"
              />

              {/* Soft bottom gradient for crisp lawn typography */}
              <div className="hero-lawn-scrim" />

              {/* Floating pill CTA centered directly on the building's entrance gate */}
              <div className="hero-cta-floating" id="heroCtaFloat">
                <a href="#services" className="btn-pill">
                  Explore Mandates <span aria-hidden="true">→</span>
                </a>
              </div>

              {/* Bottom Corner Proof & Scroll Cue */}
              <div className="hero-bottom-bar" id="heroBottomBar">
                <div className="hero-proof">
                  <div className="proof-item">
                    <strong>100% Direct</strong>
                    <span>SEBI Fee-Only Plans</span>
                  </div>
                  <div className="proof-item">
                    <strong>₹45,000 / Yr</strong>
                    <span>Flat Annual Retainer + GST</span>
                  </div>
                  <div className="proof-item">
                    <strong>Written IPS</strong>
                    <span>Goal-Anchored Strategy</span>
                  </div>
                </div>
                <a href="#mandates" className="hero-explore mono">
                  First 30 days <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </section>

          {/* =========================================================
          2. SEAMLESS "STRONG FOUNDATIONS" CROSS-SECTION
          Fused directly into the hero lawn with LIVE interactive clouds!
          ========================================================= */}
          <section className="foundations-section" id="foundations">
            {/* Live true-alpha volumetric clouds drifting subtly across the seam */}
            <div className="seam-clouds" id="seamClouds" aria-hidden="true">
              <img src="/assets/cloud-mist.png" alt="" className="cloud-band cloud-band-a" id="cloudA" />
              <img src="/assets/cloud-mist.png" alt="" className="cloud-band cloud-band-b" id="cloudB" />
              <img src="/assets/cloud-mist.png" alt="" className="cloud-band cloud-band-c" id="cloudC" />
            </div>

            <div className="blueprint-seamless-wrap">
              <img
                src="/assets/foundation-blueprint.jpg"
                alt="Structured portfolio foundation diagram representing Vintushtech Demo IA asset allocation and written IPS framework"
                className="blueprint-img"
                id="blueprintImg"
              />
            </div>
          </section>

          {/* =========================================================
          2B. PREMIER ADVISORY SERVICES GRID (3×2 Minimal Cards)
          ========================================================= */}
          <section className="services-section" id="services">
            <div className="services-inner">
              <div className="services-header">
                <h2>
                  Advisory
                  <br />
                  Mandates
                </h2>
                <p>
                  Structured, goal-anchored advice—never ad-hoc tips. Every engagement starts with a SEBI-compliant Risk Profile and a written Investment Policy Statement (IPS).
                </p>
              </div>

              <div className="services-grid">
                {SERVICES_GRID.map((svc) => (
                  <article className="service-card" key={svc.id}>
                    <div className="service-img-wrap">
                      <img src={svc.image} alt={svc.title} />
                    </div>
                    <div className="service-body">
                      <div className="service-main-row">
                        <div className="service-title-col">
                          <h3>{svc.title}</h3>
                          <span className="service-sub">{svc.subtitle}</span>
                        </div>
                        <div className="service-divider" aria-hidden="true" />
                        <div className="service-tag-col mono">{svc.tag}</div>
                      </div>
                      <div className="service-meta">
                        {svc.meta.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================================
          2C. EDITORIAL ABOUT SECTION (Curtain Reveal + Structured Pillars)
          ========================================================= */}
          <section className="about-ed-section" id="about">
            <div className="about-ed-inner">
              <div className="about-ed-header">
                <div>
                  <p className="about-ed-eyebrow mono">Institutional Governance</p>
                  <h2>
                    CFA Institute ethics.
                    <br />
                    SEBI fiduciary law.
                  </h2>
                </div>
                <p className="about-ed-lead">
                  Vintushtech Demo IA was founded in Mumbai to give Indian investors an alternative to commission-driven product pushing—operating on documented rules, rolling-return evidence, and strict conflict-of-interest separation.
                </p>
              </div>

              <div className="about-ed-grid">
                <div className="about-ed-media">
                  <div className="about-ed-photo-wrap">
                    <img src="/assets/ia-about-committee.jpg" alt="Quarterly Investment Committee review at BKC, Mumbai" />
                  </div>
                  <div className="about-ed-caption mono">
                    <span>Quarterly Investment Committee Review • BKC, Mumbai</span>
                    <span>Fee-Only IA</span>
                  </div>

                  <blockquote className="about-ed-quote">
                    &ldquo;In Indian wealth management, the most expensive line item is rarely the fee you see on an invoice—it is the 1.15% trail commission compounding silently against you every year.&rdquo;
                  </blockquote>

                  <div className="about-ed-metrics">
                    <div>
                      <strong className="mono">0%</strong>
                      <span>Product Commissions</span>
                    </div>
                    <div>
                      <strong className="mono">₹1.51L</strong>
                      <span>SEBI Fixed-Fee Cap / Yr</span>
                    </div>
                    <div>
                      <strong className="mono">21 Days</strong>
                      <span>Max Grievance SLA</span>
                    </div>
                  </div>
                </div>

                <div className="about-ed-pillars">
                  <article className="about-ed-pillar">
                    <div className="about-ed-pillar-top">
                      <span className="about-ed-num mono">01</span>
                      <span className="about-ed-tag mono">Zero-Commission Pledge</span>
                    </div>
                    <h3>Fiduciary Standard, Not Sales</h3>
                    <p>
                      Neither Vintushtech Demo IA nor any of its directors, employees, or associates receive distribution commissions, referral fees, or soft-dollar incentives from any AMC, insurer, or brokerage.
                    </p>
                  </article>

                  <article className="about-ed-pillar">
                    <div className="about-ed-pillar-top">
                      <span className="about-ed-num mono">02</span>
                      <span className="about-ed-tag mono">Written IPS</span>
                    </div>
                    <h3>Rules-Based Portfolio Discipline</h3>
                    <p>
                      Every household receives a binding Investment Policy Statement covering Direct-Plan fund selection, rebalancing thresholds, and annual ₹1.25L LTCG harvesting.
                    </p>
                  </article>

                  <article className="about-ed-pillar">
                    <div className="about-ed-pillar-top">
                      <span className="about-ed-num mono">03</span>
                      <span className="about-ed-tag mono">No Custody</span>
                    </div>
                    <h3>Your Capital Stays in Your Name</h3>
                    <p>
                      Investments remain in your own demat account, MFCentral, or AMC folios. Under SEBI IA regulations, we never hold custody of client funds or lock you into products.
                    </p>
                  </article>

                  <div className="about-ed-meta-row mono">
                    <div>
                      <small>SEBI Reg.</small>
                      <strong>INA000019482</strong>
                    </div>
                    <div>
                      <small>BASL ID</small>
                      <strong>BASL-2184</strong>
                    </div>
                    <div>
                      <small>Practice Model</small>
                      <strong>Fee-Only IA</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
          4. INTERACTIVE "ADVISORY MANDATES" (Hover-to-Preview)
          ========================================================= */}
          <section className="mandates-section" id="mandates">
            <div className="mandates-inner">
              <div className="mandates-header">
                <div>
                  <p className="eyebrow mono">Onboarding Process</p>
                  <h2>What happens in your first 30 days.</h2>
                </div>
                <p>
                  Hover or select any step to preview our structured fiduciary process—from initial CAS audit to ongoing quarterly reviews.
                </p>
              </div>

              <div className="mandates-layout">
                {/* Left: Vertical Thumbnail Strip + Large Crossfading Preview Card */}
                <div className="mandates-preview">
                  <div className="thumb-strip" role="tablist" aria-label="Mandate previews">
                    {MANDATES.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIndex}
                        className={`thumb-btn ${idx === activeIndex ? "active" : ""}`}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => setActiveIndex(idx)}
                      >
                        <img src={m.image} alt={m.title} />
                      </button>
                    ))}
                  </div>

                  <div className="preview-stage">
                    {MANDATES.map((m, idx) => (
                      <img
                        key={m.id}
                        src={m.image}
                        alt={m.title}
                        className={`preview-img ${idx === activeIndex ? "active" : ""}`}
                      />
                    ))}
                    <div className="preview-badge">
                      <strong>{activeMandate.title}</strong>
                      <span className="mono">{activeMandate.index} / 04</span>
                    </div>
                  </div>
                </div>

                {/* Right: Minimal Card-Style Process Steps (Matches Services UI) */}
                <div className="mandates-list">
                  {MANDATES.map((m, idx) => (
                    <article
                      key={m.id}
                      className={`mandate-row ${idx === activeIndex ? "active" : ""}`}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <div className="mandate-row-top">
                        <div className="mandate-row-title">
                          <span className="mandate-index mono">STEP {m.index}</span>
                          <h3>{m.title}</h3>
                        </div>
                        <div className="mandate-divider" aria-hidden="true" />
                        <span className="mandate-status mono">{m.status}</span>
                      </div>
                      <div className="mandate-detail">
                        <p>{m.summary}</p>
                        <div className="deliverables">
                          {m.deliverables.map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
          4B. SCROLL-DRIVEN EXPANDING TESTIMONIALS (Calendly-Style)
          ========================================================= */}
          <section className="testimonials-section" id="testimonials">
            <div className="testimonials-inner">
              <div className="testimonials-header">
                <p className="testimonials-eyebrow mono">Documented Outcomes</p>
                <h2>
                  Recent Client Portfolio
                  <br />
                  Transformations.
                </h2>
              </div>

              <div className="t-carousel" role="region" aria-label="Client testimonials">
                {TESTIMONIALS.map((item, idx) => {
                  const dist = Math.abs(idx - activeTestimonial);
                  const isActive = idx === activeTestimonial;
                  const isNear = dist === 1;
                  const isFar = dist >= 2;
                  return (
                    <div className="t-slot" key={item.id}>
                      {idx > 0 && <span className="t-connector" aria-hidden="true" />}
                      <article
                        className={`t-card ${isActive ? "active" : ""} ${isNear ? "near" : ""} ${isFar ? "far" : ""}`}
                        onClick={() => setActiveTestimonial(idx)}
                      >
                        {isActive ? (
                          <div className="t-card-active-inner">
                            <div className="t-copy">
                              <h3>{item.headline}</h3>
                              <p className="t-quote">{item.quote}</p>
                              <div className="t-badges">
                                <span className="t-pill">{item.name}</span>
                                <span className="t-pill">{item.role}</span>
                              </div>
                            </div>
                            <div className="t-media-active">
                              <img src={item.image} alt={item.name} />
                            </div>
                          </div>
                        ) : (
                          <div className="t-media-strip">
                            <img src={item.image} alt={item.name} />
                          </div>
                        )}
                      </article>
                    </div>
                  );
                })}
              </div>

              <div className="t-dots" role="tablist" aria-label="Select testimonial">
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === activeTestimonial;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View story from ${item.name}`}
                      className={`t-dot ${isActive ? "active" : ""}`}
                      onClick={() => setActiveTestimonial(idx)}
                    >
                      {isActive && (
                        <span
                          className="t-dot-fill"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.max(20, (testimonialProgress * TESTIMONIALS.length - idx) * 100)
                            )}%`,
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* =========================================================
          4C. TEAM SECTION (Tilted Rounded Cards + Looping Curve Line)
          ========================================================= */}
          <section className="team-section" id="team">
            <div className="team-inner">
              <div className="team-header">
                <div>
                  <p className="team-eyebrow">Leadership &amp; Statutory Officers</p>
                  <h2>
                    Principal Officer &amp;
                    <br />
                    Advisory Team
                  </h2>
                </div>
                <a href="#contact" className="team-pill-btn">
                  Book a discovery call <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div className="team-stage">
              {/* BACK wavy SVG (sits behind Member 2) */}
              <svg
                className="team-curve-svg team-curve-back"
                viewBox="0 0 1440 420"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  id="teamCurveBack"
                  d="M-60 220 Q110 115 280 220 T620 220 T960 220 T1300 220 T1560 220"
                  stroke="#9A5B13"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  opacity="0.72"
                />
              </svg>

              <div className="team-cards-row">
                {TEAM_MEMBERS.map((member, idx) => (
                  <article
                    className={`team-member-item ${idx === 1 ? "team-member-above" : "team-member-under"}`}
                    key={member.id}
                    style={{
                      "--card-rotate": member.rotate,
                      "--card-offset": member.offsetY,
                    }}
                  >
                    <div className="team-card-clean">
                      <img src={member.image} alt={member.name} />
                    </div>
                    <div className="team-member-meta">
                      <h3>{member.name}</h3>
                      <p>{member.role}</p>
                    </div>
                  </article>
                ))}
              </div>

              {/* FRONT wavy SVG (overlaps Members 1 & 3, goes BEHIND Member 2) */}
              <svg
                className="team-curve-svg team-curve-front"
                viewBox="0 0 1440 420"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  id="teamCurveFront"
                  d="M-60 220 Q110 115 280 220 T620 220 T960 220 T1300 220 T1560 220"
                  stroke="#9A5B13"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  opacity="0.92"
                />
              </svg>
            </div>
          </section>

          {/* =========================================================
          5B. CONTACT FORM (Exact Split Wavy UI + Closing Sweep)
          ========================================================= */}
          <ContactSection />

          {/* =========================================================
          5C. SCROLL-DRIVEN FAQ DECK (After Contact Form)
          ========================================================= */}
          <FaqSection />
        </>
      )}

      {/* =========================================================
          NAVBAR-MATCHED STRUCTURED FOOTER (Demo | Vintushtech Contact)
          ========================================================= */}
      <footer className="site-footer" id="compliance">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <a
              href="#hero"
              className="footer-brand-lockup"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("home");
              }}
            >
              <img src="/assets/vintushtech-logo.png" alt="Vintushtech Demo IA" className="vt-logo-img" />
              <div>
                <strong>Vintushtech Demo IA</strong>
                <span className="mono">Fee-Only Advisory Sample</span>
              </div>
            </a>
            <p className="footer-address">
              Suite 402, Maker Maxity, 4th North Avenue, Bandra Kurla Complex, Mumbai — 400051
            </p>
            <p className="footer-reg mono">
              SEBI Reg.: INA000019482 • BASL ID: BASL-2184
            </p>
          </div>

          <div className="footer-col">
            <h4 className="mono">Demo Navigation</h4>
            <a href="/" onClick={(e) => { e.preventDefault(); navigateTo("home"); }}>Home</a>
            <a href="/#services" onClick={(e) => { e.preventDefault(); navigateTo("home", "#services"); }}>Advisory Mandates</a>
            <a href="/#about" onClick={(e) => { e.preventDefault(); navigateTo("home", "#about"); }}>About the Firm</a>
            <a href="/#team" onClick={(e) => { e.preventDefault(); navigateTo("home", "#team"); }}>Advisory Team</a>
            <a href="/#faq" onClick={(e) => { e.preventDefault(); navigateTo("home", "#faq"); }}>FAQ</a>
            <a href="/client-portal" onClick={(e) => { e.preventDefault(); navigateTo("portal"); }}>Client Portal →</a>
          </div>

          <div className="footer-col footer-vintus-card">
            <div className="footer-vintus-head">
              <img src="/assets/vintushtech-logo.png" alt="Vintushtech" className="footer-vintus-mini-logo" />
              <div>
                <h4 className="mono">Vintushtech Contact</h4>
                <span className="mono">Web &amp; Product Studio</span>
              </div>
            </div>
            <p className="footer-studio-copy">
              Sample Investment Adviser website designed &amp; engineered by Vintushtech.
            </p>
            <a href="https://vintushtech.com/" target="_blank" rel="noreferrer" className="btn-pill footer-cta-pill">
              Contact Vintushtech <span aria-hidden="true">↗</span>
            </a>
            <div className="footer-vintus-grid-links">
              <a href="https://vintushtech.com/" target="_blank" rel="noreferrer">vintushtech.com ↗</a>
              <a href="https://vintushtech.com/#services" target="_blank" rel="noreferrer">Web Solutions ↗</a>
              <a href="https://scores.sebi.gov.in" target="_blank" rel="noreferrer">SCORES 2.0 ↗</a>
              <a href="https://smartodr.in" target="_blank" rel="noreferrer">SMART ODR ↗</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-note">
            Investments in securities market are subject to market risks. Read all related documents carefully before investing. Registration granted by SEBI, membership of BASL, and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.
          </p>
          <p className="footer-credit mono">
            Built as a sample by{" "}
            <a href="https://vintushtech.com/" target="_blank" rel="noreferrer">
              Vintushtech ↗
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
