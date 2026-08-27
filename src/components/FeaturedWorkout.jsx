import { Play, ArrowRight } from "lucide-react";

const FeaturedWorkout = () => {
  return (
    <section className="py-28 px-6 lg:px-10 bg-[#080808]">

      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Video */}
          <div className="relative aspect-video overflow-hidden group">

            <img
              src="/images/featured-workout.jpg"
              alt="Featured workout"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-700"
            />

            <div className="absolute inset-0 bg-black/30" />

            <button className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-white text-black flex items-center justify-center hover:bg-red-600 hover:text-white transition">
              <Play fill="currentColor" />
            </button>

            <div className="absolute bottom-5 left-5">
              <span className="text-xs tracking-[0.3em] font-bold">
                FEATURED SESSION
              </span>
            </div>

          </div>

          {/* Content */}
          <div>

            <p className="text-red-500 text-sm font-bold tracking-[0.3em] mb-5">
              TRAINING SESSION
            </p>

            <h2 className="text-5xl md:text-6xl font-black uppercase leading-none">
              Train With
              <br />
              <span className="text-gray-500">
                Intent.
              </span>
            </h2>

            <p className="text-gray-400 mt-7 leading-relaxed max-w-lg">
              Every movement has a purpose. Every set should have intention.
              Follow structured sessions designed around progressive overload,
              execution and consistency.
            </p>

            <button className="mt-8 flex items-center gap-3 font-bold group">
              WATCH SESSION

              <ArrowRight
                size={18}
                className="group-hover:translate-x-2 transition"
              />
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default FeaturedWorkout;