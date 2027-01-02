import { useRef, useState } from "react";
import gsap from "gsap";

export default function ContactSection() {
  const sectionRef = useRef(null);
  const fileInputRef = useRef(null);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [fileName, setFileName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    setFileName(file ? file.name : "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitted) return;

    const tl = gsap.timeline();
    // Fade out form fields slightly while the white wavy panel sweeps smoothly left -> right over the image
    tl.to(".contact-form-inner", {
      opacity: 0,
      x: 24,
      duration: 0.35,
      ease: "power2.in",
    })
      .to(
        ".contact-white-sweep",
        {
          x: "0%",
          duration: 0.95,
          ease: "power3.inOut",
          onStart: () => setSubmitted(true),
        },
        "-=0.1"
      )
      .to(
        ".contact-wave-edge",
        {
          x: "100vw",
          duration: 0.95,
          ease: "power3.inOut",
        },
        "<"
      )
      .fromTo(
        ".contact-thankyou",
        { opacity: 0, y: 24, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" },
        "-=0.3"
      );
  };

  const handleReset = () => {
    const tl = gsap.timeline();
    tl.to(".contact-thankyou", {
      opacity: 0,
      y: -16,
      duration: 0.3,
      ease: "power2.in",
    })
      .to(
        ".contact-white-sweep",
        {
          x: "-100%",
          duration: 0.85,
          ease: "power3.inOut",
        },
        "-=0.05"
      )
      .to(
        ".contact-wave-edge",
        {
          x: "0vw",
          duration: 0.85,
          ease: "power3.inOut",
          onComplete: () => {
            setSubmitted(false);
            setForm({ firstName: "", lastName: "", email: "", message: "" });
            setFileName("");
          },
        },
        "<"
      )
      .fromTo(
        ".contact-form-inner",
        { opacity: 0, x: -18 },
        { opacity: 1, x: 0, duration: 0.55, ease: "power2.out" },
        "-=0.25"
      );
  };

  return (
    <section
      className={`contact-section ${submitted ? "is-submitted" : ""}`}
      id="contact"
      ref={sectionRef}
      aria-label="Contact Vintushtech Demo IA"
    >
      {/* RIGHT FULL-BLEED SCENIC PHOTO (covered cleanly when form closes left -> right) */}
      <div className="contact-media" aria-hidden="true">
        <img
          src="/assets/mandate-nri.jpg"
          alt="Mumbai Bandra-Worli Sea Link at dusk"
          className="contact-bg-img"
        />
      </div>

      {/* FULL-WIDTH WHITE CURTAIN THAT SWEEPS LEFT -> RIGHT ON SUBMIT */}
      <div className="contact-white-sweep" aria-hidden="true" />

      {/* LEFT WHITE PANEL WITH ORGANIC WAVY EDGE + DASHED PARALLEL LINE */}
      <div className="contact-left-panel">
        {/* Wavy divider edge attached to the right side of the form panel */}
        <svg
          className="contact-wave-edge"
          viewBox="0 0 220 900"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Solid ivory organic curve matching the unified page background */}
          <path
            d="M0,0 L165,0 C115,110 42,165 82,295 C124,425 142,465 92,605 C46,735 76,815 110,900 L0,900 Z"
            fill="#F7F5F0"
          />
          {/* Subtle dashed parallel curve line matching the reference UI */}
          <path
            d="M118,0 C74,115 10,175 44,300 C82,430 100,470 54,605 C12,730 34,815 68,900"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="2"
            strokeDasharray="7 8"
          />
        </svg>

        <div className="contact-form-inner">
          <h2 className="contact-title">
            Schedule a discovery call<span className="contact-dot">.</span>
          </h2>
          <p className="contact-sub">
            No sales pitch — reach our Principal Officer directly at{" "}
            <a href="mailto:po@vintushtech.in">po@vintushtech.in</a>
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-row-2">
              <label className="contact-field">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First name"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
                <svg className="field-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM9 8.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm4 7.5H5v-.75c0-1.33 2.67-2 4-2s4 .67 4 2V16zm6-1h-4v-1.5h4V15zm0-3h-4v-1.5h4V12zm0-3h-4V7.5h4V9z" />
                </svg>
              </label>

              <label className="contact-field">
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
                <svg className="field-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM9 8.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm4 7.5H5v-.75c0-1.33 2.67-2 4-2s4 .67 4 2V16zm6-1h-4v-1.5h4V15zm0-3h-4v-1.5h4V12zm0-3h-4V7.5h4V9z" />
                </svg>
              </label>
            </div>

            <label className="contact-field">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <svg className="field-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </label>

            <label className="contact-field contact-textarea-field">
              <textarea
                name="message"
                placeholder="Message"
                rows="4"
                value={form.message}
                onChange={handleChange}
                required
              />
              <svg className="field-icon field-icon-top" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5v-3h3.56c.69 1.19 1.97 2 3.45 2s2.75-.81 3.45-2H19v3zm0-5h-4.99c0 1.1-.9 2-2 2s-2-.9-2-2H5V5h14v9z" />
              </svg>
            </label>

            <div className="contact-actions">
              <input
                ref={fileInputRef}
                type="file"
                className="contact-file-hidden"
                onChange={handleFile}
                aria-label="Add attachment"
              />
              <button
                type="button"
                className="contact-btn-attach"
                onClick={() => fileInputRef.current?.click()}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
                </svg>
                <span>{fileName || "Add attachment"}</span>
              </button>

              <button type="submit" className="contact-btn-send">
                Send message
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* THANK YOU CONFIRMATION (Appears after white panel closes left -> right) */}
      <div className="contact-thankyou" aria-live="polite">
        <div className="thankyou-check" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2>
          Thank you for contacting us{form.firstName ? `, ${form.firstName}` : ""}
          <span className="contact-dot">.</span>
        </h2>
        <p>
          Your inquiry has been received by the Vintushtech Demo IA desk (demo submission). Our Principal Officer typically responds within 48 hours.
        </p>
        <button type="button" className="contact-btn-attach" onClick={handleReset}>
          Send another message
        </button>
      </div>
    </section>
  );
}
