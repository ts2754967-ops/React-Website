import { useState } from "react";

const ACCESS_KEY = "05fd1cbc-0934-4d8c-80ce-c5045f866a2b";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const cleanKey = (ACCESS_KEY || "").trim();
    if (!cleanKey || cleanKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setError("Pehle ACCESS_KEY mein apni asli Web3Forms UUID key daalein.");
      return;
    }

    if (!name.trim() || !email.trim()) {
      setError("Please enter both your name and email address.");
      return;
    }

    setSending(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: cleanKey,
          subject: `📩 New Contact Form Submission – ${name.trim()}`,
          from_name: "My React App – Contact Form",
          replyto: email.trim(),
          "👤 Naam": name.trim(),
          "📧 Email": email.trim(),
          "📅 Date & Time": new Date().toLocaleString("en-IN", {
            dateStyle: "full",
            timeStyle: "short",
          }),
          "🌐 Page": window.location.href,
          "📝 Request": "This user has submitted the form for updates",
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to send email");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Network error. Please try again");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="contact-section sec-p">
      <div className="container">    
          <h2>Get Updates</h2>

        {submitted ? (
          <div className="success-box">
            <p>Success</p>
            <button
              type="button"
              className="cta-btn btn"
              onClick={() => {
                setSubmitted(false);
                setName("");
                setEmail("");
                setError("");
              }}
            >
              Fill a new form
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="cta-btn btn" disabled={sending}>
              {sending ? "Sending..." : "Submit"}
            </button>
          </form>
        )}
      </div>

    </section>
  );
}