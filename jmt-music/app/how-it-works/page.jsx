import { START_URL } from "@/lib/site-links";
import { CtaBand } from "@/components/site/CtaBand";

export const metadata = {
  title: "How It Works — JMT Music",
  description: "Collaborative from the first idea to the finished record. Send what you have, talk it through, build it together and make it yours.",
  alternates: { canonical: "/how-it-works/" }
};

export default function Page() {
  return (
    <>

<section style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(64px, 10vw, 100px) clamp(20px, 5vw, 40px) clamp(64px, 10vw, 100px)" }}>
<h1 style={{ margin: "0", fontWeight: "600", fontSize: "clamp(44px, 8vw, 80px)", lineHeight: "1", letterSpacing: "-0.035em" }}>How it works.</h1>
<p style={{ margin: "28px 0 0", maxWidth: "640px", fontSize: "clamp(17px, 2.2vw, 20px)", lineHeight: "1.6", color: "#4a4a4a" }}>Collaborative from the first idea to the finished record. You stay involved at every step, without having to figure out production on your own.</p><svg viewBox="0 0 1160 72" preserveAspectRatio="none" aria-hidden="true" style={{ display: "block", width: "100%", height: "72px", marginTop: "clamp(48px, 8vw, 80px)" }}><path d="M0.0 29.0V43.0 M4.9 30.0V42.0 M9.7 31.1V40.9 M14.6 30.6V41.4 M19.4 30.5V41.5 M24.3 32.5V39.5 M29.1 30.1V41.9 M34.0 30.7V41.3 M38.8 31.0V41.0 M43.7 29.1V42.9 M48.5 30.4V41.6 M53.4 32.4V39.6 M58.2 28.1V43.9 M63.1 27.9V44.1 M67.9 29.6V42.4 M72.8 30.6V41.4 M77.7 31.5V40.5 M82.5 29.7V42.3 M87.4 28.5V43.5 M92.2 30.1V41.9 M97.1 31.6V40.4 M101.9 32.1V39.9 M106.8 30.3V41.7 M111.6 28.9V43.1 M116.5 29.6V42.4 M121.3 30.6V41.4 M126.2 31.6V40.4 M131.0 31.5V40.5 M135.9 30.8V41.2 M140.8 30.2V41.8 M145.6 30.2V41.8 M150.5 32.0V40.0 M155.3 30.0V42.0 M160.2 31.2V40.8 M165.0 30.6V41.4 M169.9 30.3V41.7 M174.7 32.1V39.9 M179.6 28.6V43.4 M184.4 29.6V42.4 M189.3 29.6V42.4 M194.1 30.2V41.8 M199.0 31.5V40.5 M203.8 32.4V39.6 M208.7 28.8V43.2 M213.6 29.2V42.8 M218.4 31.5V40.5 M223.3 30.0V42.0 M228.1 29.4V42.6 M233.0 32.1V39.9 M237.8 29.1V42.9 M242.7 29.9V42.1 M247.5 29.0V43.0 M252.4 30.4V41.6 M257.2 30.0V42.0 M262.1 30.2V41.8 M266.9 29.4V42.6 M271.8 29.8V42.2 M276.7 30.6V41.4 M281.5 30.6V41.4 M286.4 31.0V41.0 M291.2 29.2V42.8 M296.1 27.6V44.4 M300.9 29.2V42.8 M305.8 28.4V43.6 M310.6 28.7V43.3 M315.5 29.0V43.0 M320.3 27.6V44.4 M325.2 27.0V45.0 M330.0 28.8V43.2 M334.9 28.5V43.5 M339.7 27.2V44.8 M344.6 29.0V43.0 M349.5 29.5V42.5 M354.3 27.8V44.2 M359.2 20.3V51.7 M364.0 15.7V56.3 M368.9 14.1V57.9 M373.7 14.6V57.4 M378.6 18.0V54.0 M383.4 18.3V53.7 M388.3 14.7V57.3 M393.1 13.0V59.0 M398.0 12.5V59.5 M402.8 14.1V57.9 M407.7 15.4V56.6 M412.6 18.1V53.9 M417.4 13.9V58.1 M422.3 13.1V58.9 M427.1 15.0V57.0 M432.0 17.3V54.7 M436.8 12.2V59.8 M441.7 15.7V56.3 M446.5 14.2V57.8 M451.4 14.1V57.9 M456.2 18.7V53.3 M461.1 14.5V57.5 M465.9 12.7V59.3 M470.8 14.2V57.8 M475.6 12.6V59.4 M480.5 13.4V58.6 M485.4 17.1V54.9 M490.2 13.8V58.2 M495.1 13.7V58.3 M499.9 17.4V54.6 M504.8 12.1V59.9 M509.6 14.2V57.8 M514.5 17.1V54.9 M519.3 12.2V59.8 M524.2 12.9V59.1 M529.0 16.6V55.4 M533.9 13.3V58.7 M538.7 16.2V55.8 M543.6 18.2V53.8 M548.5 12.5V59.5 M553.3 14.6V57.4 M558.2 18.0V54.0 M563.0 14.5V57.5 M567.9 16.7V55.3 M572.7 17.0V55.0 M577.6 13.6V58.4 M582.4 13.3V58.7 M587.3 17.4V54.6 M592.1 11.8V60.2 M597.0 9.7V62.3 M601.8 7.0V65.0 M606.7 9.4V62.6 M611.5 10.5V61.5 M616.4 9.9V62.1 M621.3 15.0V57.0 M626.1 11.2V60.8 M631.0 13.8V58.2 M635.8 13.8V58.2 M640.7 14.3V57.7 M645.5 11.6V60.4 M650.4 19.1V52.9 M655.2 10.2V61.8 M660.1 9.2V62.8 M664.9 10.4V61.6 M669.8 7.5V64.5 M674.6 5.9V66.1 M679.5 6.8V65.2 M684.4 11.4V60.6 M689.2 14.1V57.9 M694.1 18.3V53.7 M698.9 12.0V60.0 M703.8 10.0V62.0 M708.6 15.8V56.2 M713.5 8.1V63.9 M718.3 2.9V69.1 M723.2 7.7V64.3 M728.0 7.4V64.6 M732.9 7.5V64.5 M737.7 13.2V58.8 M742.6 12.7V59.3 M747.4 19.8V52.2 M752.3 13.3V58.7 M757.2 11.5V60.5 M762.0 11.8V60.2 M766.9 17.1V54.9 M771.7 16.8V55.2 M776.6 11.8V60.2 M781.4 8.3V63.7 M786.3 8.3V63.7 M791.1 9.2V62.8 M796.0 12.8V59.2 M800.8 13.5V58.5 M805.7 13.8V58.2 M810.5 14.3V57.7 M815.4 13.1V58.9 M820.3 17.0V55.0 M825.1 12.3V59.7 M830.0 12.0V60.0 M834.8 12.1V59.9 M839.7 8.5V63.5 M844.5 13.2V58.8 M849.4 11.3V60.7 M854.2 9.6V62.4 M859.1 16.0V56.0 M863.9 10.8V61.2 M868.8 14.8V57.2 M873.6 17.7V54.3 M878.5 11.6V60.4 M883.3 12.8V59.2 M888.2 18.1V53.9 M893.1 11.5V60.5 M897.9 9.3V62.7 M902.8 11.7V60.3 M907.6 8.0V64.0 M912.5 6.6V65.4 M917.3 7.6V64.4 M922.2 10.1V61.9 M927.0 14.5V57.5 M931.9 17.7V54.3 M936.7 11.5V60.5 M941.6 10.6V61.4 M946.4 16.7V55.3 M951.3 9.6V62.4 M956.2 3.1V68.9 M961.0 6.5V65.5 M965.9 7.4V64.6 M970.7 7.4V64.6 M975.6 12.0V60.0 M980.4 17.5V54.5 M985.3 15.0V57.0 M990.1 12.4V59.6 M995.0 12.0V60.0 M999.8 11.9V60.1 M1004.7 16.1V55.9 M1009.5 18.9V53.1 M1014.4 14.1V57.9 M1019.2 7.2V64.8 M1024.1 10.0V62.0 M1029.0 10.4V61.6 M1033.8 9.6V62.4 M1038.7 13.9V58.1 M1043.5 13.3V58.7 M1048.4 14.3V57.7 M1053.2 17.5V54.5 M1058.1 13.7V58.3 M1062.9 11.9V60.1 M1067.8 12.5V59.5 M1072.6 15.0V57.0 M1077.5 30.3V41.7 M1082.3 32.7V39.3 M1087.2 33.7V38.3 M1092.1 34.1V37.9 M1096.9 34.7V37.3 M1101.8 35.1V36.9 M1106.6 35.4V36.6 M1111.5 35.6V36.4 M1116.3 35.8V36.2 M1121.2 35.9V36.1 M1126.0 35.9V36.1 M1130.9 36.0V36.0 M1135.7 36.0V36.0 M1140.6 36.0V36.0 M1145.4 36.0V36.0 M1150.3 36.0V36.0 M1155.1 36.0V36.0 M1160.0 36.0V36.0" stroke="#c9c9c3" strokeWidth="1.4" strokeLinecap="round" fill="none" /><path d="M0 36H1160" stroke="#2559B8" strokeWidth="1" opacity="0.35" /></svg>
</section>
<section style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 clamp(20px, 5vw, 40px) clamp(80px, 12vw, 120px)" }}>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "16px 80px", padding: "44px 0", borderTop: "1px solid #cfcfc9", position: "relative" }}>
<i aria-hidden="true" style={{ position: "absolute", top: "-1px", left: "0", width: "40px", height: "2px", background: "#2559B8" }} />
<div style={{ display: "flex", gap: "24px", alignItems: "baseline" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#2559B8" }}>01</span><h2 style={{ margin: "0", fontWeight: "600", fontSize: "clamp(26px, 3.6vw, 34px)", letterSpacing: "-0.02em", lineHeight: "1.15" }}>Send what you&apos;ve got</h2></div>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#4a4a4a", fontSize: "18px" }}>Share your idea, demo, lyrics, or whatever you&apos;re working on. It doesn&apos;t need to be polished. Start a project and share a link to anything you&apos;d like me to hear, even if it hasn&apos;t been released.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "16px 80px", padding: "44px 0", borderTop: "1px solid #cfcfc9", position: "relative" }}>
<i aria-hidden="true" style={{ position: "absolute", top: "-1px", left: "0", width: "40px", height: "2px", background: "#2559B8" }} />
<div style={{ display: "flex", gap: "24px", alignItems: "baseline" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#2559B8" }}>02</span><h2 style={{ margin: "0", fontWeight: "600", fontSize: "clamp(26px, 3.6vw, 34px)", letterSpacing: "-0.02em", lineHeight: "1.15" }}>Let&apos;s talk about it</h2></div>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#4a4a4a", fontSize: "18px" }}>We&apos;ll discuss your vision, what you need, and how I can help bring it to life. It&apos;s a real conversation about your music and whether working together is a good fit.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "16px 80px", padding: "44px 0", borderTop: "1px solid #cfcfc9", position: "relative" }}>
<i aria-hidden="true" style={{ position: "absolute", top: "-1px", left: "0", width: "40px", height: "2px", background: "#2559B8" }} />
<div style={{ display: "flex", gap: "24px", alignItems: "baseline" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#2559B8" }}>03</span><h2 style={{ margin: "0", fontWeight: "600", fontSize: "clamp(26px, 3.6vw, 34px)", letterSpacing: "-0.02em", lineHeight: "1.15" }}>Build it together</h2></div>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#4a4a4a", fontSize: "18px" }}>We&apos;ll shape your sound together, exploring ideas, refining the production, and making sure every decision feels true to your vision. I share early sketches along the way, and your feedback guides where we take them.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "16px 80px", padding: "44px 0", borderTop: "1px solid #cfcfc9", position: "relative" }}>
<i aria-hidden="true" style={{ position: "absolute", top: "-1px", left: "0", width: "40px", height: "2px", background: "#2559B8" }} />
<div style={{ display: "flex", gap: "24px", alignItems: "baseline" }}><span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", color: "#2559B8" }}>04</span><h2 style={{ margin: "0", fontWeight: "600", fontSize: "clamp(26px, 3.6vw, 34px)", letterSpacing: "-0.02em", lineHeight: "1.15" }}>Make it yours</h2></div>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#4a4a4a", fontSize: "18px" }}>Once we&apos;re happy with the result, you&apos;ll receive the finished production or individual elements we agreed on.</p>
</div>
<div style={{ borderTop: "1px solid #cfcfc9" }}></div>
</section>
<section style={{ borderTop: "1px solid #dcdcd7", background: "#ececE8" }}>
<div style={{ position: "relative", maxWidth: "1240px", margin: "0 auto", padding: "clamp(80px, 12vw, 120px) clamp(20px, 5vw, 40px)" }}>
<i className="tick" aria-hidden="true" />
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: "32px 80px" }}>
<h2 style={{ margin: "0", fontWeight: "600", fontSize: "clamp(34px, 6vw, 48px)", lineHeight: "1.05", letterSpacing: "-0.03em" }}>What you need<br />to get started</h2>
<div>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#4a4a4a", fontSize: "18px" }}>Just your idea. You don&apos;t need a studio recording, a polished demo or production skills. If you have something you can share — a link, a voice memo, a rough recording — great. If not, we start from the conversation.</p>
</div>
</div>
</div>
</section>

      <CtaBand />
    </>
  );
}
