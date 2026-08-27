import { ArrowUpRight } from "lucide-react";

const TrainingCard = ({
  name,
  number,
  image,
  description,
}) => {
  return (
    <a
      href={`/training/${name.toLowerCase()}`}
      className="group relative h-[430px] overflow-hidden bg-neutral-900"
    >

      {/* Image */}
      <img
        src={image}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

      {/* Number */}
      <span className="absolute top-6 right-6 text-white/40 font-bold">
        {number}
      </span>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-7">

        <div className="flex items-end justify-between">

          <div>

            <h3 className="text-4xl font-black tracking-tight">
              {name}
            </h3>

            <p className="text-gray-300 text-sm mt-2 max-w-xs">
              {description}
            </p>

          </div>

          <div className="w-12 h-12 border border-white/30 flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 transition">
            <ArrowUpRight size={20} />
          </div>

        </div>

      </div>
    </a>
  );
};

export default TrainingCard;