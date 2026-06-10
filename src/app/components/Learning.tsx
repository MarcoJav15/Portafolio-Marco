const Learning = () => {
  const technologies = [
    {
      title: "Docker",
      description: "Contenedorización de aplicaciones y despliegues."
    },
    {
      title: "AWS",
      description: "Servicios cloud y fundamentos de infraestructura."
    },
    {
      title: "CI/CD",
      description: "Automatización de pruebas e implementación."
    },
    {
      title: "Microservicios",
      description: "Arquitecturas escalables y desacopladas."
    }
  ];

  return (
    <section className="mt-20">
      <h2 className="text-4xl font-bold text-white mb-8">
        Actualmente Aprendiendo
      </h2>

      <p className="text-gray-400 mb-8 max-w-3xl">
        Siempre busco mantenerme actualizado con tecnologías y buenas prácticas
        que me permitan desarrollar aplicaciones más escalables, modernas y eficientes.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {technologies.map((tech, index) => (
          <div
            key={index}
            className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-blue-500 transition-all duration-300"
          >
            <h3 className="text-xl font-bold text-blue-400 mb-3">
              {tech.title}
            </h3>

            <p className="text-gray-300 text-sm">
              {tech.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Learning;