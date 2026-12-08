
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  HiArrowUpRight,
  HiMapPin,
  HiPhone,
  HiEnvelope,
  HiClock,
  HiOutlineSparkles,
  HiCheckCircle,
} from "react-icons/hi2";

const contactInfo = [
  {
    icon: HiPhone,
    label: "Phone",
    value: "+880 1XXX-XXXXXX",
    link: "tel:+8801XXXXXXXXX",
  },
  {
    icon: HiEnvelope,
    label: "Email",
    value: "hello@melora.com",
    link: "mailto:hello@melora.com",
  },
  {
    icon: HiMapPin,
    label: "Location",
    value: "Your Restaurant Address, Bangladesh",
    link: "#location",
  },
];

const openingHours = [
  { day: "Monday – Friday", time: "12:00 PM – 10:30 PM" },
  { day: "Saturday – Sunday", time: "12:00 PM – 11:00 PM" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0a0f13] bg-[radial-gradient(ellipse_at_top_left,rgba(184,134,11,0.18),transparent_45%)] px-5 py-24 text-[#f5f1e8] sm:px-8 lg:px-12"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[450px] w-[450px] rounded-full bg-[#b8860b]/[0.07] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#b8860b]/30 bg-[#b8860b]/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#d6ad45]">
            <HiOutlineSparkles className="text-base" />
            Get In Touch
          </div>

          <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Let's Make Your
            <span className="mt-2 block font-serif italic font-normal text-[#d6ad45]">
              Moments Special.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#f5f1e8]/60 sm:text-base">
            Whether you're planning a private celebration, a special dinner,
            or simply have a question, we'd love to hear from you.
          </p>
        </motion.div>

        {/* Main Contact Content */}
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Left Information */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.035] p-7 shadow-[0_15px_60px_rgba(0,0,0,0.25)] sm:p-9"
          >
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#d6ad45]">
                Contact Information
              </p>

              <h3 className="text-2xl font-semibold sm:text-3xl">
                We'd Love to
                <span className="text-[#d6ad45]"> Hear From You.</span>
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/50">
                Have something in mind? Reach out to our team and we'll be
                happy to assist you with your next experience.
              </p>
            </div>

            {/* Contact Details */}
            <div className="mt-9 space-y-5">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.label}
                    href={item.link}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-black/20 p-4 transition-all duration-300 hover:border-[#b8860b]/40 hover:bg-[#b8860b]/[0.06]"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#b8860b]/25 bg-[#b8860b]/10 text-xl text-[#d6ad45] transition-all duration-300 group-hover:bg-[#b8860b] group-hover:text-black">
                      <Icon />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-xs uppercase tracking-[0.15em] text-white/40">
                        {item.label}
                      </span>
                      <span className="mt-1 block break-words text-sm font-medium text-[#f5f1e8]/90">
                        {item.value}
                      </span>
                    </span>

                    <HiArrowUpRight className="shrink-0 text-lg text-white/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#d6ad45]" />
                  </motion.a>
                );
              })}
            </div>

            {/* Opening Hours */}
            <div className="mt-9 border-t border-white/10 pt-7">
              <div className="mb-5 flex items-center gap-3">
                <HiClock className="text-xl text-[#d6ad45]" />
                <h4 className="text-lg font-semibold">Opening Hours</h4>
              </div>

              <div className="space-y-4">
                {openingHours.map((item) => (
                  <div
                    key={item.day}
                    className="flex flex-wrap items-center justify-between gap-2 text-sm"
                  >
                    <span className="text-white/50">{item.day}</span>
                    <span className="font-medium text-[#f5f1e8]/90">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reservation Note */}
            <div className="mt-auto pt-9">
              <div className="rounded-2xl border border-[#b8860b]/20 bg-[#b8860b]/[0.07] p-5">
                <p className="text-sm font-semibold text-[#d6ad45]">
                  Planning Something Special?
                </p>
                <p className="mt-2 text-xs leading-6 text-white/50">
                  Contact us for private dining, weddings, birthdays and
                  exclusive celebrations.
                </p>
                <a
                  href="#contact-form"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#f5f1e8] transition-colors hover:text-[#d6ad45]"
                >
                  Send an Enquiry
                  <HiArrowUpRight />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            id="contact-form"
            className="rounded-3xl border border-white/10 bg-white/[0.035] p-7 shadow-[0_15px_60px_rgba(0,0,0,0.25)] sm:p-9"
          >
            <div className="mb-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#d6ad45]">
                Send Us a Message
              </p>

              <h3 className="text-2xl font-semibold sm:text-3xl">
                Let's Start a
                <span className="text-[#d6ad45]"> Conversation.</span>
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/50">
                Fill out the form below and tell us how we can help.
              </p>
            </div>

            {submitted ? (
              <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
                <HiCheckCircle className="mb-5 text-6xl text-[#d6ad45]" />
                <h4 className="text-2xl font-semibold">
                  Thank You!
                </h4>
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/50">
                  Your demo form has been submitted successfully. Connect an
                  email service or backend to receive real enquiries.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-7 rounded-full border border-[#b8860b]/40 px-6 py-3 text-sm font-semibold text-[#d6ad45] transition-all hover:bg-[#b8860b] hover:text-black"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/75">
                      Full Name <span className="text-[#d6ad45]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-white/25 focus:border-[#b8860b]/60 focus:bg-black/40 focus:ring-2 focus:ring-[#b8860b]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/75">
                      Email Address <span className="text-[#d6ad45]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-white/25 focus:border-[#b8860b]/60 focus:bg-black/40 focus:ring-2 focus:ring-[#b8860b]/10"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/75">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+880 1XXX-XXXXXX"
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-white/25 focus:border-[#b8860b]/60 focus:bg-black/40 focus:ring-2 focus:ring-[#b8860b]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/75">
                      Subject <span className="text-[#d6ad45]">*</span>
                    </label>
                    <select
                      required
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#111820] px-4 py-3.5 text-sm text-white/70 outline-none transition-all focus:border-[#b8860b]/60 focus:ring-2 focus:ring-[#b8860b]/10"
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Table Reservation">Table Reservation</option>
                      <option value="Private Events">Private Events</option>
                      <option value="Wedding Celebration">Wedding Celebration</option>
                      <option value="Corporate Events">Corporate Events</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-white/75">
                    Your Message <span className="text-[#d6ad45]">*</span>
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us a little about your enquiry..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-white/25 focus:border-[#b8860b]/60 focus:bg-black/40 focus:ring-2 focus:ring-[#b8860b]/10"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#b8860b] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#0a0f13] shadow-[0_8px_30px_rgba(184,134,11,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d6ad45] hover:shadow-[0_12px_35px_rgba(184,134,11,0.25)]"
                >
                  Send Message
                  <HiArrowUpRight className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>

                <p className="text-center text-xs text-white/30">
                  We'll be happy to hear from you.
                </p>
              </form>
            )}
          </motion.div>
        </div>

        {/* Location Placeholder */}
        <motion.div
          id="location"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-7 sm:p-9"
        >
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d6ad45]">
                Find Us
              </p>
              <h3 className="text-2xl font-semibold">Visit MÉLORA</h3>
              <p className="mt-2 text-sm text-white/45">
                Add your restaurant's exact address and Google Maps location here.
              </p>
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#b8860b]/25 bg-[#b8860b]/10 text-2xl text-[#d6ad45]">
              <HiMapPin />
            </div>
          </div>

          <div className="mt-7 flex min-h-[170px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-black/20 px-5 text-center">
            <HiMapPin className="mb-3 text-3xl text-[#d6ad45]" />
            <p className="text-sm font-medium text-white/70">
              Restaurant Location
            </p>
            <p className="mt-2 text-xs text-white/35">
              Google Maps embed can be added once the exact address is available.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
