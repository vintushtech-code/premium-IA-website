import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MANDATES = [
  {
    id: "planning",
    index: "01",
    title: "Comprehensive Financial Plan",
    status: "Core Mandate • 2–3 Weeks",
    image: "/assets/mandate-planning.jpg",
    summary:
      "Cashflow mapping, emergency runway sizing, pure-term & health insurance adequacy (HLV), debt payoff sequencing, and inflation-indexed goal roadmaps.",
    deliverables: ["Written IPS", "Cashflow Sheet", "Insurance Audit"],
  },
  {
    id: "transition",
    index: "02",
    title: "Regular-to-Direct Transition",
    status: "Zero Drag • Ongoing",
    image: "/assets/mandate-transition.jpg",
    summary:
      "Tax-aware exit from underperforming regular plans using annual ₹1.25L LTCG exemptions, consolidating 20+ schemes into a high-conviction 5–7 fund core.",
    deliverables: ["Overlap Matrix", "Phased Switch Schedule", "0% Trail Audit"],
  },
  {
    id: "retirement",
    index: "03",
    title: "3-Bucket SWP & Longevity",
    status: "Retirement • 30-Yr Plan",
    image: "/assets/mandate-retirement.jpg",
    summary:
      "Sequence-of-returns protection combining Arbitrage, Short-Duration Debt, and Direct Equity sleeves calibrated to 7%–8% Indian lifestyle inflation.",
    deliverables: ["30-Year Cashflow Ladder", "Monthly SWP Plan"],
  },
  {
    id: "nri",
    index: "04",
    title: "NRI & Returning Indian Advisory",
    status: "Cross-Border • RNOR",
    image: "/assets/mandate-nri.jpg",
    summary:
      "RNOR tax-window planning, NRE/NRO/FCNR structuring, PFIC-safe India allocations, and FEMA-compliant repatriation strategy for global families.",
    deliverables: ["RNOR Calendar", "FEMA Consolidation"],
  },
];

const PILLARS = [
  {
    num: "01",
    title: "Risk Profile",
    desc: "CKYC verification and SEBI-mandated suitability scoring before any recommendation.",
  },
  {
    num: "02",
    title: "Written IPS",
    desc: "Binding Investment Policy Statement anchored to family goals and drawdown comfort.",
  },
  {
    num: "03",
    title: "Direct Core",
    desc: "100% Direct-Plan mutual funds & sovereign debt—eliminating 1.0%–1.5% annual trail drag.",
  },
  {
    num: "04",
    title: "Audit Trail",
    desc: "Quarterly rolling fund diagnostics, March LTCG harvesting, and full rationale logs.",
  },
];

const COMPARISON = [
  {
    dim: "Legal Duty",
    kosh: "Fiduciary Standard — Client interest legally first",
    bank: "Suitability / Distribution — Product sales incentives",
  },
  {
    dim: "Mutual Fund Class",
    kosh: "100% Direct Plans (0% trail commission)",
    bank: "Regular Plans (0.85%–1.45% annual trail in NAV)",
  },
  {
    dim: "Fee Structure",
    kosh: "Fixed Fee (≤ ₹1.51L/yr) or AUA (≤ 2.5%)",
    bank: "Hidden inside expense ratios, ULIP & PMS spreads",
  },
  {
    dim: "Custody of Funds",
    kosh: "Never — capital stays in your own demat / folio",
    bank: "Cross-sold via locked-in or distributor-coded folios",
  },
];

export default function App() {
  const rootRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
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

      gsap.from(".foundations-heading h2, .foundations-side", {
        y: 32,
        opacity: 0,
        stagger: 0.1,
        duration: 0.85,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".foundations-overlay-content",
          start: "top 86%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".pillar-card", {
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".pillars-grid",
          start: "top 84%",
          toggleActions: "play none none reverse",
        },
      });

      // 4. Kinetic Dotted Path Draw on Scroll
      const path = document.getElementById("dottedCurve");
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#editorial",
            start: "top 80%",
            end: "center 40%",
            scrub: 1.2,
          },
        });
      }

      gsap.from(".float-chip", {
        y: 24,
        rotation: -12,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "back.out(1.6)",
        scrollTrigger: {
          trigger: "#editorial",
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
      });

      // 5. Mandates & Fees Reveal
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

      return () => window.removeEventListener("mousemove", onMouseMove);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeMandate = MANDATES[activeIndex];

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
      <header className={`site-header ${scrolled ? "scrolled" : ""}`} id="siteHeader">
        <div className="header-inner">
          <a href="#hero" className="brand">
            <span className="brand-mark">K</span>
            <span className="brand-name">Kosh Fiduciary</span>
          </a>

          <nav className="header-nav" aria-label="Primary">
            <a href="#foundations">Foundations</a>
            <a href="#editorial">Philosophy</a>
            <a href="#mandates">Mandates</a>
            <a href="#fees">Fees</a>
            <a href="#compliance">Compliance</a>
          </nav>

          <a href="#fees" className="btn-pill">
            Book Discovery Call <span aria-hidden="true">→</span>
          </a>
        </div>
      </header>

      {/* =========================================================
          1. OPENING EXPAND & 3D DEPTH-MASKED ARCHITECTURAL HERO
          ========================================================= */}
      <section className="hero-section" id="hero">
        <div className="hero-expand-frame" id="heroFrame">
          {/* Layer 1: Full Golden-Hour Architectural Photo */}
          <img
            src="/assets/hero-pavilion.jpg"
            alt="Kosh Fiduciary Private Wealth Pavilion"
            className="hero-layer hero-bg"
            id="heroBgImg"
          />

          {/* Layer 2: 3D Masked Typography ("Trust" tucks cleanly BEHIND the building's horizontal roofline!) */}
          <div className="hero-title-wrap">
            <div className="hero-kicker-row" id="heroUpperStack">
              <span className="hero-side-note mono">SEBI Reg. INA000019482</span>
              <p className="hero-upper-line">
                Built <em>in service of</em> Lasting
              </p>
              <span className="hero-side-note mono">Zero-Commission IA</span>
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
            <a href="#mandates" className="btn-pill">
              Explore Mandates <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Bottom Corner Proof & Scroll Cue */}
          <div className="hero-bottom-bar" id="heroBottomBar">
            <div className="hero-proof">
              <div className="proof-item">
                <strong>0%</strong>
                <span>Product Commissions</span>
              </div>
              <div className="proof-item">
                <strong>₹1,51,000</strong>
                <span>SEBI Fixed-Fee Cap / Yr</span>
              </div>
              <div className="proof-item">
                <strong>21 Days</strong>
                <span>Max Grievance SLA</span>
              </div>
            </div>
            <a href="#foundations" className="hero-explore mono">
              Scroll to blueprint <span aria-hidden="true">↓</span>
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
            alt="Underground architectural foundation cross-section aligned directly beneath the four bronze columns of Kosh Fiduciary pavilion"
            className="blueprint-img"
            id="blueprintImg"
          />
        </div>

        <div className="foundations-overlay-content">
          <div className="foundations-heading">
            <span className="foundations-side left mono">Fiduciary Law</span>
            <h2>
              With <em>Strong</em> Foundations
            </h2>
            <span className="foundations-side right mono">Written IPS</span>
          </div>

          <div className="pillars-grid">
            {PILLARS.map((pillar) => (
              <article className="pillar-card" key={pillar.num}>
                <span className="pillar-num mono">{pillar.num} / PILLAR</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          3. KINETIC EDITORIAL STATEMENT & FIDUCIARY ALIGNMENT
          ========================================================= */}
      <section className="editorial-section" id="editorial">
        <div className="editorial-inner">
          <svg className="dotted-path-svg" viewBox="0 0 1200 260" fill="none" aria-hidden="true">
            <path
              id="dottedCurve"
              d="M-20,210 C220,40 420,240 640,120 C840,10 1010,175 1220,60"
              stroke="#9A5B13"
              strokeWidth="1.6"
              strokeDasharray="6 8"
            />
          </svg>

          <div className="kinetic-quote">
            <p className="eyebrow mono">Fiduciary Philosophy</p>
            <h2>
              Advice <em>for</em> families who <span className="float-chip">0% Drag</span> value{" "}
              <em>clarity</em> over <span className="float-chip">SEBI IA</span> commission noise.
            </h2>
          </div>

          <div className="comparison-strip">
            <div className="comp-row comp-head mono">
              <span>Dimension</span>
              <span>Kosh Fiduciary (SEBI IA)</span>
              <span>Bank Wealth / MFD (Commission Model)</span>
            </div>
            {COMPARISON.map((row) => (
              <div className="comp-row" key={row.dim}>
                <span className="comp-dim">{row.dim}</span>
                <span className="comp-kosh">{row.kosh}</span>
                <span className="comp-bank">{row.bank}</span>
              </div>
            ))}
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
              <p className="eyebrow mono">Advisory Mandates</p>
              <h2>Structured, goal-anchored advice.</h2>
            </div>
            <p>
              Hover or select any mandate to preview how we architect cashflows, tax-aware transitions, and multi-generational continuity.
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

            {/* Right: Minimal Interactive List */}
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
                      <span className="mandate-index mono">{m.index}</span>
                      <h3>{m.title}</h3>
                    </div>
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
          STATUTORY FOOTER
          ========================================================= */}
      <footer className="site-footer" id="compliance">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>Kosh Fiduciary Advisors Pvt. Ltd.</strong>
            <span className="mono">SEBI Reg. No.: INA000019482 • BASL ID: BASL-2184</span>
            <p>Suite 402, Maker Maxity, 4th North Avenue, Bandra Kurla Complex, Mumbai — 400051</p>
          </div>
          <div className="footer-links">
            <a href="https://scores.sebi.gov.in" target="_blank" rel="noreferrer">SCORES 2.0 ↗</a>
            <a href="https://smartodr.in" target="_blank" rel="noreferrer">SMART ODR ↗</a>
            <a href="#foundations">Investor Charter</a>
            <a href="#fees">MITC &amp; Fee Cap</a>
          </div>
        </div>
        <p className="footer-note">
          Investments in securities market are subject to market risks. Read all related documents carefully before investing. Registration granted by SEBI, membership of BASL, and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.
        </p>
      </footer>
    </div>
  );
}
