import { lazy, useRef, useState } from "react";
import { useMediaQuery } from "react-responsive";
import emailjs from "@emailjs/browser";

import TitleHeader from "../components/TitleHeader";
import ContactCard from "../components/ContactCard";
import SceneBoundary from "../components/SceneBoundary";
import useInView from "../hooks/useInView";
import { profile } from "../constants";

const ContactExperience = lazy(() =>
  import("../components/Models/Contact/ContactExperience")
);

const emailConfig = {
  serviceId: import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
};
const isEmailConfigured = Object.values(emailConfig).every(Boolean);

const Contact = () => {
  const formRef = useRef(null);
  // small screens and reduced motion get a plain contact card instead of 3D
  const showCard = useMediaQuery({
    query: "(max-width: 767px), (prefers-reduced-motion: reduce)",
  });
  // the 3D scene is only downloaded once the visitor gets close to it
  const [sceneRef, isNear] = useInView({ rootMargin: "600px", once: true });
  // idle | loading | success | error | unconfigured
  const [status, setStatus] = useState("idle");
  const loading = status === "loading";
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (!loading) setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!isEmailConfigured) {
      console.error("EmailJS is not configured: set the VITE_APP_EMAILJS_* variables.");
      setStatus("unconfigured");
      return;
    }

    setStatus("loading");

    try {
      await emailjs.sendForm(
        emailConfig.serviceId,
        emailConfig.templateId,
        formRef.current,
        emailConfig.publicKey
      );

      setForm({ name: "", email: "", message: "" });
      setStatus("success");
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Get in Touch – Let’s Connect"
          sub="💬 Have questions or ideas? Let’s talk! 🚀"
        />
        <div className="grid-12-cols mt-16">
          <div className="xl:col-span-5">
            <div className="flex-center card-border rounded-xl p-10">
              <form
                ref={formRef}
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

                <button type="submit" disabled={loading} className="disabled:opacity-60 disabled:pointer-events-none">
                  <div className="cta-button group">
                    <div className="bg-circle" />
                    <p className="text">
                      {loading ? "Sending..." : "Send Message"}
                    </p>
                    <div className="arrow-wrapper">
                      <img src="/images/arrow-down.svg" alt="arrow" />
                    </div>
                  </div>
                </button>

                <div aria-live="polite">
                  {loading && (
                    <p className="form-status border-blue-50 text-white-50">
                      Sending your message...
                    </p>
                  )}
                  {status === "success" && (
                    <p className="form-status border-emerald-500 text-emerald-300">
                      Thanks! Your message was sent. I’ll get back to you soon.
                    </p>
                  )}
                  {(status === "error" || status === "unconfigured") && (
                    <p className="form-status border-red-500 text-red-300">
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
            {showCard ? (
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