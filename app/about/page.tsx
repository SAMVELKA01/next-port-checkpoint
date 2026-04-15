export default function About() {
  return (
    <section className="py-20 space-y-10">

      <h1 className="text-3xl font-bold">À propos de moi</h1>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
          <h2 className="text-xl font-semibold mb-2">Qui je suis</h2>
          <p className="text-gray-400">
            Étudiant en Licence 2 ISN, passionné par le développement web.
            J’aime transformer des idées en applications concrètes.
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
          <h2 className="text-xl font-semibold mb-2">Objectif</h2>
          <p className="text-gray-400">
            Devenir développeur fullstack senior et construire des SaaS utiles à grande échelle.
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
          <h2 className="text-xl font-semibold mb-2">Ce que j’aime</h2>
          <p className="text-gray-400">
            React, UI/UX moderne, backend propre, APIs, performance web.
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
          <h2 className="text-xl font-semibold mb-2">Ma vision</h2>
          <p className="text-gray-400">
            Créer des produits qui résolvent de vrais problèmes.
          </p>
        </div>

      </div>
    </section>
  );
}