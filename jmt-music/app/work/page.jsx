import { START_URL } from "@/lib/site-links";
import { CtaBand } from "@/components/site/CtaBand";
import { Player } from "@/components/site/Player";

export const metadata = {
  title: "Our Work — JMT Music",
  description: "A selection of productions from JMT Music. Filter by genre and press play on anything.",
  alternates: { canonical: "/work/" }
};

export default function Page() {
  return (
    <>

<section style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(64px, 10vw, 100px) clamp(20px, 5vw, 40px) clamp(64px, 10vw, 100px)" }}>
<h1 style={{ margin: "0", fontWeight: "600", fontSize: "clamp(44px, 8vw, 80px)", lineHeight: "1", letterSpacing: "-0.035em" }}>Our work.</h1>
<p style={{ margin: "28px 0 0", maxWidth: "640px", fontSize: "clamp(17px, 2.2vw, 20px)", lineHeight: "1.6", color: "#4a4a4a" }}>A selection of productions from JMT Music. Filter by genre and press play on anything.</p>
</section>
<section style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 clamp(20px, 5vw, 40px) clamp(96px, 14vw, 140px)" }}>
<Player variant="work" />
</section>

      <CtaBand />
    </>
  );
}
