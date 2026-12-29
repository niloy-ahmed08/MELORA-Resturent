
const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden "
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/melora-hero.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 " />
      <div className="absolute inset-0 bg-gradient-to-r  from-black/5 via-black/5 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-10 pt-32 sm:px-8 md:px-12 lg:px-16">

        <div className="max-w-3xl">
          <p className="mb-5 text-[10px] font-bold tracking-[0.35em] text-[#D6AD45] sm:text-xs">
            WELCOME TO MELORA RESTAURANT
          </p>

          <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Where Every bite Bbecomes A{" "}
            <span className="text-[#D6AD45]">
              Beautiful Experience.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
            Experience exceptional flavors, carefully crafted dishes,
            and an atmosphere designed for unforgettable moments.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full bg-[#D6AD45] px-8 py-4 text-[10px] font-bold tracking-[0.18em] text-[#111111] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#f8b817]"
            >
              EXPLORE OUR MENU
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/5 px-8 py-4 text-[10px] font-bold tracking-[0.18em] text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D6AD45] hover:bg-[#D6AD45] hover:text-[#111111]"
            >
              BOOK A TABLE
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
        <span className="text-[9px] font-semibold tracking-[0.3em] text-white/60">
          Scrolls To Scroll
        </span>
        <div className="h-10 w-px bg-gradient-to-b from-[#d6ad45f4] to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
