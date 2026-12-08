
import { motion } from "framer-motion";
import {
  HiArrowUpRight,
  HiMapPin,
  HiUsers,
  HiCalendarDays,
  HiOutlineSparkles,
  HiHeart,
  HiCheckBadge,
  HiLightBulb,
  HiStar,
} from "react-icons/hi2";

const restaurantInfo = [
  {
    icon: <HiMapPin />,
    label: "Our Location",
    value: "Dhaka, Bangladesh",
  },
  {
    icon: <HiUsers />,
    label: "Guest Capacity",
    value: "Up to 120 Guests",
  },
  {
    icon: <HiCalendarDays />,
    label: "Established",
    value: "Since 2018",
  },
  {
    icon: <HiOutlineSparkles />,
    label: "Our Specialty",
    value: "Fine Dining & Café",
  },
];

const categories = [
  {
    number: "01",
    title: "Fine Dining",
    description: "An elevated dining experience with carefully crafted dishes.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700",
  },
  {
    number: "02",
    title: "Fresh & Healthy",
    description: "Fresh ingredients and balanced flavors in every plate.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
  },
  {
    number: "03",
    title: "Desserts",
    description: "Sweet creations to make every moment special.",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700",
  },
];

const guides = [
  {
    icon: <HiHeart />,
    title: "Passion for Food",
    description:
      "We put care, creativity, and passion into every dish we prepare.",
  },
  {
    icon: <HiCheckBadge />,
    title: "Quality First",
    description:
      "We believe great food begins with fresh ingredients and quality.",
  },
  {
    icon: <HiStar />,
    title: "Memorable Moments",
    description:
      "Every visit should feel special, welcoming, and unforgettable.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden  bg-[#0a0f13] bg-[radial-gradient(ellipse_at_top_left,rgba(184,134,11,0.18),transparent_45%)] text-[#f5f1e8] py-20 sm:py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#D6AD45]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-[#D6AD45]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* ABOUT INTRO */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6AD45]">
              <span className="h-[1px] w-8 bg-[#D6AD45]" />
              About MÉLORA
            </span>

            <h2 className="max-w-xl text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              More Than Dining,
              <span className="mt-2 block text-[#D6AD45]">
                It's an Experience.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-8 text-white/55 sm:text-base">
              At MÉLORA, we believe that great food brings people together.
              Every detail, from our carefully selected ingredients to the
              atmosphere around you, is designed to create something special.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-8 text-white/45 sm:text-base">
              Whether you're enjoying a relaxed meal, celebrating a special
              occasion, or catching up with friends, we're here to make every
              moment memorable.
            </p>

            <a
              href="#contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-full border border-[#D6AD45]/50 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#D6AD45] transition-all duration-300 hover:bg-[#D6AD45] hover:text-black hover:shadow-[0_5px_25px_rgba(214,173,69,0.2)]"
            >
              Discover More
              <HiArrowUpRight className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[480px]"
          >
            <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl border border-[#D6AD45]/40" />

            <div className="relative h-[340px] overflow-hidden rounded-2xl border border-white/10 sm:h-[420px]">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200"
                alt="MÉLORA restaurant dining experience"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6">
                <p className="text-xs uppercase tracking-[0.25em] text-[#D6AD45]">
                  The MÉLORA Experience
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Taste. Relax. Enjoy.
                </h3>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RESTAURANT INFORMATION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 rounded-2xl border border-[#D6AD45]/25 bg-[#111111] px-5 py-5 shadow-[0_15px_45px_rgba(0,0,0,0.3)] sm:px-8 sm:py-6"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:items-center lg:gap-6">

            <div className="border-b border-white/10 pb-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D6AD45]">
                Get to Know Us
              </span>
              <h3 className="mt-2 text-2xl font-semibold text-white">
                The Details
              </h3>
              <p className="mt-1 text-sm text-white/40">
                A little more about MÉLORA.
              </p>
            </div>

            {restaurantInfo.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 lg:justify-center"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D6AD45]/25 bg-[#D6AD45]/[0.08] text-xl text-[#D6AD45]">
                  {item.icon}
                </div>

                <div>
                  <p className="text-xs text-white/40">{item.label}</p>
                  <h4 className="mt-1 text-sm font-semibold text-white">
                    {item.value}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* WHAT GUIDES US */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 overflow-hidden rounded-3xl border border-white/10 bg-[#111111] shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
        >
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">

            {/* Left Side */}
            <div className="flex flex-col justify-center border-b border-white/10 p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
              <span className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6AD45]">
                Our Philosophy
              </span>

              <h2 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
                What Guides
                <span className="block text-[#D6AD45]">Us</span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-8 text-white/50 sm:text-base">
                Everything we do starts with a simple belief: dining should be
                more than just a meal. It's about quality, genuine hospitality,
                and moments worth remembering.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#D6AD45]" />
                <span className="text-xs uppercase tracking-[0.2em] text-[#D6AD45]">
                  Our Values
                </span>
              </div>
            </div>

            {/* Right Side */}
            <div className="divide-y divide-white/10 p-6 sm:p-10">
              {guides.map((item, index) => (
                <div
                  key={index}
                  className="group flex gap-5 py-6 first:pt-2 last:pb-2"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D6AD45]/25 bg-[#D6AD45]/[0.08] text-2xl text-[#D6AD45] transition-all duration-300 group-hover:bg-[#D6AD45] group-hover:text-black">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-[#D6AD45]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-7 text-white/45">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RESTAURANT CATEGORIES */}
        <div className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D6AD45]">
                Explore MÉLORA
              </span>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Made for Every
                <span className="text-[#D6AD45]"> Taste.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-white/45">
              Discover a selection of experiences, thoughtfully created to
              bring different flavors and moments together.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {categories.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition-all duration-300 hover:-translate-y-2 hover:border-[#D6AD45]/40 hover:shadow-[0_15px_35px_rgba(214,173,69,0.08)]"
              >
                <div className="relative h-[230px] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-semibold tracking-wider text-[#D6AD45] backdrop-blur-md">
                    {item.number}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-[#D6AD45]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/45">
                    {item.description}
                  </p>

                  <div className="mt-5 h-[1px] w-full bg-white/10">
                    <div className="h-full w-0 bg-[#D6AD45] transition-all duration-500 group-hover:w-full" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* VISIT US */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-24 overflow-hidden rounded-3xl border border-[#D6AD45]/30 bg-[#111111] shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        >
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#D6AD45]/[0.08] blur-[100px]" />

          <div className="relative grid items-center gap-10 p-7 sm:p-12 lg:grid-cols-[1fr_auto] lg:p-14">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6AD45]">
                <HiMapPin className="text-lg" />
                Visit MÉLORA
              </span>

              <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-5xl">
                Your Table Is Waiting.
                <span className="mt-2 block text-[#D6AD45]">
                  Come Experience MÉLORA.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-8 text-white/50 sm:text-base">
                Join us for delicious food, warm hospitality, and an
                atmosphere made for great moments. We look forward to welcoming
                you.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#D6AD45] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-white hover:shadow-[0_5px_25px_rgba(214,173,69,0.2)]"
                >
                  Find Our Location
                  <HiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:border-[#D6AD45] hover:text-[#D6AD45]"
                >
                  Contact Us
                </a>
              </div>
            </div>

            <div className="hidden h-44 w-44 items-center justify-center rounded-full border border-[#D6AD45]/30 bg-[#D6AD45]/[0.05] lg:flex">
              <div className="flex h-32 w-32 items-center justify-center rounded-full border border-[#D6AD45]/40">
                <div className="text-center">
                  <HiOutlineSparkles className="mx-auto text-4xl text-[#D6AD45]" />
                  <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-white">
                    MÉLORA
                  </p>
                  <p className="mt-1 text-[9px] uppercase tracking-widest text-white/40">
                    Restaurant & Café
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
