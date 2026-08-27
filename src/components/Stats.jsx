const stats = [
  {
    value: "06",
    label: "Muscle Groups",
  },
  {
    value: "50+",
    label: "Exercises",
  },
  {
    value: "100+",
    label: "Training Sessions",
  },
  {
    value: "01",
    label: "Goal",
  },
];

const Stats = () => {
  return (
    <section className="py-20 px-6 lg:px-10 bg-[#0b0b0b] border-y border-white/10">

      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4">

        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`p-8 ${
              index !== stats.length - 1
                ? "border-r border-white/10"
                : ""
            }`}
          >

            <p className="text-5xl md:text-6xl font-black">
              {stat.value}
            </p>

            <p className="mt-3 text-xs uppercase tracking-[0.25em] text-gray-500">
              {stat.label}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Stats;