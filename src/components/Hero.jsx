import { ArrowDown, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Training"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-20">

        <div className="max-w-4xl">

          <p className="uppercase tracking-[0.5em] text-red-500 text-sm font-bold mb-6">
            Train With Purpose
          </p>

          <h1 className="text-6xl md:text-8xl lg:text-[110px] leading-[0.85] font-black uppercase tracking-tight">
            Built
            <br />
            <span className="text-transparent [-webkit-text-stroke:1px_white]">
              Different.
            </span>
          </h1>

          <p className="mt-8 text-gray-300 max-w-xl text-lg leading-relaxed">
            A structured bodybuilding training system inspired by discipline,
            consistency and intelligent training.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="#training"
              className="group bg-red-600 px-7 py-4 font-bold flex items-center gap-3 hover:bg-red-700 transition"
            >
              START TRAINING

              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition"
              />
            </a>

            <a
              href="#workouts"
              className="px-7 py-4 border border-white/30 font-bold hover:bg-white hover:text-black transition"
            >
              EXPLORE WORKOUTS
            </a>

          </div>

        </div>

      </div>

      {/* Scroll */}
      <div className="absolute bottom-8 left-6 lg:left-10 flex items-center gap-3 text-gray-400 text-xs tracking-widest">
        <ArrowDown size={15} />
        SCROLL TO TRAIN
      </div>

      {/* Side text */}
      <div className="hidden lg:block absolute right-10 bottom-16 rotate-90 origin-right">
        <span className="text-xs tracking-[0.5em] text-gray-500">
          DISCIPLINE • CONSISTENCY • PROGRESS
        </span>
      </div>

    </section>
  );
};

export default Hero;