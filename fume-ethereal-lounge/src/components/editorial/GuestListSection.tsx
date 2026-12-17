import { useRef, useState } from "react";

const OCCASIONS = [
  "Birthday",
  "Anniversary",
  "Corporate Event",
  "Date Night",
  "Just a Night Out",
  "Other",
];

function stripControlChars(v: string, allowNewlines = false): string {
  let out = "";
  for (let i = 0; i < v.length; i++) {
    const code = v.charCodeAt(i);
    if (code === 127) {
      out += allowNewlines ? "" : " ";
      continue;
    }
    if (code < 32) {
      if (allowNewlines && (code === 9 || code === 10 || code === 13)) {
        out += v[i];
      } else if (!allowNewlines) {
        out += " ";
      }
      continue;
    }
    out += v[i];
  }
  return out;
}

function singleLine(v: string, max: number) {
  return stripControlChars(String(v), false).replace(/\s+/g, " ").trim().slice(0, max);
}

export const GuestListSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [size, setSize] = useState("");
  const [occasion, setOccasion] = useState("");
  const [requests, setRequests] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const [summaryText, setSummaryText] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitOk, setSubmitOk] = useState(false);

  const summaryRef = useRef<HTMLDivElement>(null);

  const minDate = new Date().toLocaleDateString("en-CA");
  const maxDate = new Date(Date.now() + 365 * 86400000).toLocaleDateString("en-CA");

  const clearInvalid = (field: string) => {
    setInvalid((prev) => (prev[field] ? { ...prev, [field]: false } : prev));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    const cleanName = singleLine(name, 80);
    const cleanPhone = singleLine(phone, 25);
    const cleanEmail = singleLine(email, 254);
    const sizeTrim = size.trim();

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const maxD = new Date(today.getTime() + 365 * 86400000);
    maxD.setHours(23, 59, 59, 999);
    const picked = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T12:00:00`) : null;

    const phoneDigits = cleanPhone.replace(/\D/g, "");
    const nextInvalid: Record<string, boolean> = {
      name: cleanName.length < 2,
      phone:
        !/^[+()\-.\s\d]+$/.test(cleanPhone) ||
        phoneDigits.length < 10 ||
        phoneDigits.length > 15,
      email:
        cleanEmail.length > 254 ||
        !/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(cleanEmail),
      date: !picked || isNaN(picked.getTime()) || picked < today || picked > maxD,
      size: !/^\d+$/.test(sizeTrim) || +sizeTrim < 3 || +sizeTrim > 50,
      occasion: !OCCASIONS.includes(occasion),
    };

    setInvalid(nextInvalid);
    const hasError = Object.values(nextInvalid).some(Boolean);
    if (hasError) {
      const firstId = (
        [
          ["name", "#fName"],
          ["phone", "#fPhone"],
          ["email", "#fEmail"],
          ["date", "#fDate"],
          ["size", "#fSize"],
          ["occasion", "#fOccasion"],
        ] as const
      ).find(([k]) => nextInvalid[k])?.[1];
      if (firstId) {
        (document.querySelector(firstId) as HTMLElement | null)?.focus();
      }
      return;
    }

    const dateStr = picked!.toLocaleDateString("en-CA", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const lines = [
      "Fume Bar & Lounge — Guest List Request",
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Email: ${cleanEmail}`,
      `Date: ${dateStr}`,
      `Group size: ${parseInt(sizeTrim, 10)}`,
      `Occasion: ${occasion}`,
    ];

    const cleanReq = stripControlChars(requests, true).trim().slice(0, 500);
    if (cleanReq) lines.push(`Special requests: ${cleanReq}`);

    const text = lines.join("\n");
    setSummaryText(text);
    setSubmitError("");
    setSubmitOk(false);

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey || accessKey === "your_web3forms_access_key_here") {
      setSubmitError("Form is not configured. Please call or WhatsApp us instead.");
      return;
    }

    setSubmitting(true);
    try {
      const submission = new FormData();
      submission.set("access_key", accessKey);
      submission.set("name", cleanName);
      submission.set("email", cleanEmail);
      submission.set("message", text);
      submission.set(
        "subject",
        `VIP Reservation Request: ${cleanName} (${parseInt(sizeTrim, 10)} Guests)`
      );
      submission.set("phone", cleanPhone);
      submission.set("date", dateStr);
      submission.set("groupSize", sizeTrim);
      submission.set("occasion", occasion);
      if (cleanReq) submission.set("specialRequests", cleanReq);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: submission,
      });
      const data = (await res.json()) as { success?: boolean };
      if (!data.success) throw new Error("submit failed");

      setSubmitOk(true);
      setName("");
      setPhone("");
      setEmail("");
      setDate("");
      setSize("");
      setOccasion("");
      setRequests("");
    } catch {
      setSubmitError("Could not send request. Call or WhatsApp us with the summary below.");
    } finally {
      setSubmitting(false);
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      summaryRef.current?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "nearest",
      });
    }, 30);
  };

  const handleCopy = async () => {
    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summaryText).then(done, done);
    } else {
      const ta = document.createElement("textarea");
      ta.value = summaryText;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        // ignore
      }
      ta.remove();
      done();
    }
  };

  return (
    <section className="block" id="guest-list">
      <div className="wrap guest-grid">
        <div>
          <p className="eyebrow">Guest List &amp; VIP</p>
          <h2 style={{ marginTop: 18 }}>
            Request your <em>spot</em>
          </h2>
          <p className="lede" style={{ marginTop: 18 }}>
            Groups of 3 to 50, birthdays to bottle service. Send the request and our team confirms
            shortly — or reach the concierge directly.
          </p>
          <div className="contact-lines">
            <a href="tel:+14372653863">
              <span>Call</span>
              <b>(437) 265-3863</b>
            </a>
            <a href="mailto:fumebarr@gmail.com">
              <span>Email</span>
              <b>fumebarr@gmail.com</b>
            </a>
            <a href="https://wa.me/14372653863" target="_blank" rel="noopener noreferrer">
              <span>WhatsApp</span>
              <b>Message us</b>
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Fume+Lounge+Mississauga"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Directions</span>
              <b>Mississauga ↗</b>
            </a>
            <div>
              <span>Bar Hours</span>
              <b>6PM – 10PM</b>
            </div>
            <div>
              <span>After Hours</span>
              <b>10PM – Late · Friday to Sunday</b>
            </div>
          </div>
        </div>

        <div>
          <form className="guest" id="guestForm" method="post" noValidate onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className={`field${invalid.name ? " invalid" : ""}`}>
                <label htmlFor="fName">Full Name *</label>
                <input
                  id="fName"
                  name="name"
                  autoComplete="name"
                  maxLength={80}
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearInvalid("name");
                  }}
                />
                <p className="err">Please enter your full name.</p>
              </div>
              <div className={`field${invalid.phone ? " invalid" : ""}`}>
                <label htmlFor="fPhone">Phone Number *</label>
                <input
                  id="fPhone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={25}
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearInvalid("phone");
                  }}
                />
                <p className="err">Please enter a valid phone number.</p>
              </div>
              <div className={`field full${invalid.email ? " invalid" : ""}`}>
                <label htmlFor="fEmail">Email Address *</label>
                <input
                  id="fEmail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearInvalid("email");
                  }}
                />
                <p className="err">Please enter a valid email address.</p>
              </div>
              <div className={`field${invalid.date ? " invalid" : ""}`}>
                <label htmlFor="fDate">Date *</label>
                <input
                  id="fDate"
                  name="date"
                  type="date"
                  min={minDate}
                  max={maxDate}
                  required
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    clearInvalid("date");
                  }}
                />
                <p className="err">Please pick a date.</p>
              </div>
              <div className={`field${invalid.size ? " invalid" : ""}`}>
                <label htmlFor="fSize">Group Size *</label>
                <input
                  id="fSize"
                  name="size"
                  type="number"
                  min={3}
                  max={50}
                  step={1}
                  inputMode="numeric"
                  required
                  value={size}
                  onChange={(e) => {
                    setSize(e.target.value);
                    clearInvalid("size");
                  }}
                />
                <p className="hint">Guest-list groups of 3–50 guests.</p>
                <p className="err">Group size must be between 3 and 50.</p>
              </div>
              <div className={`field full${invalid.occasion ? " invalid" : ""}`}>
                <label htmlFor="fOccasion">Occasion *</label>
                <select
                  id="fOccasion"
                  name="occasion"
                  required
                  value={occasion}
                  onChange={(e) => {
                    setOccasion(e.target.value);
                    clearInvalid("occasion");
                  }}
                >
                  <option value="">Select an occasion</option>
                  {OCCASIONS.map((occ) => (
                    <option key={occ} value={occ}>
                      {occ}
                    </option>
                  ))}
                </select>
                <p className="err">Please choose an occasion.</p>
              </div>
              <div className="field full">
                <label htmlFor="fRequests">Special Requests</label>
                <textarea
                  id="fRequests"
                  name="requests"
                  maxLength={500}
                  placeholder="Booth preference, bottle service, anything we should know…"
                  value={requests}
                  onChange={(e) => setRequests(e.target.value)}
                />
              </div>
            </div>
            <div className="hp" aria-hidden="true">
              <label>
                Leave this empty
                <input
                  id="fHoney"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </label>
            </div>
            <button className="btn btn-gold" type="submit" disabled={submitting}>
              {submitting ? "Sending…" : "Request Guest List"}
            </button>
            {submitOk ? (
              <p className="form-note" style={{ color: "var(--gold, #c9a227)" }}>
                Reservation requested. You&apos;ll receive a call from the restaurant for confirmation.
              </p>
            ) : null}
            {submitError ? (
              <p className="form-note" style={{ color: "#c44" }}>
                {submitError}
              </p>
            ) : null}
            <p className="form-note">
              Our team confirms shortly. The guest list does not guarantee entry — capacity and
              door policy apply. All guests must present a physical government-issued ID at entry.
            </p>
            <div
              className={`summary${summaryText ? " show" : ""}`}
              id="summary"
              ref={summaryRef}
              aria-live="polite"
            >
              <p className="eyebrow">Almost there</p>
              <h3>Send your request</h3>
              <p style={{ color: "var(--muted)", fontSize: 14.5 }}>
                One tap sends this to the Fume concierge on WhatsApp — or call us and read it out.
              </p>
              <pre id="summaryText">{summaryText}</pre>
              <div className="btn-row">
                <a
                  className="btn btn-gold"
                  id="waSend"
                  href={`https://wa.me/14372653863?text=${encodeURIComponent(summaryText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Send via WhatsApp
                </a>
                <a className="btn btn-ghost" href="tel:+14372653863">
                  Call (437) 265-3863
                </a>
                <button
                  className="btn btn-ghost"
                  id="copySummary"
                  type="button"
                  onClick={handleCopy}
                >
                  {copied ? "Copied ✓" : "Copy summary"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
