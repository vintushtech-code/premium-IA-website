import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);

  useEffect(() => {
    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Initial positions (identical to original script.js)
      gsap.set("#scene2", { yPercent: 100 });
      gsap.set("#f2Fg", { yPercent: 14, scale: 1.08, transformOrigin: "50% 100%" });
      gsap.set("#scene3", { xPercent: -100, yPercent: 0 });
      gsap.set("#scene4", { yPercent: 100 });
      gsap.set("#scene5", { yPercent: 100 });
      gsap.set("#f5Fg", { yPercent: 12, scale: 1.08, transformOrigin: "50% 100%" });
      gsap.set("#cinemaEnd", { yPercent: 100 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#scrollTrack",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      /* =========================================================
         FRAME 1 (0 -> 0.18): Dawn Skyline Parts Over Shared Sky
         ========================================================= */
      tl.to("#scrollCue", { y: -110, opacity: 0, duration: 0.07, ease: "power1.in" }, 0)
        .to("#skyImg", { scale: 1.08, yPercent: -2, transformOrigin: "50% 25%", duration: 0.85, ease: "none" }, 0)

        .to("#f1Base", { scale: 1.06, yPercent: 6, opacity: 0, transformOrigin: "50% 70%", duration: 0.18, ease: "power1.in" }, 0.03)
        .to("#f1Mid", { scale: 1.15, yPercent: 18, transformOrigin: "50% 100%", duration: 0.18, ease: "none" }, 0)
        .to("#f1Fg", { scale: 1.28, yPercent: 38, transformOrigin: "50% 100%", duration: 0.18, ease: "none" }, 0)

        /* =========================================================
           FRAME 2 (0.09 -> 0.30): Research Desk & Pillar Rise Up
           ========================================================= */
        .to("#scene2", { yPercent: 0, duration: 0.15, ease: "power1.inOut" }, 0.09)
        .to("#f2Fg", { yPercent: 0, scale: 1.0, duration: 0.15, ease: "power1.out" }, 0.09)
        .to("#f2Base", { scale: 1.03, yPercent: -1, duration: 0.07, ease: "none" }, 0.24)
        .to("#f2Fg", { scale: 1.08, yPercent: 3, duration: 0.07, ease: "none" }, 0.24)
        .to("#scene2", { yPercent: 16, opacity: 0, duration: 0.1, ease: "power1.in" }, 0.29)

        /* =========================================================
           FRAME 3 (0.27 -> 0.49): Consultation Enters Left -> Right
           ========================================================= */
        .to("#scene3", { xPercent: 0, duration: 0.16, ease: "power1.inOut" }, 0.27)
        .to("#f3Base", { scale: 1.03, yPercent: -1, transformOrigin: "50% 60%", duration: 0.07, ease: "none" }, 0.43)
        .to("#scene3", { yPercent: 16, opacity: 0, duration: 0.1, ease: "power1.in" }, 0.48)

        /* =========================================================
           FRAME 4 (0.46 -> 0.67): Sunset Vision & Origami Rise Up
           ========================================================= */
        .to("#warmSunsetTint", { opacity: 1, duration: 0.14, ease: "none" }, 0.46)
        .to("#scene4", { yPercent: 0, duration: 0.15, ease: "power1.inOut" }, 0.46)
        .to("#f4Base", { scale: 1.04, yPercent: -1.5, transformOrigin: "50% 60%", duration: 0.07, ease: "none" }, 0.61)
        .to("#scene4", { yPercent: 16, opacity: 0, duration: 0.1, ease: "power1.in" }, 0.66)

        /* =========================================================
           FRAME 5 (0.64 -> 0.84): Morning Horizon & Rupee Coins
           ========================================================= */
        .to("#warmSunsetTint", { opacity: 0, duration: 0.12, ease: "none" }, 0.65)
        .to("#scene5", { yPercent: 0, duration: 0.15, ease: "power1.inOut" }, 0.65)
        .to("#f5Fg", { yPercent: 0, scale: 1.0, duration: 0.15, ease: "power1.out" }, 0.65)
        .to("#f5Base", { scale: 1.03, yPercent: -1, transformOrigin: "50% 60%", duration: 0.05, ease: "none" }, 0.8)
        .to("#f5Fg", { scale: 1.08, yPercent: 3, transformOrigin: "50% 100%", duration: 0.05, ease: "none" }, 0.8)

        /* =========================================================
           CINEMATIC EVENING MOVIE TITLE CARD (Rises Bottom -> Top over Frame 5)
           ========================================================= */
        .to("#cinemaEnd", { yPercent: 0, duration: 0.14, ease: "power1.inOut" }, 0.83)
        .to("#cinemaContent", { opacity: 1, y: 0, scale: 1, duration: 0.1, ease: "power2.out" }, 0.87);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* =========================================================
          HERO PARALLAX SCROLL SECTION (Unified Frame 1 Sky + 5 Frames + Welcome Text)
          ========================================================= */}
      <section className="scroll-track" id="scrollTrack" aria-label="Kosh Fiduciary Hero Journey">
        <div className="stage">
          {/* SHARED CONTINUOUS SKY & CLOUDS (FROM FRAME 1) */}
          <div className="shared-sky" id="sharedSky">
            <img src="/assets/frame1-sky-only.png" alt="" aria-hidden="true" className="layer layer-sky" id="skyImg" />
            <div className="warm-sunset-tint" id="warmSunsetTint" />
          </div>

          {/* FRAME 1: DAWN SKYLINE */}
          <div className="scene scene-1" id="scene1">
            <img src="/assets/frame1-base.png" alt="Dawn Financial Skyline" className="layer layer-base" id="f1Base" />
            <img src="/assets/frame1-mid.png" alt="" aria-hidden="true" className="layer layer-mid" id="f1Mid" />
            <img src="/assets/frame1-fg.png" alt="" aria-hidden="true" className="layer layer-fg" id="f1Fg" />
          </div>

          {/* FRAME 2: RESEARCH DESK & INSTITUTIONAL PILLAR */}
          <div className="scene scene-2" id="scene2">
            <img src="/assets/frame2-cutout.png" alt="Research Analysis and Institutional Trust" className="layer layer-base" id="f2Base" />
            <img src="/assets/frame2-fg.png" alt="" aria-hidden="true" className="layer layer-fg" id="f2Fg" />
          </div>

          {/* FRAME 3: FIDUCIARY ADVISOR & CLIENT CONSULTATION (Left-to-Right) */}
          <div className="scene scene-3" id="scene3">
            <img src="/assets/frame3-consult-cutout.png" alt="Fiduciary Advisor and Client Consultation" className="layer layer-base" id="f3Base" />
          </div>

          {/* FRAME 4: SUNSET VISION & ORIGAMI BIRDS */}
          <div className="scene scene-4" id="scene4">
            <img src="/assets/frame3-cutout.png" alt="Sunset Vision and Origami Growth" className="layer layer-base" id="f4Base" />
          </div>

          {/* FRAME 5: GOAL HORIZON & RUPEE COIN GROWTH */}
          <div className="scene scene-5" id="scene5">
            <img src="/assets/frame5-cutout.png" alt="Goal Planning and Rupee Wealth Growth" className="layer layer-base" id="f5Base" />
            <img src="/assets/frame5-fg.png" alt="" aria-hidden="true" className="layer layer-fg" id="f5Fg" />
          </div>

          {/* CINEMATIC WELCOME TITLE OVERLAY (After Frame 5) */}
          <div className="cinema-end" id="cinemaEnd">
            <div className="cinema-glow" />
            <div className="cinema-content" id="cinemaContent">
              <p className="cinema-eyebrow mono">KOSH FIDUCIARY ADVISORS • SEBI REG. INA000019482</p>
              <h2 className="cinema-title">Welcome to the Investment Advisor Demo</h2>
              <div className="cinema-rule" />
              <span className="cinema-sub mono">Continue scrolling to enter ↓</span>
            </div>
          </div>

          {/* Opening Animated Scroll Down Cue */}
          <div className="scroll-cue" id="scrollCue">
            <span>Scroll Down</span>
            <svg width="46" height="26" viewBox="0 0 46 26" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polyline
                points="4,4 23,22 42,4"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* =========================================================
          COMBINED STORY HERO SECTION (After Welcome Title)
          ========================================================= */}
      <section className="site-hero" id="postHero">
        <div className="hero-media">
          <img
            src="/assets/hero-combined.png"
            alt="Kosh Fiduciary Advisory Panorama — Adviser, Client, Mumbai BKC, Bandra-Worli Sea Link and Rupee Growth"
            className="hero-bg-img"
          />
          <div className="hero-scrim" />
        </div>

        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow mono">SEBI Reg. INA000019482 • BASL-2184 • Zero-Commission Fiduciary</p>
            <h1>Independent wealth architecture, billed transparently—never hidden in your NAV.</h1>
            <p className="lead">
              Kosh Fiduciary advises Indian families, senior executives, founders, and NRIs exclusively on a conflict-free, fee-only basis.
            </p>

            <div className="cta-row">
              <a href="#postHero" className="btn btn-copper">Book Discovery Call</a>
              <a href="#postHero" className="btn btn-ghost">Run Commission Audit</a>
            </div>

            <div className="metrics-bar">
              <div className="metric">
                <strong className="mono">0%</strong>
                <span>Product Commissions</span>
              </div>
              <div className="metric">
                <strong className="mono">₹1,51,000</strong>
                <span>SEBI Cap / Year</span>
              </div>
              <div className="metric">
                <strong className="mono">21 Days</strong>
                <span>Max Grievance SLA</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
