import React from 'react';
import ProjectCard from './ProjectCard';

interface ProjectData {
id: number;
title: string;
description: string;
image: string;
gitUrl: string;
previewUrl: string;
technologies: string[];
}

const projectsData: ProjectData[] = [
{
id: 1,
title: "Sistema de Grupos para Mundial",
description:
"Aplicación web para generación automática de grupos y simulación de torneos deportivos.",
image: "/images/projects/mundial.png",
gitUrl: "https://github.com/MarcoJav15/Frontend-Mundial",
previewUrl: "https://frontend-mundial.vercel.app/",
technologies: ["Express", "VanillaJS", "PostgreSQL"]
},

{
  id: 2,
  title: "Sistema de Gestión Hotelera",
  description:
    "Backend desarrollado para administración de habitaciones, reservas y clientes.",
  image: "/images/projects/hotel.png",
  gitUrl: "https://github.com/emilioxmedina/Hotel-App-Backend",
  previewUrl: "",
  technologies: ["NestJS", "NextJS", "PostgreSQL"]
},

{
id: 3,
title: "Portafolio Profesional",
description:
"Portafolio personal desarrollado con Next.js, TypeScript y Tailwind CSS.",
image: "/images/projects/portafolio.png",
gitUrl: "https://github.com/MarcoJav15/frontend-portafolio",
previewUrl: "https://frontend-portafolio-xi.vercel.app/",
technologies: ["Next.js", "TypeScript", "Tailwind"]
}
];


function ProjectSection() {
return ( <section id="projects" className="mt-16">


  <h2 className="text-4xl font-bold mb-4 text-white">
    Mis Proyectos
  </h2>

  <p className="text-gray-400 mb-8 max-w-3xl">
    Algunos de los proyectos que he desarrollado utilizando tecnologías modernas
    de frontend, backend y bases de datos.
  </p>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {projectsData.map((project) => (
      <ProjectCard
        key={project.id}
        title={project.title}
        description={project.description}
        imgUrl={project.image}
        gitUrl={project.gitUrl}
        previewUrl={project.previewUrl}
        technologies={project.technologies}
      />
    ))}
  </div>

</section>


);
}

export default ProjectSection;
