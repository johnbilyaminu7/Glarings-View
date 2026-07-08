import { useRef, useState } from "react";
import { supabase } from "./lib/supabase";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("idle");

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("sending");
    console.log("sent.");

    const formData = new FormData(form.current);
    const payload = {
      name: formData.get("user_name"),
      email: formData.get("user_email"),
      phone: formData.get("user_phone"),
      message: formData.get("message"),
    };
const { data, error } = await supabase.functions.invoke("rapid-processor", {
  body: payload,
});

if (error) {
  console.error("Invoke error:", error);

  if (error.context) {
    const errorBody = await error.context.json();
    console.error("Error details:", errorBody);
  }
  console.log(data)
  setStatus("error");
  return;
}

    setStatus("success");
    form.current.reset();
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-6 ">
      <div className="max-w-5xl mx-auto ">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800">Contact Us</h1>
          <p className="text-slate-600 mt-2">Get In Touch</p>
        </div>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border-slate-200">
              <h2 className="font-bold text-lg mb-2">Head Office</h2>
              <p className="text-slate-600">Plot 27, Emmanuel Iwu Anyanwu Street, Wuye District, Abuja.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 ">
              <h2 className="font-bold text-lg mb-2">Branch Office</h2>
              <p className="text-slate-600">No. 21 Bitam Road close to Maiduguri International School. Damboa Road, Maiduguri</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 ">
              <h2 className="font-bold text-lg mb-2">Email Address</h2>
              <p className="text-slate-600">glaringviewconcepts@gmail.com</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
            <h2 className="font-bold text-xl mb-6">Send Us A Message</h2>
            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              <input type="text" name="user_name" placeholder="Your Name" className="w-full p-3 border border-slate-300 rounded" required />
              <input type="email" name="user_email" placeholder="Your Email" className="w-full p-3 border border-slate-300 rounded" required />
              <input type="text" name="user_phone" placeholder="Your Phone (optional)" className="w-full p-3 border border-slate-300 rounded" />
              <textarea name="message" placeholder="Your Message" className="w-full p-3 border border-slate-300 rounded min-h-[140px]" required />
              <button
                type="submit"
                disabled={status === "sending"}
                className="bg-red-600 text-white px-6 py-3 rounded font-bold hover:bg-red-500 transition disabled:opacity-50"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p className="text-green-600 mt-2">Message sent successfully!</p>
              )}
              {status === "error" && (
                <p className="text-red-600 mt-2">Failed to send. Please try again.</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;