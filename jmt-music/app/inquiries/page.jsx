import { InquiryForm } from "@/components/jmt/InquiryForm";
import styles from "@/components/jmt/jmt.module.css";
import { CONTACT_EMAIL, START_URL } from "@/lib/site-links";

export const metadata = {
  title: "Project Inquiries — JMT Music",
  description: "Tell JMT Music a little about you, your music, and what you're working on.",
  robots: { index: false, follow: true }
};

export default function InquiriesPage() {
  return (
    <>
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(64px, 10vw, 100px) clamp(20px, 5vw, 40px) clamp(48px, 7vw, 72px)" }}>
        <h1 style={{ margin: 0, fontWeight: 600, fontSize: "clamp(44px, 8vw, 80px)", lineHeight: 1, letterSpacing: "-0.035em" }}>Let&apos;s hear what you&apos;re building.</h1>
        <p style={{ margin: "28px 0 0", maxWidth: 640, fontSize: "clamp(17px, 2.2vw, 20px)", lineHeight: 1.6, color: "#4a4a4a" }}>
          Tell me a little about you, your music, and what you&apos;re working on. If it feels like a good fit, we&apos;ll figure out where to take it from there. Ready to start? You can also <a href={START_URL} style={{ textDecoration: "underline", textUnderlineOffset: 5 }}>start a project</a>.
        </p>
      </section>
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "0 clamp(20px, 5vw, 40px) clamp(96px, 14vw, 140px)" }}>
        <div className="card" style={{ background: "#ffffff", borderRadius: 24, border: "1px solid rgba(11,11,11,0.06)", padding: "clamp(24px, 5vw, 56px)" }}>
          <div className={`${styles.root} ${styles.light}`}>
            <InquiryForm />
          </div>
        </div>
        <p style={{ margin: "40px 0 0", fontSize: 15, color: "#6b6b6b" }}>
          General inquiries: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>
    </>
  );
}
