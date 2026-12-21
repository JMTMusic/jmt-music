"use client";

import { useRef, useState } from "react";
import { submitContact } from "@/app/contact/actions";
import { trackEvent } from "@/lib/analytics";
import styles from "./jmt.module.css";

const PROJECT_TYPES = [
  "Full Song Production",
  "Beat / Instrumental Production",
  "Mixing & Mastering",
  "Session Piano / Keys / Synths",
  "Other"
];

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function InquiryForm() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [statusMsg, setStatusMsg] = useState("");
  const token = useRef(null);
  const formRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const projectType = String(data.get("projectType") || "");
    const project = String(data.get("project") || "").trim();
    const honey = String(data.get("_honey") || "");

    const nextErrors = {};
    if (!name) nextErrors.name = "Please enter your name or artist name.";
    if (!email || !emailRe.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (!projectType) nextErrors.projectType = "Please choose a project type.";
    if (!project) nextErrors.project = "Tell me a little about the project.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setStatusMsg("Please fix the fields above.");
      return;
    }

    if (honey) return; // bot trap, silently drop

    setStatus("sending");
    setStatusMsg("Sending your inquiry…");

    const messageLines = [`Project type: ${projectType}`, "", project];

    try {
      token.current ||= crypto.randomUUID();
      const result = await submitContact({
        submissionToken: token.current,
        name,
        email,
        subject: `Project inquiry — ${projectType}`,
        message: messageLines.join("\n")
      });
      if (result.status === "error") throw new Error("send failed");
      trackEvent("contact_form_submit", { source: "inquiries_page", project_type: projectType });
      setStatus("success");
      setStatusMsg("");
      token.current = null;
    } catch {
      setStatus("error");
      setStatusMsg("Something went wrong sending your message. Try again, or email jmtmusicproductions@gmail.com directly.");
    }
  }

  if (status === "success") {
    return (
      <div className={styles.successPanel}>
        <p className={styles.eyebrow} style={{ color: "var(--blue)" }}>Inquiry Received.</p>
        <h2>Thank you for reaching out.</h2>
        <p>I&apos;ll take a look at what you sent and be in touch.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} className={styles.inquiryForm} onSubmit={handleSubmit} noValidate>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" hidden />

      <div className={styles.fGroup}>
        <label className={styles.fLabel} htmlFor="f-name">Name or artist name <span className={styles.req}>*</span></label>
        <input className={styles.field} id="f-name" name="name" type="text" autoComplete="name" required aria-required="true" aria-describedby="err-name" />
        <span className={styles.fError} id="err-name">{errors.name || ""}</span>
      </div>

      <div className={styles.fGroup}>
        <label className={styles.fLabel} htmlFor="f-email">Email <span className={styles.req}>*</span></label>
        <input className={styles.field} id="f-email" name="email" type="email" autoComplete="email" required aria-required="true" aria-describedby="err-email" />
        <span className={styles.fError} id="err-email">{errors.email || ""}</span>
      </div>

      <div className={styles.fGroup}>
        <span className={styles.fLabel} id="lbl-type">Project type <span className={styles.req}>*</span></span>
        <div className={styles.optGroup} role="radiogroup" aria-labelledby="lbl-type" aria-describedby="err-type">
          {PROJECT_TYPES.map((opt) => (
            <label className={styles.opt} key={opt}>
              <input type="radio" name="projectType" value={opt} required />
              <span>{opt}</span>
            </label>
          ))}
        </div>
        <span className={styles.fError} id="err-type">{errors.projectType || ""}</span>
      </div>

      <div className={styles.fGroup}>
        <label className={styles.fLabel} htmlFor="f-project">Tell me about your project <span className={styles.req}>*</span></label>
        <textarea
          className={`${styles.field} ${styles.textarea}`}
          id="f-project"
          name="project"
          rows={6}
          placeholder="What are you working on, where is it at, and what would you like help with? Links to demos are welcome."
          required
          aria-required="true"
          aria-describedby="err-project"
        />
        <span className={styles.fError} id="err-project">{errors.project || ""}</span>
      </div>

      <div className={styles.fGroup}>
        <button type="submit" className={`${styles.pillBtn} ${styles.pillBtnStatic} ${styles.pillBtnFullMobile}`} disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : <>Send Inquiry &rarr;</>}
        </button>
        <span className={`${styles.formStatus} ${status === "error" ? styles.formStatusError : ""}`} role="status" aria-live="polite">{statusMsg}</span>
      </div>
    </form>
  );
}
