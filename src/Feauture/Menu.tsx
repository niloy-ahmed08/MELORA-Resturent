
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { HiArrowUpRight, HiXMark } from "react-icons/hi2";

const categories = [
  "All",
  "Japanese",
  "Chinese",
  "Italian",
  "Fast Food",
  "Main Course",
  "Desserts",
  "Drinks",
];

const foods = [
  {
    id: 1,
    name: "Salmon Sushi Platter",
    category: "Japanese",
    description:
      "Fresh salmon, perfectly seasoned rice and authentic Japanese flavors.",
    price: 850,
    rating: 4.9,
    tag: "Chef's Special",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66e?w=900",
  },
  {
    id: 2,
    name: "Japanese Ramen",
    category: "Japanese",
    description:
      "Rich traditional broth with noodles, egg and fresh toppings.",
    price: 650,
    rating: 4.8,
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900",
  },
  {
    id: 3,
    name: "Crispy Dumplings",
    category: "Chinese",
    description:
      "Golden crispy dumplings served with our signature dipping sauce.",
    price: 450,
    rating: 4.7,
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=900",
  },
  {
    id: 4,
    name: "Chinese Fried Rice",
    category: "Chinese",
    description:
      "Fragrant fried rice tossed with fresh vegetables and special spices.",
    price: 520,
    rating: 4.8,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=900",
  },
  {
    id: 5,
    name: "Classic Margherita",
    category: "Fast Food",
    description:
      "Fresh mozzarella, tomato sauce and aromatic basil on crispy crust.",
    price: 750,
    rating: 4.8,
    tag: "Signature",
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900",
  },
  {
    id: 6,
    name: "Gourmet Beef Burger",
    category: "Fast Food",
    description:
      "Juicy beef patty with melted cheese, lettuce and house-made sauce.",
    price: 590,
    rating: 4.9,
    tag: "Chef's Special",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
  },
  {
    id: 7,
    name: "Creamy Alfredo Pasta",
    category: "Italian",
    description:
      "Silky parmesan cream sauce with perfectly cooked Italian pasta.",
    price: 680,
    rating: 4.8,
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=900",
  },
  {
    id: 8,
    name: "Italian Spaghetti",
    category: "Italian",
    description:
      "Classic spaghetti with rich tomato sauce and fresh herbs.",
    price: 620,
    rating: 4.7,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900",
  },
  {
    id: 9,
    name: "Grilled Premium Steak",
    category: "Main Course",
    description:
      "Premium grilled steak served with seasonal vegetables and sauce.",
    price: 1450,
    rating: 5.0,
    tag: "Signature",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=900",
  },
  {
    id: 10,
    name: "Herb Roasted Chicken",
    category: "Main Course",
    description:
      "Tender roasted chicken seasoned with herbs and special spices.",
    price: 980,
    rating: 4.8,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=900",
  },
  {
    id: 11,
    name: "Chocolate Delight",
    category: "Desserts",
    description:
      "Decadent chocolate dessert with a smooth and rich finish.",
    price: 380,
    rating: 4.9,
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900",
  },
  {
    id: 12,
    name: "Classic Cheesecake",
    category: "Desserts",
    description:
      "Creamy baked cheesecake with a buttery biscuit base.",
    price: 350,
    rating: 4.8,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900",
  },
  {
    id: 13,
    name: "Fresh Fruit Mocktail",
    category: "Drinks",
    description:
      "Refreshing fruit blend with a delightful tropical taste.",
    price: 280,
    rating: 4.7,
    tag: "Signature",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=900",
  },
  {
    id: 14,
    name: "Iced Coffee",
    category: "Drinks",
    description:
      "Smooth chilled coffee with creamy milk and rich coffee flavor.",
    price: 250,
    rating: 4.8,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900",
  },
  {
    id: 15,
    name: "Crispy Chicken Wings",
    category: "Fast Food",
    description:
      "Crispy golden wings tossed in our special signature sauce.",
    price: 480,
    rating: 4.8,
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=900",
  },
  {
    id: 16,
    name: "Tempura Prawns",
    category: "Japanese",
    description:
      "Lightly battered prawns fried until golden and perfectly crispy.",
    price: 720,
    rating: 4.9,
    tag: "Chef's Special",
    image:
      "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=900",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
  exit: { opacity: 0, y: 15, transition: { duration: 0.2 } },
};

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedFood, setSelectedFood] = useState(null);

  const filteredFoods =
    activeCategory === "All"
      ? foods
      : foods.filter((food) => food.category === activeCategory);

  return (
    <section
      id="menu"
      className="relative overflow-hidden  bg-[#0a0f13] bg-[radial-gradient(ellipse_at_top_left,rgba(184,134,11,0.18),transparent_45%)] text-[#f5f1e8] py-20 sm:py-24"
    >
      {/* Background Shadow */}
      <div className="pointer-events-none absolute -left-40 top-40 h-[450px] w-[450px] rounded-full bg-[#29231a]/20 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-[400px] w-[400px] rounded-full bg-[#29231a]/15 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-[#D6AD45] sm:text-sm">
            Discover Our Taste
          </p>

          <h2 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            A curated menu for layered
            <span className="block font-semibold text-white">
              flavor and refined pacing
            </span>
            <span className="mt-1 block font-sans text-[#D6AD45]">
              flavor and refined pacing
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
            Discover a carefully curated selection of delicious dishes,
            prepared with fresh ingredients and crafted to make every moment
            special.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="scrollbar-hide mb-8 overflow-x-auto rounded-xl border border-white/10 bg-[#121212] p-2 shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
          <div className="flex min-w-max items-center gap-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-lg border px-5 py-3 text-[11px] font-bold tracking-wide transition-all duration-300 ${
                  activeCategory === category
                    ? "border-[#D6AD45] bg-[#D6AD45] text-[#111111] shadow-[0_3px_15px_rgba(214,173,69,0.2)]"
                    : "border-white/10 bg-[#1b1b1b] text-white/65 shadow-[0_3px_10px_rgba(0,0,0,0.3)] hover:border-[#D6AD45]/50 hover:bg-[#25221b] hover:text-[#D6AD45]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Food Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredFoods.map((food) => (
              <motion.div
                key={food.id}
                layout
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                exit="exit"
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-xl border border-white/10 bg-[#121212] shadow-[0_8px_25px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:border-[#D6AD45]/40"
              >
                {/* Image */}
                <div className="relative h-[220px] overflow-hidden">
                  <img
                    src={food.image}
                    alt={food.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                  {food.tag && (
                    <span className="absolute left-4 top-4 rounded-md border border-[#D6AD45]/40 bg-black/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#D6AD45] backdrop-blur-md">
                      {food.tag}
                    </span>
                  )}

                  <div className="absolute bottom-4 right-4 flex items-center gap-1 rounded-md bg-black/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    <FaStar className="text-[#D6AD45]" />
                    {food.rating}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D6AD45]">
                    {food.category}
                  </p>

                  <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#D6AD45]">
                    {food.name}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-xs leading-6 text-white/50">
                    {food.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-white/40">
                        Price
                      </p>
                      <p className="mt-1 text-xl font-bold text-[#D6AD45]">
                        ৳{food.price}
                      </p>
                    </div>

                    <button
                      onClick={() => setSelectedFood(food)}
                      className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-white/60 transition-all duration-300 hover:translate-x-1 hover:text-[#D6AD45]"
                    >
                      VIEW DISH
                      <HiArrowUpRight className="text-base" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Food Details Modal */}
        <AnimatePresence>
          {selectedFood && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFood(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-md"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D6AD45]/25 bg-[#121212] shadow-[0_20px_80px_rgba(0,0,0,0.7)]"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedFood(null)}
                  aria-label="Close food details"
                  className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-all duration-300 hover:rotate-90 hover:border-[#D6AD45] hover:bg-[#D6AD45] hover:text-black"
                >
                  <HiXMark className="text-xl" />
                </button>

                {/* Food Image */}
                <div className="relative h-56 overflow-hidden sm:h-72">
                  <img
                    src={selectedFood.image}
                    alt={selectedFood.name}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-black/20" />

                  {selectedFood.tag && (
                    <span className="absolute bottom-5 left-6 rounded-md border border-[#D6AD45]/40 bg-black/70 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#D6AD45] backdrop-blur-md">
                      {selectedFood.tag}
                    </span>
                  )}
                </div>

                {/* Food Details */}
                <div className="px-6 pb-7 pt-2 sm:px-8">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#D6AD45]">
                    {selectedFood.category}
                  </p>

                  <h2 className="text-2xl font-bold text-white sm:text-3xl">
                    {selectedFood.name}
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-white/55">
                    {selectedFood.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                        Our Price
                      </p>
                      <p className="mt-1 text-2xl font-bold text-[#D6AD45]">
                        ৳{selectedFood.price}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border border-[#D6AD45]/20 bg-[#1b1b1b] px-4 py-3">
                      <FaStar className="text-[#D6AD45]" />
                      <span className="text-sm font-bold text-white">
                        {selectedFood.rating}
                      </span>
                      <span className="text-xs text-white/40">Rating</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedFood(null)}
                    className="mt-7 w-full rounded-lg bg-[#D6AD45] py-4 text-xs font-bold uppercase tracking-[0.15em] text-[#111111] transition-all duration-300 hover:bg-[#e6c15f] hover:shadow-[0_5px_25px_rgba(214,173,69,0.2)]"
                  >
                    Close Details
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-center justify-between gap-6 rounded-xl border border-white/10 bg-[#121212] px-6 py-9 text-center shadow-[0_8px_30px_rgba(0,0,0,0.3)] sm:flex-row sm:px-10 sm:text-left"
        >
          <div>
            <p className="text-2xl font-bold text-white sm:text-3xl">
              Good Food. Great Moments.
            </p>
            <p className="mt-2 text-sm text-white/50">
              Make your next dining experience unforgettable with MÉLORA.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#D6AD45] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#111111] shadow-[0_5px_20px_rgba(214,173,69,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#e6c15f] hover:shadow-[0_8px_25px_rgba(214,173,69,0.25)]"
          >
            Book a Table
            <HiArrowUpRight className="text-lg" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
