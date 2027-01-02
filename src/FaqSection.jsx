import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  {
    id: "custody",
    num: "01",
    category: "Custody & Safety",
    stat: "0% Fund Custody",
    question: "Do I transfer my money to Vintushtech Demo IA's bank account?",
    answer:
      "Never. Under SEBI Investment Advisers regulations, we cannot take custody of client funds or execute trades on your behalf. Your investments stay in your own demat account, MFCentral, or AMC folios in your sole or joint name.",
  },
  {
    id: "feecap",
    num: "02",
    category: "Fee Structure",
    stat: "≤ ₹1,51,000 / Yr",
    question: "How is the ₹1,51,000 SEBI fee cap applied?",
    answer:
      "Under Fixed-Fee mode, total advisory fees per family cannot exceed ₹1,51,000 per annum. Our standard comprehensive retainer is ₹45,000 + 18% GST/year. Under AUA mode, fees are capped at 2.5% p.a. (our HNI rate is 0.65% p.a.). We never mix both modes for the same client.",
  },
  {
    id: "nri",
    num: "03",
    category: "Cross-Border NRI",
    stat: "RNOR & FEMA Ready",
    question: "Can NRIs in the US, Singapore, UAE, or UK engage a SEBI IA?",
    answer:
      "Yes. We advise NRIs across the Middle East, Singapore, Europe, and North America on India-domiciled assets, NRE/NRO/FCNR structuring, PFIC-safe allocations, and RNOR return-to-India tax windows.",
  },
  {
    id: "trail",
    num: "04",
    category: "Zero Commission",
    stat: "100% Direct Plans",
    question: "How do you transition Regular Plans without heavy tax?",
    answer:
      "We map your CAMS/KFintech CAS for exit loads and unrealized capital gains, then sequence switches around the annual ₹1.25L LTCG exemption—moving you cleanly into a 5–7 fund Direct core with zero ongoing distributor trail drag.",
  },
  {
    id: "grievance",
    num: "05",
    category: "Exit & Governance",
    stat: "21-Day Max SLA",
    question: "What if I want to pause, exit, or escalate a grievance?",
    answer:
      "You may terminate the mandate at any time with 30 days' written notice and receive a pro-rata refund of unearned fees. Any grievance is addressed by our Compliance Officer within 21 days (typical response: 48 hours), backed by SCORES 2.0 and SMART ODR.",
  },
];

export default function FaqSection() {
  const sectionRef = useRef(null);
  const [activeFaq, setActiveFaq] = useState(0);
  const [progress, setProgress] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=2400",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 1,
        scrub: 0.6,
        onUpdate: (self) => {
          setProgress(self.progress);
          const idx = Math.min(
            FAQS.length - 1,
            Math.floor(self.progress * FAQS.length)
          );
          setActiveFaq(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const total = FAQS.length;

  return (
    <section className="faq-section" id="faq" ref={sectionRef} aria-label="Frequently Asked Questions">
      <div className="faq-inner">
        {/* LEFT: Editorial Heading + Live Counter + Question Index */}
        <div className="faq-left">
          <p className="faq-eyebrow mono">Clarity Before Commitment</p>
          <h2 className="faq-heading">
            Questions clients
            <br />
            <em>frequently</em> ask.
          </h2>

          <div className="faq-counter-row">
            <span className="faq-counter-big">{FAQS[activeFaq].num}</span>
            <span className="faq-counter-sep">/</span>
            <span className="faq-counter-total mono">0{total}</span>
            <div className="faq-progress-track" aria-hidden="true">
              <div
                className="faq-progress-fill"
                style={{ width: `${Math.max(10, progress * 100)}%` }}
              />
            </div>
          </div>

          <div className="faq-index-list" role="tablist" aria-label="FAQ questions">
            {FAQS.map((item, idx) => {
              const isActive = idx === activeFaq;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`faq-index-btn ${isActive ? "active" : ""}`}
                  onClick={() => setActiveFaq(idx)}
                >
                  <span className="faq-idx-dot" aria-hidden="true" />
                  <span className="faq-idx-num mono">{item.num}</span>
                  <span className="faq-idx-label">{item.category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Scroll-Driven 3D Stacked Editorial FAQ Card Deck */}
        <div className="faq-deck-stage">
          {FAQS.map((item, idx) => {
            const offset = idx - activeFaq;
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const isPast = offset < 0;

            let transform = "translate3d(0, 0, 0) scale(1)";
            let opacity = 1;
            let zIndex = 10 - absOffset;

            if (isPast) {
              transform = `translate3d(0, ${Math.max(-68, offset * 34)}px, 0) scale(${Math.max(0.88, 1 + offset * 0.05)}) rotate(${Math.max(-4, offset * 2)}deg)`;
              opacity = Math.max(0, 1 + offset * 0.65);
            } else if (!isActive) {
              transform = `translate3d(0, ${Math.min(96, offset * 36)}px, 0) scale(${Math.max(0.86, 1 - offset * 0.055)}) rotate(${Math.min(3, offset * 1.1)}deg)`;
              opacity = Math.max(0.18, 1 - offset * 0.34);
            }

            return (
              <article
                key={item.id}
                className={`faq-card ${isActive ? "active" : ""}`}
                style={{
                  transform,
                  opacity,
                  zIndex,
                  pointerEvents: isActive ? "auto" : "none",
                }}
              >
                <div className="faq-card-top">
                  <span className="faq-card-cat mono">{item.category}</span>
                  <span className="faq-card-stat mono">{item.stat}</span>
                </div>

                <h3 className="faq-card-q">{item.question}</h3>
                <p className="faq-card-a">{item.answer}</p>

                <div className="faq-card-foot">
                  <span className="mono">
                    {item.num} of 0{total}
                  </span>
                  <span className="faq-card-hint mono">
                    {idx < total - 1 ? "Scroll for next ↓" : "Continue to contact ↓"}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
