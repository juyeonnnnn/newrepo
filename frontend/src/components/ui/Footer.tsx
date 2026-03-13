// src/components/ui/Footer.tsx

import Link from "next/link";
import Image from "next/image";

const P: React.CSSProperties = { fontFamily: "'Poppins', sans-serif" };

export default function Footer() {
    return (
        <>
            <style>{`
        .ft-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          gap: 40px;
          align-items: start;
        }
        /* Mobile: 2 columns — col 1: Discover+Account | col 2: Get in Touch */
        @media (max-width: 767px) {
          .ft-grid {
            grid-template-columns: 1fr 1fr;
            gap: 28px;
          }
          /* Logo spans both columns */
          .ft-logo-col {
            grid-column: 1 / -1;
          }
          /* Discover + Account share one cell */
          .ft-links-col {
            display: flex;
            flex-direction: column;
            gap: 24px;
          }
        }
        /* Desktop: each section is its own column, ft-links-col wrapper is invisible */
        @media (min-width: 768px) {
          .ft-links-col {
            display: contents;
          }
        }
        .ft-link {
          font-family: 'Poppins', sans-serif;
          font-size: 0.8125rem;
          color: #57534e;
          text-decoration: none;
          font-weight: 300;
          display: block;
          margin-bottom: 10px;
        }
        .ft-link:hover { color: #1c1917; }
        .ft-heading {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          color: #1c1917;
          margin: 0 0 16px 0;
          font-size: 0.9375rem;
        }
      `}</style>

            <footer style={{ backgroundColor: "#f0ebe0", borderTop: "1px solid #e0d8c8", marginTop: "64px" }}>
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "48px 32px" }}>
                    <div className="ft-grid">

                        {/* ── Logo column — spans full width on mobile ── */}
                        <div className="ft-logo-col">
                            <div style={{ position: "relative", marginBottom: "14px" }}>
                                <hr style={{
                                    border: "none",
                                    borderTop: "2.5px solid #1c1917",
                                    margin: 0,
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                }} />
                                <div style={{ display: "flex", justifyContent: "center", paddingBottom: "14px" }}>
                                    <Image
                                        src="/images/Logo.png"
                                        alt="NestUP"
                                        width={160}
                                        height={56}
                                        style={{ objectFit: "contain", height: "auto", maxWidth: "100%" }}
                                    />
                                </div>
                            </div>
                            <p style={{ ...P, fontSize: "0.75rem", color: "#78716c", fontWeight: 300, lineHeight: 1.6, margin: 0 }}>
                                © 2026 University Student Accommodation Tracker. Developed for CMSC 128.
                            </p>
                        </div>
                        <div className="ft-links-col">

                            {/* Discover */}
                            <div>
                                <p className="ft-heading">Discover</p>
                                <Link href="/" className="ft-link">Home</Link>
                                <Link href="/dashboard/accommodations" className="ft-link">Housing Gallery</Link>
                            </div>

                            {/* Account */}
                            <div>
                                <p className="ft-heading">Account</p>
                                <Link href="/dashboard" className="ft-link">Dashboard</Link>
                                <Link href="/dashboard/applications" className="ft-link">My Applications</Link>
                                <Link href="/dashboard/accommodations" className="ft-link">Saved Dorms</Link>
                            </div>

                        </div>

                        {/* ── Get in Touch ── */}
                        <div>
                            <p className="ft-heading">Get in Touch</p>
                            <Link href="#" className="ft-link">Help Center</Link>
                            <Link href="#" className="ft-link">Contact Us</Link>

                            <div style={{ display: "flex", gap: "16px", marginTop: "20px" }}>
                                <a href="#" aria-label="Instagram" style={{ color: "#8b2e2e" }}>
                                    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                        <circle cx="12" cy="12" r="4" />
                                        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                                    </svg>
                                </a>
                                <a href="#" aria-label="Facebook" style={{ color: "#8b2e2e" }}>
                                    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                                    </svg>
                                </a>
                                <a href="#" aria-label="Twitter" style={{ color: "#8b2e2e" }}>
                                    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </footer>
        </>
    );
}