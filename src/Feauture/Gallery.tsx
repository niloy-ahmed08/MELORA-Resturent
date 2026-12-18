
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiArrowUpRight,
  HiXMark,
  HiChevronLeft,
  HiChevronRight,
  HiOutlineSparkles,
} from "react-icons/hi2";

type GalleryItem = {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
};

const filters = [
  "All",
  "Private Events",
  "Weddings",
  "Birthday Parties",
  "Corporate Events",
  "Anniversary",
  "Grand Opening",
  "Restaurant Interior",
];

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Elegant Private Celebration",
    category: "Private Events",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200",
    description: "An intimate celebration in an elegant setting.",
  },
  {
    id: 2,
    title: "A Beautiful Wedding Reception",
    category: "Weddings",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200",
    description: "A beautiful atmosphere for unforgettable beginnings.",
  },
  {
    id: 3,
    title: "Birthday Celebration",
    category: "Birthday Parties",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200",
    description: "Celebrate life's special moments with style.",
  },
  {
    id: 4,
    title: "Corporate Evening",
    category: "Corporate Events",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200",
    description: "Professional gatherings in a refined atmosphere.",
  },
  {
    id: 5,
    title: "Romantic Anniversary",
    category: "Anniversary",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200",
    description: "Celebrate togetherness and beautiful memories.",
  },
  {
    id: 6,
    title: "Grand Opening Night",
    category: "Grand Opening",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200",
    description: "A memorable evening for a special beginning.",
  },
  {
    id: 7,
    title: "Luxury Dining Space",
    category: "Restaurant Interior",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
    description: "A sophisticated space designed for memorable visits.",
  },
  {
    id: 8,
    title: "Wedding Table Styling",
    category: "Weddings",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200",
    description: "Thoughtful details for a beautiful wedding celebration.",
  },
  {
    id: 9,
    title: "Private Dinner Event",
    category: "Private Events",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200",
    description: "A private setting for meaningful occasions.",
  },
  {
    id: 10,
    title: "Celebration Evening",
    category: "Birthday Parties",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200",
    description: "A special place to celebrate together.",
  },
  {
    id: 11,
    title: "Business Gathering",
    category: "Corporate Events",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200",
    description: "An elegant environment for professional occasions.",
  },
  {
    id: 12,
    title: "Signature Interior",
    category: "Restaurant Interior",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200",
    description: "Experience the atmosphere of refined hospitality.",
  },
];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const currentIndex = galleryItems.findIndex(
    (item) => item.id === selectedImage
  );

  const currentImage = galleryItems[currentIndex];

  const closeLightbox = () => setSelectedImage(null);

  const showNext = () => {
    if (currentIndex === -1) return;

    setSelectedImage(
      galleryItems[(currentIndex + 1) % galleryItems.length].id
    );
  };

  const showPrevious = () => {
    if (currentIndex === -1) return;

    setSelectedImage(
      galleryItems[
        (currentIndex - 1 + galleryItems.length) % galleryItems.length
      ].id
    );
  };

  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, currentIndex]);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden  bg-[#0a0f13f4] bg-[radial-gradient(ellipse_at_top_left,rgba(184,134,11,0.18),transparent_45%)] text-[#f5f1e8] py-24 sm:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-[#D6AD45]/[0.07] blur-[150px]" />

      <div className="pointer-events-none absolute -right-40 top-[40%] h-[400px] w-[400px] rounded-full bg-[#D6AD45]/[0.04] blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* HERO */}
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr]">

          {/* Hero Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6AD45]">
              <HiOutlineSparkles className="text-lg" />
              Our Gallery
            </span>

            <h1 className="mt-6 text-4xl font-semibold uppercase leading-[1.15] tracking-[0.08em] text-white sm:text-5xl lg:text-[62px]">
              Moments Worth
              <span className="mt-2 block text-[#D6AD45]">
                Remembering.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-white/50 sm:text-base">
              Discover the Beautifully celebrations, elegant space and
              unforgettables moments that make MÉLORA Chainess special. From intimate
              gatherings to grand occasions, every moment deserve a
              remarkable settings.
            </p>

            <a
              href="#gallery-grid"
              className="group mt-9 inline-flex items-center gap-3 rounded-full border border-[#D6AD45]/50 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#D6AD45] transition-all duration-300 hover:bg-[#D6AD45] hover:text-black hover:shadow-[0_5px_25px_rgba(214,173,69,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD45] focus-visible:ring-offset-4 focus-visible:ring-offset-[#080808]"
            >
              Explore Gallery
              <HiArrowUpRight className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[550px]"
          >
            <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl border border-[#D6AD45]/35" />

            <div className="relative h-[300px] overflow-hidden rounded-2xl border border-white/10 sm:h-[370px]">
              <img
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1400"
                alt="Elegant private event celebration"
                fetchPriority="high"
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

              <div className="absolute bottom-7 left-7">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#D6AD45]">
                  The MÉLORA Experience
                </span>

                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Every Occasion, Beautifully.
                </h3>
              </div>
            </div>
          </motion.div>
        </div>

        {/* GALLERY GRID */}
        <div id="gallery-grid" className="mt-20 scroll-mt-24">

          {/* Section Heading */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D6AD45]">
                Explore Our Collection
              </span>

              <h2 className="mt-3 text-3xl font-semibold uppercase tracking-wider text-white sm:text-4xl">
                The Gallery
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/40">
              A collection of beautiful celebrations, refined spaces, and
              moments worth sharing.
            </p>
          </div>

          {/* FILTER BAR */}
          <div className="mb-9 rounded-2xl border border-white/10 bg-[#111111] p-3 shadow-[0_10px_35px_rgba(0,0,0,0.25)]">
            <div className="flex flex-wrap gap-2 max-md:flex-nowrap max-md:overflow-x-auto max-md:pb-1 max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                  className={`shrink-0 rounded-full border px-5 py-3 text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD45] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] ${
                    activeFilter === filter
                      ? "border-[#D6AD45] bg-[#D6AD45] text-black shadow-[0_4px_18px_rgba(214,173,69,0.18)]"
                      : "border-white/10 bg-[#171717] text-white/55 hover:border-[#D6AD45]/50 hover:text-[#D6AD45]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* GALLERY CARDS */}
          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.button
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.97 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setSelectedImage(item.id)}
                  aria-label={`Open image: ${item.title}`}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111111] text-left shadow-[0_12px_35px_rgba(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-1 hover:border-[#D6AD45]/40 hover:shadow-[0_15px_40px_rgba(214,173,69,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD45] focus-visible:ring-offset-4 focus-visible:ring-offset-[#080808]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="absolute inset-x-0 bottom-0 translate-y-3 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D6AD45]">
                        {item.category}
                      </span>

                      <h3 className="mt-2 text-xl font-semibold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-white/65">
                        {item.description}
                      </p>
                    </div>

                    <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                      <HiArrowUpRight className="text-lg" />
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-[#111111] py-16 text-center">
              <p className="text-sm text-white/50">
                More beautiful moments coming soon.
              </p>
            </div>
          )}
        </div>

        {/* RESERVATIONS */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-14 overflow-hidden rounded-2xl border border-[#D6AD45]/25 bg-[#111111] p-8 shadow-[0_15px_45px_rgba(0,0,0,0.3)] sm:p-12"
        >
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#D6AD45]/[0.07] blur-[100px]" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D6AD45]">
                Your Experience Awaits
              </span>

              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Make It a Moment
                <span className="block text-[#D6AD45]">
                  To Remember.
                </span>
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-white/45">
                Celebrate your special occasions at MÉLORA. Reserve your
                space and let us make your next event unforgettable.
              </p>
            </div>

            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#D6AD45] px-8 py-4 text-xs font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-white hover:shadow-[0_5px_25px_rgba(214,173,69,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#111111]"
            >
              Book a Table
              <HiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedImage !== null && currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl sm:p-8"
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              aria-label="Close image viewer"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-[#D6AD45] hover:text-[#D6AD45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD45]"
            >
              <HiXMark className="text-2xl" />
            </button>

            {/* Previous */}
            <button
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
              className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition hover:border-[#D6AD45] hover:text-[#D6AD45] sm:left-8 sm:h-12 sm:w-12"
            >
              <HiChevronLeft className="text-2xl" />
            </button>

            {/* Image Content */}
            <motion.div
              key={currentImage.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-5xl"
            >
              <div className="overflow-hidden rounded-xl border border-white/10">
                <img
                  src={currentImage.image}
                  alt={currentImage.title}
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>

              <div className="mt-5 text-center">
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D6AD45]">
                  {currentImage.category}
                </span>

                <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                  {currentImage.title}
                </h3>

                <p className="mt-2 text-sm text-white/45">
                  {currentImage.description}
                </p>

                <p className="mt-3 text-xs text-white/30">
                  {currentIndex + 1} / {galleryItems.length}
                </p>
              </div>
            </motion.div>

            {/* Next */}
            <button
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition hover:border-[#D6AD45] hover:text-[#D6AD45] sm:right-8 sm:h-12 sm:w-12"
            >
              <HiChevronRight className="text-2xl" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
