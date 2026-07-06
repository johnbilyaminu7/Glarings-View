import { useRef } from "react"
import emailjs from "@emailjs/browser"

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then((result) => {
        alert("Message sent successfully!");
        if (form.current) {
          form.current.reset();
        }
      })
      .catch((error) => {
        alert("Failed to send message.");
        console.error(error);
      });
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
              <button type="submit" className="bg-red-600 text-white px-6 py-3 rounded font-bold hover:bg-red-500 transition">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
