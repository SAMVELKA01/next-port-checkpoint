export default function Contact() {
  return (
    <section className="py-20 space-y-10">

      <h1 className="text-3xl font-bold">Contact</h1>

      <div className="max-w-xl bg-white/5 border border-white/10 p-8 rounded-2xl space-y-4">

        <input className="w-full p-3 bg-black border border-white/10 rounded-lg" placeholder="Nom" />
        <input className="w-full p-3 bg-black border border-white/10 rounded-lg" placeholder="Email" />
        <textarea className="w-full p-3 bg-black border border-white/10 rounded-lg" placeholder="Message" />

        <button className="w-full bg-blue-600 py-3 rounded-lg hover:bg-blue-700 transition">
          Envoyer
        </button>

      </div>

    </section>
  );
}