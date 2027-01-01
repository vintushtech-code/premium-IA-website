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
    image: "/assets/mandate-planning.jpg",
    summary:
      "Review CAMS/KFintech CAS, RSUs, insurance policies, and identify regular-plan commission drag across every family folio.",
    deliverables: ["CAS Scan", "RSU Review", "Commission Drag"],
  },
  {
    id: "risk",
    index: "02",
    title: "Risk Profile & MITC",
    status: "Days 4–10",
    image: "/assets/mandate-transition.jpg",
    summary:
      "Complete CKYC verification, SEBI-mandated Risk Profiling, and sign the transparent Advisory Agreement & MITC.",
    deliverables: ["CKYC Check", "Risk Profile", "Signed MITC"],
  },
  {
    id: "ips",
    index: "03",
    title: "Written IPS & Plan",
    status: "Days 11–20",
    image: "/assets/mandate-retirement.jpg",
    summary:
      "Receive a binding Investment Policy Statement, 5–7 fund Direct core, and a tax-harvested transition schedule.",
    deliverables: ["Written IPS", "Direct Core", "Switch Schedule"],
  },
  {
    id: "reviews",
    index: "04",
    title: "Quarterly Reviews",
    status: "Ongoing",
    image: "/assets/mandate-nri.jpg",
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
    image: "/assets/hero-hq.jpg",
    meta: ["RSU Trim", "Direct Core", "Tax Pack", "Portal"],
  },
  {
    id: "family",
    title: "Family Office",
    subtitle: "₹5Cr+ Multi-Generational",
    tag: "≤ 2.5% Cap",
    image: "/assets/hero-pavilion.jpg",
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
      "“Returning from Singapore felt daunting until Vintustack Demo IA sequenced our NRE, NRO, and PFIC-safe India allocations calmly.”",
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
  const [page, setPage] = useState("home");

  const navigateTo = (targetPage, hash) => {
    setPage(targetPage);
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

      // 4B. Premium About Split-to-Unified Converge Animation (Scroll-down merges, scroll-up separates back!)
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#about",
          start: "top 92%",
          end: "center 52%",
          scrub: 1.1,
        },
      });

      aboutTl
        .fromTo(
          ".about-converge-media",
          { x: -120, rotate: -1.4, opacity: 0.2 },
          { x: 0, rotate: 0, opacity: 1, ease: "power2.out" },
          0
        )
        .fromTo(
          ".about-converge-copy",
          { x: 120, rotate: 1.4, opacity: 0.2 },
          { x: 0, rotate: 0, opacity: 1, ease: "power2.out" },
          0
        )
        .fromTo(
          ".about-unified-card",
          {
            boxShadow: "0 0 0 rgba(9, 40, 41, 0)",
            borderColor: "rgba(206, 196, 181, 0)",
          },
          {
            boxShadow: "0 26px 70px rgba(9, 40, 41, 0.08)",
            borderColor: "rgba(206, 196, 181, 0.7)",
            ease: "power2.out",
          },
          0.4
        )
        .fromTo(
          ".about-seam-line",
          { scaleY: 0, opacity: 0 },
          { scaleY: 1, opacity: 1, ease: "power2.out" },
          0.55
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

      // 5. Scroll-Triggered Horizontal Expanding Testimonials Carousel
      ScrollTrigger.create({
        trigger: "#testimonials",
        start: "top top",
        end: "+=2600",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 3,
        scrub: 0.6,
        onUpdate: (self) => {
          setTestimonialProgress(self.progress);
          const idx = Math.min(
            TESTIMONIALS.length - 1,
            Math.floor(self.progress * TESTIMONIALS.length)
          );
          setActiveTestimonial(idx);
        },
      });

      gsap.from(".fee-card", {
        y: 28,
        opacity: 0,
        stagger: 0.14,
        duration: 0.75,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#fees",
          start: "top 80%",
          toggleActions: "play none none reverse",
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
              src="/assets/vintustack-logo.png"
              alt="Vintustack Demo IA"
              className="vt-logo-img"
            />
            <span className="brand-name">Vintustack Demo IA</span>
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
              href="#portal"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("portal");
              }}
            >
              Client Portal
            </a>
          </nav>

          <a
            href="#contact"
            className="btn-pill"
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
              {/* Layer 1: Full Golden-Hour Architectural Photo */}
              <img
                src="/assets/hero-pavilion.jpg"
                alt="Vintustack Demo IA Private Wealth Pavilion"
                className="hero-layer hero-bg"
                id="heroBgImg"
              />

              {/* Layer 2: 3D Masked Typography ("Trust" tucks cleanly BEHIND the building's horizontal roofline!) */}
              <div className="hero-title-wrap">
                <div className="hero-kicker-row" id="heroUpperStack">
                  <span className="hero-side-note mono">SEBI Reg. INA000019482</span>
                  <p className="hero-upper-line">
                    Independent <em>fee-only</em> wealth
                  </p>
                  <span className="hero-side-note mono">BASL-2184 • Zero Commission</span>
                </div>
                <h1 className="hero-masked-word" id="heroMaskedWord">
                  Trust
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

              {/* Floating pill CTA sitting right above the roofline */}
              <div className="hero-cta-floating" id="heroCtaFloat">
                <a href="#services" className="btn-pill">
                  Commission Audit <span aria-hidden="true">→</span>
                </a>
              </div>

              {/* Bottom Corner Proof & Scroll Cue */}
              <div className="hero-bottom-bar" id="heroBottomBar">
                <div className="hero-proof">
                  <div className="proof-item">
                    <strong>0%</strong>
                    <span>Product Commissions or Kickbacks</span>
                  </div>
                  <div className="proof-item">
                    <strong>₹1,51,000</strong>
                    <span>SEBI Fixed-Fee Statutory Cap / Yr</span>
                  </div>
                  <div className="proof-item">
                    <strong>21 Days</strong>
                    <span>Max SEBI Grievance SLA</span>
                  </div>
                </div>
                <a href="#foundations" className="hero-explore mono">
                  Explore 30-day plan <span aria-hidden="true">↓</span>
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
                alt="Underground architectural foundation cross-section aligned directly beneath the four bronze columns of Vintustack Demo IA pavilion"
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
                  Explore our
                  <br />
                  Advisory Services
                </h2>
                <p>
                  Every engagement starts with a SEBI-compliant Risk Profile, written IPS, and Direct-Plan core—billed transparently with zero hidden commissions.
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
          2C. PREMIUM INLINE ABOUT SECTION (Left + Right Converge into One)
          ========================================================= */}
          <section className="about-inline-section" id="about">
            <div className="about-inline-inner">
              <div className="about-top-kicker mono">
                <span>02 — Our Firm</span>
                <span>Independent Fiduciary Practice</span>
              </div>

              <div className="about-unified-card">
                {/* LEFT HALF: Clean Architectural Image (Zero Overlapping Text!) */}
                <div className="about-converge-media">
                  <div className="about-photo-box">
                    <img src="/assets/hero-hq.jpg" alt="Vintustack Demo IA Mumbai BKC advisory office" />
                  </div>
                  <div className="about-media-footer mono">
                    <span>Maker Maxity • Bandra Kurla Complex, Mumbai</span>
                    <span>19.0653° N</span>
                  </div>
                </div>

                {/* Vertical Hairline Seam appearing as halves lock together */}
                <div className="about-seam-line" aria-hidden="true" />

                {/* RIGHT HALF: Editorial Content sliding from the Right */}
                <div className="about-converge-copy">
                  <p className="eyebrow mono">About Vintustack Demo IA</p>
                  <h2>
                    Built on <em>CFA Institute ethics</em> and SEBI fiduciary law.
                  </h2>
                  <p className="about-inline-lead">
                    Vintustack Demo IA is an independent, fee-only Investment Adviser designed for families who value calm, written strategy over commission-driven product sales.
                  </p>

                  <div className="about-pledge-band">
                    <div className="about-pledge-head">
                      <span className="mono">Zero-Commission Fiduciary Pledge</span>
                      <span className="mono about-pledge-badge">0% Trail</span>
                    </div>
                    <p>
                      We never hold client funds, never accept distributor kickbacks, and recommend 100% Direct-Plan mutual funds backed by a binding Investment Policy Statement.
                    </p>
                  </div>

                  <div className="about-stat-strip mono">
                    <div>
                      <small>SEBI Reg.</small>
                      <strong>INA000019482</strong>
                    </div>
                    <div>
                      <small>BASL Membership</small>
                      <strong>BASL-2184</strong>
                    </div>
                    <div>
                      <small>Grievance SLA</small>
                      <strong>21 Days Max</strong>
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
                  <h2>How we work in your first 30 days.</h2>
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
                <p className="testimonials-eyebrow mono">Client Stories</p>
                <h2>
                  Real families. Real
                  <br />
                  clarity.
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
                  <p className="team-eyebrow">Our advisory team</p>
                  <h2>
                    People you can trust
                    <br />
                    with your family wealth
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
          5. TRANSPARENT SEBI-CAPPED FEES
          ========================================================= */}
          <section className="fees-section" id="fees">
            <div className="fees-inner">
              <div className="fees-head">
                <p className="eyebrow mono">SEBI (Investment Advisers) Regulations</p>
                <h2>Transparent, Statutory-Capped Fees</h2>
                <p>
                  We charge either Fixed-Fee Mode (capped at ₹1,51,000/yr) or AUA Mode (capped at 2.5% p.a.)—never both for the same client.
                </p>
              </div>

              <div className="fees-grid">
                <article className="fee-card featured">
                  <span className="fee-tag mono">Most Popular • Fixed Fee Mode</span>
                  <h3>Flat-Fee Comprehensive Retainer</h3>
                  <p className="fee-price mono">
                    ₹45,000 + GST <small>per year • SEBI cap: ₹1,51,000/yr</small>
                  </p>
                  <ul className="fee-list">
                    <li>SEBI-compliant Risk Profiling &amp; Written IPS</li>
                    <li>Full Regular-to-Direct Portfolio Transition Plan</li>
                    <li>Quarterly Diagnostics &amp; Tax-Harvested Rebalancing</li>
                    <li>Client Portal &amp; Family Account Access</li>
                  </ul>
                </article>

                <article className="fee-card">
                  <span className="fee-tag mono">HNI / Family Office • AUA Mode</span>
                  <h3>Assets Under Advice Mandate</h3>
                  <p className="fee-price mono">
                    0.65% p.a. <small>SEBI statutory cap: 2.50% p.a.</small>
                  </p>
                  <ul className="fee-list">
                    <li>Dedicated Principal Officer &amp; Monthly Reviews</li>
                    <li>Direct Equity + Fixed-Income Yield Ladder</li>
                    <li>CA &amp; Estate Counsel Coordination</li>
                    <li>Quarterly Tax-Loss Harvesting &amp; Capital Gains Pack</li>
                  </ul>
                </article>
              </div>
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
          STATUTORY & BRAND FOOTER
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
              <img src="/assets/vintustack-logo.png" alt="Vintustack Demo IA" className="vt-logo-img" />
              <div>
                <strong>Vintustack Demo IA</strong>
                <span className="mono">Fee-Only Fiduciary Sample</span>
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
            <h4 className="mono">Navigation</h4>
            <a href="#hero" onClick={(e) => { e.preventDefault(); navigateTo("home"); }}>Home</a>
            <a href="#services" onClick={(e) => { e.preventDefault(); navigateTo("home", "#services"); }}>Services</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); navigateTo("home", "#about"); }}>About</a>
            <a href="#team" onClick={(e) => { e.preventDefault(); navigateTo("home", "#team"); }}>Team</a>
            <a href="#fees" onClick={(e) => { e.preventDefault(); navigateTo("home", "#fees"); }}>Fees</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); navigateTo("home", "#contact"); }}>Book Discovery Call</a>
            <a href="#portal" onClick={(e) => { e.preventDefault(); navigateTo("portal"); }}>Client Portal</a>
          </div>

          <div className="footer-col">
            <h4 className="mono">Compliance</h4>
            <a href="https://scores.sebi.gov.in" target="_blank" rel="noreferrer">SCORES 2.0 ↗</a>
            <a href="https://smartodr.in" target="_blank" rel="noreferrer">SMART ODR ↗</a>
            <a href="#foundations" onClick={(e) => { e.preventDefault(); navigateTo("home", "#foundations"); }}>Investor Charter</a>
            <a href="#fees" onClick={(e) => { e.preventDefault(); navigateTo("home", "#fees"); }}>MITC &amp; Fee Cap</a>
            <a href="#faq" onClick={(e) => { e.preventDefault(); navigateTo("home", "#faq"); }}>FAQ</a>
          </div>

          <div className="footer-col">
            <h4 className="mono">Crafted By Vintus Tech</h4>
            <p className="footer-studio-copy">
              This interactive Investment Adviser website is a sample crafted by Vintus Tech.
            </p>
            <a href="https://vintushtech.com/" target="_blank" rel="noreferrer" className="footer-vintus-cta">
              Visit vintushtech.com ↗
            </a>
            <div className="footer-vintus-sublinks">
              <a href="https://vintushtech.com/#services" target="_blank" rel="noreferrer">Web Solutions ↗</a>
              <a href="https://vintushtech.com/#contact" target="_blank" rel="noreferrer">Start a Project ↗</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-note">
            Investments in securities market are subject to market risks. Read all related documents carefully before investing. Registration granted by SEBI, membership of BASL, and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.
          </p>
          <p className="footer-credit mono">
            Created as a sample by{" "}
            <a href="https://vintushtech.com/" target="_blank" rel="noreferrer">
              Vintus Tech ↗
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
