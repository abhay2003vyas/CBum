const Philosophy = () => {
  return (
    <section
      id="philosophy"
      className="py-32 px-6 lg:px-10 bg-white text-black"
    >
      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-16">

          <div>

            <p className="text-red-600 text-sm font-bold tracking-[0.3em] mb-5">
              THE MINDSET
            </p>

            <h2 className="text-6xl md:text-8xl font-black uppercase leading-[0.85]">
              Don't
              <br />
              <span className="text-gray-400">
                Chase.
              </span>
              <br />
              Build.
            </h2>

          </div>

          <div className="flex items-end">

            <div className="max-w-xl">

              <p className="text-xl md:text-2xl font-medium leading-relaxed">
                Training isn't about destroying yourself every session.
                It's about showing up, executing every movement properly
                and becoming stronger over time.
              </p>

              <div className="mt-10 h-px bg-black/20" />

              <p className="mt-6 text-sm text-gray-500 uppercase tracking-widest">
                DISCIPLINE OVER MOTIVATION
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Philosophy;