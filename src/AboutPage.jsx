import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEAM = [
  {
    name: "Raghavendra Kulkarni",
    credentials: "CFA, CFP",
    role: "Principal Officer & Founder",
    badge: "SEBI Principal Officer",
    image: "/assets/mandate-planning.jpg",
    bio: "Leads the Investment Committee, client IPS architecture, and fee-only fiduciary mandates for Indian families, CXOs, and NRIs.",
  },
  {
    name: "Meera Deshmukh",
    credentials: "ACS",
    role: "Compliance & Grievance Officer",
    badge: "Governance & Research",
    image: "/assets/mandate-transition.jpg",
    bio: "Oversees SEBI IA regulatory compliance, Annexure B complaint reporting, MITC disclosures, and the 21-day investor grievance desk.",
  },
  {
    name: "Vikramaditya Rao",
    credentials: "FRM, M.Stat",
    role: "Quantitative Research Director",
    badge: "Governance & Research",
    image: "/assets/mandate-retirement.jpg",
    bio: "Directs rolling-return diagnostics, mutual fund overlap modeling, Direct-Plan core construction, and tax-harvesting frameworks.",
  },
];

export default function AboutPage({ onNavigate }) {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-hero-copy > *", {
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: "power3.out",
      });

      gsap.from(".about-hero-media", {
        scale: 0.96,
        opacity: 0,
        duration: 0.85,
        delay: 0.18,
        ease: "power3.out",
      });

      gsap.from(".team-card", {
        y: 32,
        opacity: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".team-grid",
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="about-page" ref={pageRef}>
      {/* =========================================================
          ABOUT HERO (Editorial Split)
          ========================================================= */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <p className="eyebrow mono">Institutional Governance</p>
            <h1>
              Built on <em>CFA Institute ethics</em> and SEBI fiduciary law.
            </h1>
            <p className="about-lead">
              Vintushtech Advisors Pvt. Ltd. was founded in Mumbai to give Indian investors an alternative to commission-driven product pushing. Our Investment Committee operates on documented rules, rolling-return evidence, and strict conflict-of-interest separation.
            </p>

            <div className="pledge-card">
              <span className="pledge-label mono">Zero-Commission Fiduciary Pledge</span>
              <blockquote>
                &ldquo;Neither Vintushtech nor any of its directors, employees, or associates receive distribution commissions, referral fees, or soft-dollar incentives from any AMC, insurer, or brokerage.&rdquo;
              </blockquote>
            </div>
          </div>

          <figure className="about-hero-media">
            <img
              src="/assets/hero-hq.jpg"
              alt="Vintushtech BKC headquarters boardroom"
            />
            <figcaption className="mono">
              Quarterly Investment Committee review at BKC, Mumbai
            </figcaption>
          </figure>
        </div>
      </section>

      {/* =========================================================
          LEADERSHIP & STATUTORY OFFICERS
          ========================================================= */}
      <section className="about-team">
        <div className="about-team-inner">
          <div className="about-team-head">
            <p className="eyebrow mono">Leadership &amp; Statutory Officers</p>
            <h2>Principal Officer &amp; Advisory Team</h2>
          </div>

          <div className="team-grid">
            {TEAM.map((member, idx) => (
              <article className="team-card" key={member.name}>
                <div className="team-img-wrap">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-body">
                  <span className={`team-badge mono ${idx === 0 ? "primary" : ""}`}>
                    {member.badge}
                  </span>
                  <h3>{member.name}</h3>
                  <p className="team-role">
                    {member.role} <span className="mono">• {member.credentials}</span>
                  </p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          STATUTORY IDENTITY STRIP
          ========================================================= */}
      <section className="about-statutory">
        <div className="about-statutory-inner">
          <div className="stat-box">
            <span className="mono stat-label">SEBI Registration No.</span>
            <strong className="mono">INA000019482</strong>
          </div>
          <div className="stat-box">
            <span className="mono stat-label">BASL Membership ID</span>
            <strong className="mono">BASL-2184</strong>
          </div>
          <div className="stat-box">
            <span className="mono stat-label">Corporate Identity (CIN)</span>
            <strong className="mono">U67190MH2021PTC364821</strong>
          </div>
          <div className="stat-box">
            <span className="mono stat-label">Registered Office</span>
            <strong>Maker Maxity, BKC, Mumbai — 400051</strong>
          </div>
        </div>

        <div className="about-cta-row">
          <button
            type="button"
            className="btn-pill"
            onClick={() => onNavigate("home", "#contact")}
          >
            Schedule Discovery Call <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="about-btn-ghost"
            onClick={() => onNavigate("home", "#services")}
          >
            Explore Services
          </button>
        </div>
      </section>
    </main>
  );
}
