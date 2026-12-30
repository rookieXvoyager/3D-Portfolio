import { lazy, useState } from "react";

import TitleHeader from "../components/TitleHeader";
import CopyEmailButton from "../components/CopyEmailButton";
import ContactCard from "../components/ContactCard";
import SceneBoundary from "../components/SceneBoundary";
import useInView from "../hooks/useInView";
import { usePlainVisuals } from "../hooks/useVisualPreferences";
import { profile } from "../constants";

const ContactExperience = lazy(() =>
  import("../components/Models/Contact/ContactExperience")
);

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
const emptyForm = { name: "", email: "", message: "", botcheck: false };

const sendMessage = async ({ name, email, message, botcheck }) => {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: `Portfolio message from ${name}`,
      from_name: `${profile.name} Portfolio`,
      name,
      email,
      message,
      botcheck,
    }),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(result.message || response.statusText);
};

const Contact = () => {
  const plainVisuals = usePlainVisuals();
  // the 3D scene is only downloaded once the visitor gets close to it
  const [sceneRef, isNear] = useInView({ rootMargin: "600px", once: true });
  // idle | loading | success | error | unconfigured
  const [status, setStatus] = useState("idle");
  const loading = status === "loading";
  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    if (!loading) setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!ACCESS_KEY) {
      console.error("The contact form is not configured: set VITE_WEB3FORMS_ACCESS_KEY.");
      setStatus("unconfigured");
      return;
    }

    setStatus("loading");
    try {
      await sendMessage(form);
      setForm(emptyForm);
      setStatus("success");
    } catch (error) {
      console.error("Web3Forms error:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="flex-center section-padding">
      <div className="w-full h-full md:px-10">
        <TitleHeader
          title="Get in Touch – Let’s Connect"
          sub="Have questions or ideas?"
        />
        <div className="grid-12-cols mt-16">
          <div className="xl:col-span-5">
            <div className="card-border rounded-xl p-5 md:p-10">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-6">
                <a href={`mailto:${profile.email}`} className="flex min-h-11 items-center text-soft hover:text-ink">
                  {profile.email}
                </a>
                <CopyEmailButton />
              </div>
              <form
                onSubmit={handleSubmit}
                className="w-full flex flex-col gap-7"
              >
                <div>
                  <label htmlFor="name">Your name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="What’s your good name?"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="What’s your email address?"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can I help you?"
                    rows="5"
                    required
                  />
                </div>

                {/* honeypot: people never see it, so only bots tick it */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  checked={form.botcheck}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <button type="submit" disabled={loading} className="btn btn-primary min-h-12 disabled:opacity-60">
                  {loading ? "Sending..." : "Send Message"}
                </button>

                <div aria-live="polite">
                  {loading && (
                    <p className="form-status border-muted text-soft">
                      Sending your message...
                    </p>
                  )}
                  {status === "success" && (
                    <p className="form-status border-success text-success">
                      Thanks! Your message was sent. I’ll get back to you soon.
                    </p>
                  )}
                  {(status === "error" || status === "unconfigured") && (
                    <p className="form-status border-danger text-danger">
                      {status === "error"
                        ? "Your message couldn’t be sent. Please try again, or email me at "
                        : "The contact form isn’t available right now. Please email me at "}
                      <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
          <div ref={sceneRef} className="xl:col-span-7 md:min-h-96">
            {plainVisuals ? (
              <ContactCard />
            ) : (
              <div className="relative w-full h-full min-h-96 rounded-3xl overflow-hidden">
                {isNear && (
                  <SceneBoundary fallback={<ContactCard />}>
                    <div className="absolute inset-0 bg-[#cd7c2e] hover:cursor-grab">
                      <ContactExperience />
                    </div>
                  </SceneBoundary>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;