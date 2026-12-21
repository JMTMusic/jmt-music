import { START_URL } from "@/lib/site-links";
import { CtaBand } from "@/components/site/CtaBand";

export const metadata = {
  title: "About — JMT Music",
  description: "Jonathan Tripp is the founder and producer behind JMT Music, a pianist and producer in Malvern, PA.",
  alternates: { canonical: "/about/" }
};

export default function Page() {
  return (
    <>

<section style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(64px, 10vw, 100px) clamp(20px, 5vw, 40px) clamp(96px, 14vw, 140px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "56px 80px", alignItems: "center" }}>
<div style={{ position: "relative" }}>
<div aria-hidden="true" style={{ position: "absolute", inset: "0", transform: "translate(-16px, 16px)", border: "1px solid #b9b9b2", borderRadius: "22px" }}></div>
<img src="/images/jonathan-tripp-piano.jpg" alt="Jonathan Tripp at a grand piano" className="card" style={{ position: "relative", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "40% 30%", display: "block", borderRadius: "20px", filter: "saturate(0.88) contrast(1.04)" }} />
</div>
<div>
<h1 style={{ margin: "0", fontWeight: "600", fontSize: "clamp(44px, 8vw, 80px)", lineHeight: "1", letterSpacing: "-0.035em" }}>About.</h1>
<p style={{ margin: "28px 0 0", maxWidth: "640px", fontSize: "clamp(17px, 2.2vw, 20px)", lineHeight: "1.6", color: "#4a4a4a" }}>I&apos;m Jonathan Tripp, the founder and producer behind JMT Music. My background as a pianist and musician shapes the way I approach production — focusing on melody, arrangement, and the details that make a song feel like your own.</p>
<p style={{ margin: "20px 0 0", maxWidth: "560px", fontSize: "17px", lineHeight: "1.65", color: "#4a4a4a", fontSize: "18px" }}>I started JMT Music to work directly with artists and songwriters, helping them develop their ideas into music they&apos;re proud to share. Whether we&apos;re building a song from scratch or refining something you&apos;ve already started, my goal is to bring your vision to life.</p>
<p style={{ margin: "32px 0 0", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b6b6b" }}>Pianist · Producer · Educator — Malvern, PA</p>
</div>
</section>
<section style={{ borderTop: "1px solid #dcdcd7" }}>
<div style={{ position: "relative", maxWidth: "1240px", margin: "0 auto", padding: "clamp(80px, 12vw, 120px) clamp(20px, 5vw, 40px)" }}>
<i className="tick" aria-hidden="true" />
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: "32px 80px" }}>
<h2 style={{ margin: "0", fontWeight: "600", fontSize: "clamp(34px, 6vw, 48px)", lineHeight: "1.05", letterSpacing: "-0.03em" }}>How I work</h2>
<div>
<p style={{ margin: "0", fontSize: "clamp(22px, 3vw, 28px)", fontWeight: "500", lineHeight: "1.4", letterSpacing: "-0.015em" }}>“Every artist has their own sound and vision. My job is to help bring that vision to life, creating something we can both be proud of.”</p>
<p style={{ margin: "28px 0 0", fontSize: "17px", lineHeight: "1.65", color: "#4a4a4a", fontSize: "18px" }}>Communication is at the center of every project. I work with artists as a collaborator — listening to your vision, sharing ideas, and building on what feels right to you.</p>
</div>
</div>
</div>
</section>

      <CtaBand />
    </>
  );
}
