import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <section className="py-20 space-y-10">

      <h1 className="text-3xl font-bold">Mes projets</h1>

      <div className="grid md:grid-cols-3 gap-6">

        <ProjectCard
          title="BudGest"
          description="Application de gestion de budget avec dashboard, stats et authentification."
          image="/images/project1.png"
        />

        <ProjectCard
          title="Portfolio Next.js"
          description="Portfolio moderne avec Next.js et Tailwind CSS."
          image="/images/project1.png"
        />

        <ProjectCard
          title="API Auth Node.js"
          description="API sécurisée avec JWT, bcrypt et MongoDB."
          image="/images/project1.png"
        />

      </div>
    </section>
  );
}