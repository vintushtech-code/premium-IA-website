import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CORE_MANDATES = [
  {
    eyebrow: "01 / CORE MANDATE • 2–3 WEEKS",
    title: "Comprehensive Financial Planning",
    desc: "Cashflow mapping, emergency runway sizing, pure-term & health insurance adequacy (HLV), debt payoff sequencing, and inflation-indexed goal roadmaps.",
    deliverables: ["Written IPS", "Cashflow Sheet", "Insurance Audit"],
    image: "/assets/mandate-planning.jpg",
  },
  {
    eyebrow: "02 / PORTFOLIO CLEANUP • ONGOING",
    title: "Regular-to-Direct Transition & Overlap Audit",
    desc: "Tax-aware exit from underperforming regular plans using annual ₹1.25L LTCG exemptions, consolidating 20+ schemes into a high-conviction 5–7 fund core.",
    deliverables: ["Overlap Matrix", "Phased Switch Schedule"],
    image: "/assets/mandate-transition.jpg",
  },
  {
    eyebrow: "03 / RETIREMENT • 3-BUCKET",
    title: "3-Bucket SWP & Longevity Architecture",
    desc: "Sequence-of-returns protection combining Arbitrage, Short-Duration Debt, and Direct Equity sleeves calibrated to 7%–8% Indian lifestyle inflation.",
    deliverables: ["30-Year Cashflow Ladder", "Monthly SWP Plan"],
    image: "/assets/mandate-retirement.jpg",
  },
  {
    eyebrow: "04 / CROSS-BORDER • RNOR WINDOW",
    title: "NRI & Returning Indian Advisory",
    desc: "RNOR tax-window planning, NRE/NRO/FCNR structuring, PFIC-safe India allocations, and FEMA-compliant repatriation strategy.",
    deliverables: ["RNOR Calendar", "FEMA Account Consolidation"],
    image: "/assets/mandate-nri.jpg",
  },
];

export default function ServicesPage({ onNavigate }) {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".services-page-hero-copy > *", {
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: "power3.out",
      });

      gsap.from(".services-page-hero-media", {
        scale: 0.96,
        opacity: 0,
        duration: 0.85,
        delay: 0.16,
        ease: "power3.out",
      });

      gsap.from(".sp-mandate-card", {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".sp-mandates-grid",
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="services-page" ref={pageRef}>
      {/* Editorial Split Hero */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <div className="services-page-hero-copy about-hero-copy">
            <p className="eyebrow mono">Advisory Mandates</p>
            <h1>
              Structured, <em>goal-anchored</em> advice—never ad-hoc tips.
            </h1>
            <p className="about-lead">
              Every client engagement begins with a SEBI-compliant Risk Profile and a written Investment Policy Statement (IPS) before a single rupee is deployed.
            </p>
            <div className="about-cta-row" style={{ justifyContent: "flex-start" }}>
              <button
                type="button"
                className="btn-pill"
                onClick={() => onNavigate("home", "#fees")}
              >
                View SEBI-Capped Fee Schedule <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="about-btn-ghost"
                onClick={() => onNavigate("portal")}
              >
                Open Client Portal
              </button>
            </div>
          </div>

          <figure className="services-page-hero-media about-hero-media">
            <img
              src="/assets/mandate-planning.jpg"
              alt="Written Investment Policy Statements & Quarterly Diagnostics"
            />
            <figcaption className="mono">
              Written Investment Policy Statements &amp; Quarterly Diagnostics
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2x2 Core Mandates Grid */}
      <section className="sp-mandates-section">
        <div className="sp-mandates-inner">
          <div className="about-team-head">
            <p className="eyebrow mono">Core Mandates</p>
            <h2>Four Pillars of Fee-Only Advisory</h2>
          </div>

          <div className="sp-mandates-grid">
            {CORE_MANDATES.map((m) => (
              <article className="sp-mandate-card" key={m.title}>
                <div className="sp-mandate-img">
                  <img src={m.image} alt={m.title} />
                </div>
                <div className="sp-mandate-body">
                  <span className="sp-mandate-eyebrow mono">{m.eyebrow}</span>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                  <div className="sp-deliverables">
                    {m.deliverables.map((d) => (
                      <span className="mono" key={d}>{d}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Wide Feature Banner */}
      <section className="sp-banner-section">
        <figure className="sp-banner">
          <img
            src="/assets/mandate-nri.jpg"
            alt="Mumbai Bandra-Worli Sea Link at dusk"
          />
          <figcaption>
            <span className="mono">Mumbai &amp; Global</span>
            <h3>Cross-border NRI &amp; Mumbai-anchored Private Wealth Mandates</h3>
            <button
              type="button"
              className="btn-pill"
              onClick={() => onNavigate("home", "#contact")}
            >
              Book Discovery Call <span aria-hidden="true">→</span>
            </button>
          </figcaption>
        </figure>
      </section>
    </main>
  );
}
