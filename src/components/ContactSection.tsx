import { useState, type FormEvent } from "react";
import { PROFILE } from "../data/portfolio";
import {
  CheckIcon,
  CopyIcon,
  EmailIcon,
  GitHubIcon,
  LinkedInIcon,
  SendIcon,
  WhatsAppIcon,
} from "./Icons";
import { KineticName, MagneticWrap, ScrambleHoverText } from "./KineticHoverText";
import { SpotlightCard } from "./SpotlightCard";
import { ScrollReveal, StaggerGroup, StaggerItem } from "./ScrollReveal";

export function ContactSection() {
  const [senderName, setSenderName] = useState("");
  const [senderOrg, setSenderOrg] = useState("");
  const [messageText, setMessageText] = useState("");
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedChannel, setSubmittedChannel] = useState<"whatsapp" | "email" | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (): boolean => {
    const nextErrors: { name?: string; message?: string } = {};
    if (!senderName.trim()) {
      nextErrors.name = "Nama pengirim wajib diisi sebelum mengirim pesan.";
    }
    if (messageText.trim().length < 10) {
      nextErrors.message = "Tuliskan pesan minimal 10 karakter agar maksud kebutuhan jelas.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildComposedText = () => {
    const orgPart = senderOrg.trim() ? ` (${senderOrg.trim()})` : "";
    return `Halo Andrea Tsaqif Risch, saya ${senderName.trim()}${orgPart}.\n\n${messageText.trim()}`;
  };

  const handleSubmitWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const text = encodeURIComponent(buildComposedText());
    window.open(`${PROFILE.whatsappUrl}?text=${text}`, "_blank", "noopener,noreferrer");
    setSubmittedChannel("whatsapp");
  };

  const handleOpenEmail = () => {
    if (!validate()) return;
    const subject = encodeURIComponent(`Kontak Portofolio dari ${senderName.trim()}`);
    const body = encodeURIComponent(buildComposedText());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmittedChannel("email");
  };

  return (
    <section id="kontak" className="section-block is-surface">
      <div className="container contact-editorial-grid">
        <ScrollReveal variant="left">
          <div className="section-kicker">
            <ScrambleHoverText text="05 // HUBUNGI SAYA" />
          </div>
          <ScrollReveal variant="mask" delay={0.05}>
            <h2 className="contact-display">
              <KineticName text="MARI" />
              <br />
              <KineticName text="BEKERJA" />
              <br />
              <KineticName text="SAMA." />
            </h2>
          </ScrollReveal>
          <p className="section-desc" style={{ marginBottom: "1.5rem" }}>
            Terbuka untuk peluang kerja penuh waktu atau magang teknis sebagai PLC Programmer, Automation Technician, dan Maintenance Technician di area Karawang atau sekitarnya.
          </p>

          <MagneticWrap>
            <a
              className="btn btn-primary"
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>Chat Langsung via WhatsApp</span>
            </a>
          </MagneticWrap>
        </ScrollReveal>

        <div>
          <StaggerGroup className="channel-stack" delay={0.05}>
            <StaggerItem>
              <SpotlightCard className="channel-card">
                <div className="channel-left">
                  <span className="channel-icon-box">
                    <EmailIcon />
                  </span>
                  <div>
                    <div className="channel-num">01 // EMAIL</div>
                    <a className="channel-value" href={`mailto:${PROFILE.email}`}>
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                  {copiedEmail ? <CheckIcon /> : <CopyIcon />}
                  <span>{copiedEmail ? "Email Disalin" : "Salin Email"}</span>
                </button>
              </SpotlightCard>
            </StaggerItem>

            <StaggerItem>
              <SpotlightCard className="channel-card">
                <div className="channel-left">
                  <span className="channel-icon-box">
                    <WhatsAppIcon />
                  </span>
                  <div>
                    <div className="channel-num">02 // WHATSAPP &amp; TELEPON</div>
                    <div className="channel-value">{PROFILE.phoneDisplay}</div>
                  </div>
                </div>
                <a
                  className="btn btn-secondary"
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  <span>Buka WhatsApp</span>
                </a>
              </SpotlightCard>
            </StaggerItem>

            <StaggerItem>
              <SpotlightCard className="channel-card">
                <div className="channel-left">
                  <span className="channel-icon-box">
                    <LinkedInIcon />
                  </span>
                  <div>
                    <div className="channel-num">03 // LINKEDIN</div>
                    <div className="channel-value">{PROFILE.linkedinDisplay}</div>
                  </div>
                </div>
                <a
                  className="btn btn-secondary"
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon />
                  <span>Buka LinkedIn</span>
                </a>
              </SpotlightCard>
            </StaggerItem>

            <StaggerItem>
              <SpotlightCard className="channel-card">
                <div className="channel-left">
                  <span className="channel-icon-box">
                    <GitHubIcon />
                  </span>
                  <div>
                    <div className="channel-num">04 // GITHUB PORTOFOLIO</div>
                    <div className="channel-value">{PROFILE.githubDisplay}</div>
                  </div>
                </div>
                <a
                  className="btn btn-secondary"
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon />
                  <span>Lihat Kode Sumber</span>
                </a>
              </SpotlightCard>
            </StaggerItem>
          </StaggerGroup>

          <ScrollReveal variant="up" delay={0.12}>
            <form className="contact-form" onSubmit={handleSubmitWhatsApp} noValidate>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Kirim Pesan Cepat</h3>

            <div className="field-group">
              <label className="field-label" htmlFor="sender-name">
                Nama Lengkap *
              </label>
              <input
                id="sender-name"
                type="text"
                className="field-input"
                placeholder="Nama Anda"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "err-sender-name" : undefined}
              />
              {errors.name && (
                <span id="err-sender-name" className="field-error" role="alert">
                  Perhatian: {errors.name}
                </span>
              )}
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="sender-org">
                Perusahaan / Email Pengirim
              </label>
              <input
                id="sender-org"
                type="text"
                className="field-input"
                placeholder="email@perusahaan.com"
                value={senderOrg}
                onChange={(e) => setSenderOrg(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="sender-message">
                Pesan atau Kebutuhan Posisi *
              </label>
              <textarea
                id="sender-message"
                rows={4}
                className="field-textarea"
                placeholder="Tuliskan kebutuhan posisi, jadwal wawancara, atau detail proyek..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "err-sender-message" : undefined}
              />
              {errors.message && (
                <span id="err-sender-message" className="field-error" role="alert">
                  Perhatian: {errors.message}
                </span>
              )}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <MagneticWrap>
                <button type="submit" className="btn btn-primary">
                  <SendIcon />
                  <span>Kirim via WhatsApp</span>
                </button>
              </MagneticWrap>
              <MagneticWrap>
                <button type="button" className="btn btn-secondary" onClick={handleOpenEmail}>
                  <EmailIcon />
                  <span>Buka Draft Email</span>
                </button>
              </MagneticWrap>
            </div>

            {submittedChannel && (
              <div className="form-feedback" role="status">
                Pesan berhasil disiapkan untuk{" "}
                <strong>{submittedChannel === "whatsapp" ? "WhatsApp" : "aplikasi Email"}</strong>.
              </div>
            )}
          </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
