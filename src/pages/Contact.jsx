import React, { useRef, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Send,
} from "lucide-react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    emailjs
      .sendForm(
        "service_kfqr7d2",
        "template_ty3mlhy",
        formRef.current,
        "PiF1TDywZOVrukIf4"
      )
      .then(
        () => {
          setLoading(false);
          setSent(true);
          formRef.current.reset();
          setTimeout(() => setSent(false), 4000);
        },
        () => {
          setLoading(false);
          setError(true);
        }
      );
  };

  return (
    <section className="bg-black text-gray-300 min-h-screen py-20 px-6">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Get in <span className="text-[#00C853]">Touch</span>
        </h1>
        <p className="text-gray-400 text-lg">
          Have questions about trading with{" "}
          <span className="text-[#00C853]">Trade-X</span>? Reach out to us
          anytime, and our support team will assist you.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="bg-[#111111] p-8 rounded-2xl shadow-lg border border-gray-800"
        >
          <h2 className="text-2xl font-semibold text-white mb-6">
            Send Us a <span className="text-[#00C853]">Message</span>
          </h2>
          <div className="space-y-4">
            <input
              type="text"
              name="user_name"
              required
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-black border border-gray-700 text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00C853]"
            />
            <input
              type="email"
              name="user_email"
              required
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-black border border-gray-700 text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00C853]"
            />
            <textarea
              name="message"
              rows="5"
              required
              placeholder="Your Message"
              className="w-full p-3 rounded-lg bg-black border border-gray-700 text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00C853]"
            ></textarea>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#00C853] text-black font-bold px-5 py-3 rounded-lg hover:bg-[#00a844] text-xl transition disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Sending..." : "Send Message"}{" "}
              {!loading && <Send size={18} className="mt-1" />}
            </button>
            {sent && (
              <p className="text-green-500 text-sm mt-2">
                ✅ Message sent successfully!
              </p>
            )}
            {error && (
              <p className="text-red-500 text-sm mt-2">
                ❌ Failed to send. Try again later.
              </p>
            )}
          </div>
        </form>

        <div className="bg-[#111111] p-8 rounded-2xl shadow-lg border border-gray-800 flex flex-col items-center">
          <h2 className="text-3xl font-bold text-white mb-8 text-center border-b border-gray-600 pb-4">
            Contact <span className="text-[#00C853]">Information</span>
          </h2>

          <ul className="space-y-5 text-gray-400 w-full max-w-sm">
            <li className="flex items-center gap-3 hover:text-[#00C853] transition cursor-pointer">
              <Mail className="text-[#00C853]" />
              <span className="text-gray-300">support@tradex.com</span>
            </li>
            <li className="flex items-center gap-3 hover:text-[#00C853] transition cursor-pointer">
              <Phone className="text-[#00C853]" />
              <span className="text-gray-300">+91 93742 56348</span>
            </li>
            <li className="flex items-center gap-3 hover:text-[#00C853] transition cursor-pointer">
              <MapPin className="text-[#00C853]" />
              <span className="text-gray-300">AHMEDABAD, INDIA</span>
            </li>
          </ul>

          <div className="mt-10 text-center">
            <h3 className="text-white font-bold mb-4 text-xl border-b border-gray-600 pb-3">
              Follow <span className="text-[#00C853]">Us</span>
            </h3>
            <div className="flex justify-center gap-6 text-2xl text-gray-400 mt-5">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00C853] transition"
              >
                <Facebook />
              </a>
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00C853] transition"
              >
                <Twitter />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00C853] transition"
              >
                <Instagram />
              </a>
              <a
                href="https://in.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00C853] transition"
              >
                <Linkedin />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
