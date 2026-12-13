import { useState, type FormEvent } from "react";
import { PROFILE } from "../data/portfolio";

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
        <div>
          <div className="section-kicker">05 // HUBUNGI SAYA</div>
          <h2 className="contact-display">
            MARI
            <br />
            BEKERJA
            <br />
            SAMA.
          </h2>
          <p className="section-desc" style={{ marginBottom: "1.5rem" }}>
            Terbuka untuk peluang kerja penuh waktu atau magang teknis sebagai PLC Programmer, Automation Technician, dan Maintenance Technician di area Karawang atau sekitarnya.
          </p>

          <a
            className="btn btn-primary"
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat Langsung via WhatsApp
          </a>
        </div>

        <div>
          <div className="channel-stack">
            <div className="channel-card">
              <div>
                <div className="channel-num">01 // EMAIL</div>
                <a className="channel-value" href={`mailto:${PROFILE.email}`}>
                  {PROFILE.email}
                </a>
              </div>
              <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                {copiedEmail ? "Email Disalin" : "Salin Email"}
              </button>
            </div>

            <div className="channel-card">
              <div>
                <div className="channel-num">02 // WHATSAPP &amp; TELEPON</div>
                <div className="channel-value">{PROFILE.phoneDisplay}</div>
              </div>
              <a
                className="btn btn-secondary"
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka WhatsApp
              </a>
            </div>

            <div className="channel-card">
              <div>
                <div className="channel-num">03 // LINKEDIN</div>
                <div className="channel-value">{PROFILE.linkedinDisplay}</div>
              </div>
              <a
                className="btn btn-secondary"
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka LinkedIn
              </a>
            </div>

            <div className="channel-card">
              <div>
                <div className="channel-num">04 // GITHUB PORTOFOLIO</div>
                <div className="channel-value">{PROFILE.githubDisplay}</div>
              </div>
              <a
                className="btn btn-secondary"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Lihat Kode Sumber
              </a>
            </div>
          </div>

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
              <button type="submit" className="btn btn-primary">
                Kirim via WhatsApp
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleOpenEmail}>
                Buka Draft Email
              </button>
            </div>

            {submittedChannel && (
              <div className="form-feedback" role="status">
                Pesan berhasil disiapkan untuk{" "}
                <strong>{submittedChannel === "whatsapp" ? "WhatsApp" : "aplikasi Email"}</strong>.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
