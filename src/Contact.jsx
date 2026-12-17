import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef(null);
  const [status, setStatus] = useState("idle");

  const sendEmail = async (event) => {
    event.preventDefault();
    setStatus("sending");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey || !form.current) {
      console.error("EmailJS configuration is incomplete.");
      setStatus("error");
      return;
    }

    try {
      await emailjs.sendForm(serviceId, templateId, form.current, {
        publicKey,
      });

      form.current.reset();
      setStatus("success");
    } catch (error) {
      console.error("EmailJS submission failed:", error);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-slate-800">Contact Us</h1>
          <p className="mt-2 text-slate-600">Get In Touch</p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-2 text-lg font-bold">Head Office</h2>
              <p className="text-slate-600">
                Plot 27, Emmanuel Iwu Anyanwu Street, Wuye District, Abuja.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-2 text-lg font-bold">Branch Office</h2>
              <p className="text-slate-600">
                No. 21 Bitam Road close to Maiduguri International School.
                Damboa Road, Maiduguri
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-2 text-lg font-bold">Email Address</h2>
              <p className="text-slate-600">glaringviewconcepts@gmail.com</p>
              <p className="text-slate-600">glaringviewconceptsltd@gmail.com</p>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-bold">Send Us A Message</h2>

            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              <input
                type="text"
                name="user_name"
                placeholder="Your Name"
                autoComplete="name"
                className="w-full rounded border border-slate-300 p-3"
                required
              />

              <input
                type="email"
                name="user_email"
                placeholder="Your Email"
                autoComplete="email"
                className="w-full rounded border border-slate-300 p-3"
                required
              />

              <input
                type="tel"
                name="user_phone"
                placeholder="Your Phone (optional)"
                autoComplete="tel"
                className="w-full rounded border border-slate-300 p-3"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                className="min-h-[140px] w-full rounded border border-slate-300 p-3"
                required
              />

              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded bg-red-600 px-6 py-3 font-bold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              <div aria-live="polite">
                {status === "success" && (
                  <p className="mt-2 text-green-700">
                    Message sent successfully!
                  </p>
                )}
                {status === "error" && (
                  <p className="mt-2 text-red-700">
                    Failed to send. Check your EmailJS setup and try again.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;