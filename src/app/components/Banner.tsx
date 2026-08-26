import React from "react";
import Image from "next/image";
import {
FaEnvelope,
FaPhone,
FaGithub,
FaLinkedin
} from "react-icons/fa";

const Banner: React.FC = () => {
return ( <section> <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-4">


    <div className="col-span-7 place-self-center text-center sm:text-left">

      <p className="text-blue-400 text-lg mb-2">
        Desarrollador de Software
      </p>

      <h1 className="text-white mb-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold">
        Marco de León
      </h1>

      <div className="flex flex-wrap gap-2 mb-6 justify-center sm:justify-start max-w-md">

  <span className="bg-blue-700 text-white px-3 py-1 rounded-full text-sm font-medium">
    Java
  </span>

  <span className="bg-green-700 text-white px-3 py-1 rounded-full text-sm font-medium">
    Spring Boot
  </span>

  <span className="bg-cyan-700 text-white px-3 py-1 rounded-full text-sm font-medium">
    React
  </span>

  <span className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm font-medium">
    Next.js
  </span>

  <span className="bg-purple-700 text-white px-3 py-1 rounded-full text-sm font-medium">
    PostgreSQL
  </span>

  <span className="bg-sky-700 text-white px-3 py-1 rounded-full text-sm font-medium">
    Docker
  </span>

</div>

      <p className="text-gray-400 text-lg mb-6 max-w-2xl">
 Ingeniero en Informática y Sistemas con más de 4 años de experiencia en soporte técnico, redes e infraestructura. 
 Con experiencia en desarrollo backend, APIs REST y aplicaciones web modernas utilizando tecnologías como Java, Spring Boot, React y Next.js. 
 Orientado a la resolución de problemas, el aprendizaje continuo y el desarrollo de soluciones tecnológicas eficientes.

      </p>

      <div className="space-y-2 mb-6">

        <div className="flex items-center justify-center sm:justify-start gap-2">
          <FaEnvelope className="text-blue-500" />
          <span className="text-white">
            marcodeleon2002@gmail.com
          </span>
        </div>

        <div className="flex items-center justify-center sm:justify-start gap-2">
          <FaPhone className="text-blue-500" />
          <span className="text-white">
            3576 4647
          </span>
        </div>

      </div>

      <div className="flex flex-wrap gap-3 justify-center sm:justify-start mb-4">

        <a
          href="https://github.com/MarcoJav15"
          target="_blank"
          rel="noopener noreferrer"
          className="
          flex items-center gap-2
          px-5 py-3
          rounded-xl
          bg-gradient-to-r from-[#1e293b] to-[#0f172a]
          border border-slate-700
          text-white
          shadow-lg
          hover:scale-105
          hover:border-blue-500
          hover:shadow-blue-500/30
          hover:-translate-y-1
          transition-all duration-300
          "
        >
          <FaGithub />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/marco-de-le%C3%B3n-7a4a4030a/"
          target="_blank"
          rel="noopener noreferrer"
          className="
          flex items-center gap-2
          px-5 py-3
          rounded-xl
          bg-gradient-to-r from-blue-700 to-blue-500
          text-white
          shadow-lg
          hover:scale-105
          hover:shadow-blue-500/40
          hover:-translate-y-1
          transition-all duration-300
          "
        >
          <FaLinkedin />
          LinkedIn
        </a>

      </div>

      <div className="mb-8 text-gray-400 text-sm">

        <p>📍 Guatemala</p>

      </div>

      <div className="flex flex-col sm:flex-row gap-4">

        <a
          href="#projects"
          className="
          px-6 py-3
          rounded-full
          bg-white
          hover:bg-slate-200
          hover:scale-105
          text-black
          transition-all duration-300
          "
        >
          Ver proyectos
        </a>

        <a
          href="/images/CV-Marco de León.pdf"
          download
          className="
          px-6 py-3
          rounded-full
          border border-white
          hover:bg-slate-800
          hover:scale-105
          text-white
          transition-all duration-300
          "
        >
          Descargar CV
        </a>

      </div>

    </div>

    <div className="col-span-5 place-self-center mt-4 lg:mt-0 flex justify-center">

  <div className="relative group">


<div
  className="
  absolute
  -inset-1
  rounded-full
  bg-gradient-to-r
  from-blue-600
  via-cyan-500
  to-blue-700
  blur-md
  opacity-70
  group-hover:opacity-100
  transition-all
  duration-500
  "
/>

<div className="relative">

  <Image
    src="/images/Me-v2.png"
    alt="Marco de León"
    width={500}
    height={500}
    className="
    rounded-full
    object-cover
    border-4
    border-[#121212]
    shadow-2xl
    transition-all
    duration-500
    group-hover:scale-105
    "
  />

</div>


  </div>

</div>


  </div>
</section>


);
};

export default Banner;
