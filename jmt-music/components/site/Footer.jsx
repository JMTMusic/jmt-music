import { CONTACT_EMAIL, externalLinks } from "@/lib/site-links";

export function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #dcdcd7" }}>
      <div className="jmt-footer">
        <span>© {new Date().getFullYear()} JMT Music · Jonathan Tripp, Producer</span>
        <nav aria-label="Footer">
          <a href={externalLinks.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </nav>
      </div>
    </footer>
  );
}
