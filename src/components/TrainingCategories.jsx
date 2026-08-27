import TrainingCard from "./TrainingCard";

const categories = [
  {
    name: "CHEST",
    number: "01",
    image: "/images/chest.jpg",
    description: "Build thickness and upper chest detail.",
  },
  {
    name: "BACK",
    number: "02",
    image: "/images/back.jpg",
    description: "Develop width, thickness and density.",
  },
  {
    name: "SHOULDERS",
    number: "03",
    image: "/images/shoulders.jpg",
    description: "Create powerful round delts.",
  },
  {
    name: "BICEPS",
    number: "04",
    image: "/images/biceps.jpg",
    description: "Build peak, size and definition.",
  },
  {
    name: "TRICEPS",
    number: "05",
    image: "/images/triceps.jpg",
    description: "Add serious arm thickness.",
  },
  {
    name: "LEGS",
    number: "06",
    image: "/images/legs.jpg",
    description: "Build complete lower-body development.",
  },
];

const TrainingCategories = () => {
  return (
    <section
      id="training"
      className="py-28 px-6 lg:px-10 bg-[#0b0b0b]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">

          <div>
            <p className="text-red-500 text-sm font-bold tracking-[0.3em] mb-4">
              TRAINING SPLIT
            </p>

            <h2 className="text-5xl md:text-7xl font-black uppercase leading-none">
              Choose
              <br />
              <span className="text-gray-500">Your Weapon.</span>
            </h2>
          </div>

          <p className="text-gray-400 max-w-md leading-relaxed">
            Select a muscle group and explore the exercises, training
            techniques and movements used to build it.
          </p>

        </div>

        {/* Cards */}
        <div
          id="workouts"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {categories.map((category) => (
            <TrainingCard
              key={category.name}
              {...category}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrainingCategories;