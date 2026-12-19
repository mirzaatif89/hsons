import React, { useRef, useState } from "react";

const labelTypes = [
  "Woven Labels",
  "Woven Tapes/Laces",
  "Satin Label",
  "Toffin Care Label",
  "Tyvek Label",
  "Canvas Label",
  "Twill Label",
  "Hang Tags",
];
const formatQuantity = (value) => Number(value).toLocaleString("en-US");

function ContactIcon({ name, ...props }) {
  const paths = {
    Mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    Pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    Chat: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.1-4.7a8.5 8.5 0 1 1 16.4-3.8Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></>,
    Upload: <><path d="M12 16V4m-5 5 5-5 5 5"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></>,
    Check: <><path d="m5 12 4 4L19 6"/></>,
    Arrow: <><path d="M5 12h14m-7-7 7 7-7 7"/></>,
  };
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

export default function ContactPage() {
  const formRef = useRef(null);
  const inputRefs = useRef({});
  const fileInputRef = useRef(null);
  const [quantity, setQuantity] = useState(5000);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formValues, setFormValues] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    labelType: labelTypes[0],
    message: "",
  });
  const setField = (event) => {
    const { name, value } = event.currentTarget;
    setFormValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    if (status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const chooseFile = (selected) => {
    const nextFile = selected?.[0];
    if (!nextFile) return false;
    const extension = nextFile.name.split(".").pop()?.toLowerCase();
    const validType = (["jpg", "jpeg"].includes(extension) && nextFile.type === "image/jpeg")
      || (extension === "png" && nextFile.type === "image/png")
      || (extension === "pdf" && nextFile.type === "application/pdf");
    if (!validType) {
      setErrors((current) => ({ ...current, artwork: "Choose a JPG, PNG or PDF file." }));
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return false;
    }
    if (nextFile.size > 10 * 1024 * 1024) {
      setErrors((current) => ({ ...current, artwork: "The artwork file must be 10 MB or smaller." }));
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return false;
    }
    setErrors((current) => ({ ...current, artwork: "" }));
    setFile(nextFile);
    if (status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
    return true;
  };

  const validate = () => {
    const nextErrors = {};
    if (errors.artwork) nextErrors.artwork = errors.artwork;
    if (!formValues.name.trim()) nextErrors.name = "Enter your name.";
    if (!formValues.email.trim()) nextErrors.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (formValues.phone.trim() && (!/^[+\d\s()-]+$/.test(formValues.phone.trim()) || formValues.phone.replace(/\D/g, "").length < 7)) nextErrors.phone = "Enter a valid phone number with at least 7 digits.";
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) inputRefs.current[firstInvalid]?.focus();
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    setStatusMessage("");
    const payload = new FormData(formRef.current);
    payload.set("name", formValues.name.trim());
    payload.set("company", formValues.company.trim());
    payload.set("email", formValues.email.trim());
    payload.set("phone", formValues.phone.trim());
    payload.set("labelType", formValues.labelType);
    payload.set("quantity", String(quantity));
    payload.set("message", formValues.message.trim());
    payload.set("website", honeypot);
    if (file) payload.set("artwork", file, file.name);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload,
      });
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error("Email delivery is temporarily unavailable. Please call us to send your enquiry.");
      }
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "We could not send your enquiry right now. Please try again.");
      setFormValues({ name: "", company: "", email: "", phone: "", labelType: labelTypes[0], message: "" });
      setQuantity(500);
      setFile(null);
      setHoneypot("");
      setErrors({});
      formRef.current?.reset();
      if (fileInputRef.current) fileInputRef.current.value = "";
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setStatusMessage(error instanceof Error ? error.message : "We could not send your enquiry right now. Please try again.");
    }
  };

  const retry = () => formRef.current?.requestSubmit();
  const progress = ((quantity - 500) / (100000 - 500)) * 100;

  return (
    <main className="contact-page">
      <section className="contact-panel" id="enquiry" aria-labelledby="contact-title">
        <aside className="contact-info">
          <div className="contact-info-copy">
            <p className="contact-eyebrow">ENQUIRY &amp; ORDER</p>
            <h1 id="contact-title"><span>Send us</span><em>your design.</em></h1>
            <span className="contact-rule" />
            <p className="contact-intro">Tell us what you need, how many, and attach your artwork. We will get back to you with a sample plan.</p>

            <div className="contact-callout">
              <strong>PREFER TO TALK?</strong>
              <span>Call <b>Usman Hameed</b> on</span>
              <a href="tel:+923007226681">+92-300-7226681</a>
            </div>
          </div>

          <address className="contact-details">
            <a href="mailto:info@hsonslabel.com"><span><ContactIcon name="Mail"/></span>info@hsonslabel.com</a>
            <a href="https://maps.google.com/?q=Ashrafabad%2C+Sheikhupura+Road%2C+Faisalabad" target="_blank" rel="noreferrer"><span><ContactIcon name="Pin"/></span>Ashrafabad, Sheikhupura Road, Faisalabad</a>
            <a href="https://wa.me/923007226681" target="_blank" rel="noreferrer"><span><ContactIcon name="Chat"/></span>Chat on WhatsApp</a>
          </address>
        </aside>

        <div className="contact-form-area">
          {status === "success" ? (
            <div className="contact-success" role="status">
              <span className="contact-success-icon"><ContactIcon name="Check"/></span>
              <div><h2>Thank you, your enquiry is sent.</h2><p>We will contact you soon. For anything urgent, call Usman Hameed on <a href="tel:+923007226681">+92-300-7226681</a>.</p></div>
            </div>
          ) : (
            <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-field-grid">
                <div className="contact-field">
                  <label htmlFor="contact-name">YOUR NAME <span>*</span></label>
                  <input id="contact-name" ref={(node) => { inputRefs.current.name = node; }} name="name" autoComplete="name" placeholder="e.g. Ayesha Khan" value={formValues.name} onChange={setField} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined}/>
                  {errors.name && <p className="contact-field-error" id="contact-name-error" role="alert">{errors.name}</p>}
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-company">COMPANY / BRAND</label>
                  <input id="contact-company" name="company" autoComplete="organization" placeholder="Your brand name" value={formValues.company} onChange={setField}/>
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">EMAIL <span>*</span></label>
                  <input id="contact-email" ref={(node) => { inputRefs.current.email = node; }} name="email" type="email" autoComplete="email" placeholder="you@company.com" value={formValues.email} onChange={setField} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined}/>
                  {errors.email && <p className="contact-field-error" id="contact-email-error" role="alert">{errors.email}</p>}
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-phone">PHONE</label>
                  <input id="contact-phone" ref={(node) => { inputRefs.current.phone = node; }} name="phone" type="tel" autoComplete="tel" placeholder="+92 300 0000000" value={formValues.phone} onChange={setField} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "contact-phone-error" : undefined}/>
                  {errors.phone && <p className="contact-field-error" id="contact-phone-error" role="alert">{errors.phone}</p>}
                </div>
              </div>

              <div className="contact-field contact-field--select">
                <label htmlFor="contact-label-type">LABEL TYPE</label>
                <select id="contact-label-type" name="labelType" value={formValues.labelType} onChange={setField}>{labelTypes.map((type) => <option key={type}>{type}</option>)}</select>
              </div>

              <section className="contact-quantity" aria-labelledby="contact-quantity-label">
                <div className="contact-quantity-heading"><label id="contact-quantity-label" htmlFor="contact-quantity-range">QUANTITY</label><output htmlFor="contact-quantity-range"><strong>{formatQuantity(quantity)}</strong> <span>pieces</span></output></div>
                <input
                  id="contact-quantity-range"
                  className="contact-range"
                  type="range"
                  name="quantity"
                  min="500"
                  max="100000"
                  step="100"
                  value={quantity}
                  style={{ "--contact-range-progress": `${progress}%` }}
                  onChange={(event) => setQuantity(Number(event.currentTarget.value))}
                  aria-valuetext={`${formatQuantity(quantity)} pieces`}
                />
                <div className="contact-range-labels"><span>500</span><span>100,000</span></div>
              </section>

              <div className="contact-field contact-field--message">
                <label htmlFor="contact-message">MESSAGE / ORDER DETAILS</label>
                <textarea id="contact-message" name="message" placeholder="Sizes, colours, fold style, delivery date..." value={formValues.message} onChange={setField}/>
              </div>

              <div className="contact-field contact-field--artwork">
                <label htmlFor="contact-artwork">ARTWORK <span>(optional, JPG, PNG or PDF)</span></label>
                <input ref={fileInputRef} id="contact-artwork" className="contact-file-input" type="file" accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf" aria-invalid={Boolean(errors.artwork)} aria-describedby={errors.artwork ? "contact-artwork-error" : undefined} onChange={(event) => { if (!chooseFile(event.currentTarget.files)) event.currentTarget.value = ""; }}/>
                <div
                  className={`contact-dropzone${file ? " has-file" : ""}`}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => { event.preventDefault(); chooseFile(event.dataTransfer.files); }}
                >
                  <span className="contact-upload-icon"><ContactIcon name="Upload"/></span>
                  {file ? <span className="contact-file-copy"><strong>{file.name}</strong><small>{(file.size / (1024 * 1024)).toFixed(2)} MB</small></span> : <span className="contact-file-copy"><strong>Drop your artwork here, or <button className="contact-browse" type="button" onClick={() => fileInputRef.current?.click()}>browse</button></strong><small>JPG, PNG or PDF - Max 10 MB</small></span>}
                  {file && <button className="contact-remove-file" type="button" aria-label="Remove artwork" onClick={() => { setFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}>Remove</button>}
                </div>
                {errors.artwork && <p className="contact-field-error" id="contact-artwork-error" role="alert">{errors.artwork}</p>}
              </div>

              <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Website</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.currentTarget.value)}/></div>

              {status === "error" && <div className="contact-error-banner" role="alert"><p>{statusMessage || "We could not send your enquiry. Please try again, or call Usman Hameed on +92-300-7226681."}</p><button type="button" onClick={retry}>Retry</button></div>}

              <div className="contact-form-footer">
                <p>We use your details only to reply to your enquiry.</p>
                <button className="contact-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : <>Send enquiry <ContactIcon name="Arrow"/></>}</button>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
