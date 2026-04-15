export default function Skills() {
  return (
    <section className="py-20 space-y-10">

      <h1 className="text-3xl font-bold">Compétences</h1>

      <div className="grid md:grid-cols-3 gap-4">

        {[
          "React",
          "Next.js",
          "Node.js",
          "Express",
          "MongoDB",
          "TypeScript",
          "Tailwind CSS",
          "Git",
          "API REST",
        ].map((skill) => (
          <div
            key={skill}
            className="bg-white/5 border border-white/10 p-4 rounded-xl text-center hover:bg-white/10 transition"
          >
            {skill}
          </div>
        ))}

      </div>
    </section>
  );
}