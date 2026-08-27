import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="relative py-32 px-6 lg:px-10 overflow-hidden">

      <div className="absolute inset-0 bg-red-600" />

      <div className="relative max-w-7xl mx-auto">

        <p className="text-black/60 font-bold tracking-[0.3em] text-sm mb-6">
          YOUR NEXT SET STARTS NOW
        </p>

        <h2 className="text-6xl md:text-8xl font-black uppercase leading-[0.85] max-w-4xl">
          Become
          <br />
          Relentless.
        </h2>

        <a
          href="#training"
          className="mt-10 inline-flex items-center gap-4 bg-black text-white px-8 py-5 font-bold group"
        >
          START TRAINING

          <ArrowRight
            className="group-hover:translate-x-2 transition"
          />
        </a>

      </div>

    </section>
  );
};

export default CTA;