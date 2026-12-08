

import { motion } from "framer-motion";
import {
  HiArrowUpRight,
  HiMapPin,
  HiPhone,
  HiEnvelope,
  HiClock,
  HiArrowRight,
  HiChevronRight,
} from "react-icons/hi2";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Our Menu", href: "#menu" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

const services = [
  "Fine Dining",
  "Private Events",
  "Table Reservations",
  "Birthday Celebrations",
  "Corporate Dining",
];

const socialLinks = [
  {
    icon: <FaFacebookF />,
    href: "https://facebook.com",
    label: "Facebook",
  },
  {
    icon: <FaInstagram />,
    href: "https://instagram.com",
    label: "Instagram",
  },
  {
    icon: <FaTwitter />,
    href: "https://twitter.com",
    label: "Twitter",
  },
  {
    icon: <FaYoutube />,
    href: "https://youtube.com",
    label: "YouTube",
  },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-[#D6AD45]/20 bg-[#080c0f] text-[#f5f1e8]">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-[#D6AD45]/[0.05] blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#D6AD45]/[0.04] blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative -mt-px flex flex-col justify-between gap-8 border-b border-white/10 py-12 lg:flex-row lg:items-center lg:py-14"
        >
          <div className="max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#D6AD45]">
              Stay Connected
            </span>

            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              A Taste of MÉLORA,
              <span className="block text-[#D6AD45]">
                Delivered to You.
              </span>
            </h2>

            <p className="mt-3 text-sm leading-7 text-white/45">
              Subscribe to receive exclusive updates, special offers and
              delicious moments from our kitchen.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md items-center gap-2 rounded-xl border border-white/15 bg-[#111619] p-2 transition-all duration-300 focus-within:border-[#D6AD45]/60"
          >
            <HiEnvelope className="ml-2 shrink-0 text-xl text-[#D6AD45]" />

            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="min-w-0 flex-1 bg-transparent px-2 py-3 text-xs text-white outline-none placeholder:text-white/35"
            />

            <button
              type="submit"
              aria-label="Subscribe"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#D6AD45] text-black transition-all duration-300 hover:bg-white"
            >
              <HiArrowRight className="text-xl" />
            </button>
          </form>
        </motion.div>

        {/* Main Footer */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.2fr] lg:gap-10 lg:py-16">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a href="#home" className="inline-block">
              <h2 className="text-3xl font-bold tracking-[0.22em] text-white">
                MÉLORA
              </h2>

              <p className="mt-2 text-[9px] font-medium uppercase tracking-[0.38em] text-[#D6AD45]">
                The Art of Culinary Blend
              </p>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-8 text-white/45">
              Where exceptional flavors meet unforgettable moments.
              Experience thoughtfully crafted cuisine, warm hospitality
              and a refined atmosphere at MÉLORA.
            </p>

            {/* Social Media */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111619] text-sm text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6AD45] hover:bg-[#D6AD45] hover:text-black"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="mb-7 text-sm font-bold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-white/45 transition-colors duration-300 hover:text-[#D6AD45]"
                  >
                    <HiChevronRight className="text-[#D6AD45] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-7 text-sm font-bold uppercase tracking-[0.2em] text-white">
              Our Services
            </h3>

            <ul className="space-y-4">
              {services.map((service) => (
                <li
                  key={service}
                  className="group flex items-center gap-2 text-sm text-white/45 transition-colors duration-300 hover:text-[#D6AD45]"
                >
                  <span className="h-1 w-1 rounded-full bg-[#D6AD45]/60 transition-all duration-300 group-hover:scale-150 group-hover:bg-[#D6AD45]" />
                  {service}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="mb-7 text-sm font-bold uppercase tracking-[0.2em] text-white">
              Get In Touch
            </h3>

            <div className="space-y-6">

              <div className="flex items-start gap-3">
                <HiMapPin className="mt-1 shrink-0 text-xl text-[#D6AD45]" />
                <div>
                  <p className="text-xs font-semibold text-white">
                    Our Location
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/45">
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <HiPhone className="mt-1 shrink-0 text-xl text-[#D6AD45]" />
                <div>
                  <p className="text-xs font-semibold text-white">
                    Phone Number
                  </p>
                  <a
                    href="tel:+8801000000000"
                    className="mt-2 block text-sm text-white/45 transition-colors hover:text-[#D6AD45]"
                  >
                    +880 1000-000000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <HiEnvelope className="mt-1 shrink-0 text-xl text-[#D6AD45]" />
                <div>
                  <p className="text-xs font-semibold text-white">
                    Email Address
                  </p>
                  <a
                    href="mailto:info@melora.com"
                    className="mt-2 block break-all text-sm text-white/45 transition-colors hover:text-[#D6AD45]"
                  >
                    info@melora.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <HiClock className="mt-1 shrink-0 text-xl text-[#D6AD45]" />
                <div>
                  <p className="text-xs font-semibold text-white">
                    Opening Hours
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/45">
                    Every Day
                    <br />
                    12:00 PM – 11:00 PM
                  </p>
                </div>
              </div>

            </div>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

            <p className="text-xs text-white/35">
              © {new Date().getFullYear()} MÉLORA Restaurant. All Rights Reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <a
                href="#"
                className="text-xs text-white/40 transition-colors hover:text-[#D6AD45]"
              >
                Privacy Policy
              </a>

              <a
                href="#"
                className="text-xs text-white/40 transition-colors hover:text-[#D6AD45]"
              >
                Terms & Conditions
              </a>

              <a
                href="#home"
                className="group flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D6AD45] transition-colors hover:text-white"
              >
                Back to Top
                <HiArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

