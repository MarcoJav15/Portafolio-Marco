const Experience = () => {
return ( <section className="mt-20" id="experience">

  <h2 className="text-4xl font-bold text-white mb-8">
    Experiencia Profesional
  </h2>

  <div className="bg-[#181818] border border-slate-800 rounded-xl p-8">

    <div className="mb-6">
      <h3 className="text-2xl font-bold text-white">
        Técnico en Soporte y Redes - Universidada Rafael Landívar
      </h3>

      <p className="text-blue-400 mt-1">
        Enero 2022 - Noviembre 2025
      </p>
    </div>

    <p className="text-gray-400 mb-6">
      Más de 4 años de experiencia brindando soporte técnico,
      administración de infraestructura tecnológica y resolución
      de incidencias para usuarios y organizaciones.
    </p>

    <div className="grid md:grid-cols-2 gap-4">

      <div className="bg-[#1f2937] rounded-lg p-4 text-white border border-slate-700">
        ✓ Soporte técnico a usuarios
      </div>

      <div className="bg-[#1f2937] rounded-lg p-4 text-white border border-slate-700">
        ✓ Administración de redes
      </div>

      <div className="bg-[#1f2937] rounded-lg p-4 text-white border border-slate-700">
        ✓ Mantenimiento preventivo y correctivo
      </div>

      <div className="bg-[#1f2937] rounded-lg p-4 text-white border border-slate-700">
        ✓ Resolución de incidencias
      </div>

      <div className="bg-[#1f2937] rounded-lg p-4 text-white border border-slate-700">
        ✓ Configuración de equipos
      </div>

      <div className="bg-[#1f2937] rounded-lg p-4 text-white border border-slate-700">
        ✓ Administración tecnológica
      </div>

    </div>

  </div>

</section>


);
};

export default Experience;
