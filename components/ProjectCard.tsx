interface Props {
  title: string;
  description: string;
  image: string;
}

export default function ProjectCard({ title, description, image }: Props) {
  return (
    <div className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:scale-[1.02] hover:border-blue-500 transition">

      <img
        src={image}
        alt={title}
        className="h-48 w-full object-cover group-hover:opacity-90"
      />

      <div className="p-5 space-y-2">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-gray-400 text-sm">{description}</p>

        <button className="text-blue-400 text-sm mt-2 hover:underline">
          Voir le projet →
        </button>
      </div>
    </div>
  );
}