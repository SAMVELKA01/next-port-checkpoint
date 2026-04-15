import Image from "next/image";

export default function Hero() {
  return (
    <section className="text-center py-20 space-y-6">

      <Image
        src="/images/profile.jpg"
        alt="Samuel"
        width={140}
        height={140}
        className="rounded-full mx-auto border border-blue-500 shadow-lg"
      />

      <h1 className="text-5xl font-bold">
        Salut, je suis <span className="text-blue-400">Samuel</span>
      </h1>

      <p className="text-gray-400 max-w-xl mx-auto">
        Développeur Fullstack passionné. Je crée des interfaces modernes,
        des APIs robustes et des expériences utilisateur fluides.
      </p>

      <div className="flex justify-center gap-4">
        <a className="bg-blue-600 px-6 py-3 rounded-xl hover:scale-105 transition">
          Voir mes projets
        </a>
        <a className="border border-white/20 px-6 py-3 rounded-xl hover:bg-white/10 transition">
          Me contacter
        </a>
      </div>
    </section>
  );
}