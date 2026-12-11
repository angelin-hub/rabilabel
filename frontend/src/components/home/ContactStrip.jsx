import { FiInstagram, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function ContactStrip() {
  return (
    <section className="py-14 px-4 bg-blush-400">
      <div className="max-w-5xl mx-auto text-center flex flex-col gap-6">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
          Ready to Order? Let&apos;s Chat! ♡
        </h2>
        <p className="text-blush-100 text-base">
          DM us on Instagram or ping us on WhatsApp — we&apos;ll sort you out in
          no time!
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="https://wa.me/919566409117"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-green-600 font-bold rounded-full hover:bg-green-50 transition-all duration-200 shadow-lg active:scale-95"
          >
            <FaWhatsapp size={22} />
            +91 95664 09117
          </a>
          <a
            href="https://www.instagram.com/rabi._.label/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/20 text-white font-bold rounded-full hover:bg-white/30 transition-all duration-200 border border-white/30 active:scale-95"
          >
            <FiInstagram size={20} />
            @rabi._.label
          </a>
        </div>
        <p className="text-blush-100 text-sm flex items-center justify-center gap-2">
          <FiMapPin size={14} />
          Delivery Available Across India 🇮🇳
        </p>
      </div>
    </section>
  );
}
