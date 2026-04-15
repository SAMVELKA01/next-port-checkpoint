import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="space-y-24">
      <Hero />

      {/* Quick intro */}
      <section className="text-center max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Ce que je fais</h2>
        <p className="text-gray-400">
          Je construis des applications web modernes avec React, Next.js et Node.js.
          Je suis passionné par les interfaces propres, les systèmes scalables et les produits SaaS.
        </p>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          ["+10", "Projets"],
          ["2 ans", "Apprentissage"],
          ["React", "Frontend"],
          ["Node.js", "Backend"],
        ].map(([value, label]) => (
          <div key={label} className="bg-white/5 p-6 rounded-xl border border-white/10 text-center">
            <h3 className="text-2xl font-bold text-blue-400">{value}</h3>
            <p className="text-gray-400">{label}</p>
          </div>
        ))}
      </section>
    </div>
  );
}