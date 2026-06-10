"use client";
import React, { useState } from 'react';
import Image from 'next/image';

const About: React.FC = () => {
const [tab, setTab] = useState<string>("Habilidades");


const renderContent = () => {
    switch (tab) {

        case "Habilidades":
            return (
                <div className="p-6 bg-gray-800 rounded-lg shadow-lg mt-4">

                    <h3 className="text-2xl font-semibold mb-6">
                        Tecnologías y Herramientas
                    </h3>

                    <div className="grid md:grid-cols-3 gap-6">

                        <div>
                            <h4 className="text-blue-400 font-bold text-lg mb-3">
                                Backend
                            </h4>

                            <ul className="space-y-2">
                                <li>✓ Java</li>
                                <li>✓ Spring Boot</li>
                                <li>✓ REST APIs</li>
                                <li>✓ PostgreSQL</li>
                                <li>✓ MySQL</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-blue-400 font-bold text-lg mb-3">
                                Frontend
                            </h4>

                            <ul className="space-y-2">
                                <li>✓ React</li>
                                <li>✓ Next.js</li>
                                <li>✓ TypeScript</li>
                                <li>✓ JavaScript</li>
                                <li>✓ HTML / CSS</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-blue-400 font-bold text-lg mb-3">
                                Herramientas
                            </h4>

                            <ul className="space-y-2">
                                <li>✓ Git</li>
                                <li>✓ GitHub</li>
                                <li>✓ Postman</li>
                                <li>✓ Docker (aprendiendo)</li>
                                <li>✓ Redes y Soporte Técnico</li>
                            </ul>
                        </div>

                    </div>

                </div>
            );

        case "Educacion":
            return (
                <div className="p-4 bg-gray-800 rounded-lg shadow-lg mt-4">

                    <h3 className="text-2xl font-semibold mb-4">
                        Educación
                    </h3>

                    <ul className="list-disc pl-5">

                        <li className="mb-4">
                            Bachiller en Ciencias y Letras
                            <br />
                            Colegio Doctor Rodolfo Robles
                        </li>

                        <li className="mb-4">
                            Ingeniería en Informática y Sistemas
                            <br />
                            Universidad Rafael Landívar
                            <br />
                            Cierre de cursos
                        </li>

                        <li>
                            Formación autodidacta en:
                            <br />
                            Java, Spring Boot, React, Next.js, SQL y APIs REST
                        </li>

                    </ul>

                </div>
            );

        default:
            return null;
    }
};

return (
    <section id="about" className="text-white">

        <div className="md:flex md:items-center md:space-x-8 py-8 px-4 sm:py-16 xl:px-16">

            <div className="md:w-1/2 mb-8 md:mb-0">

                <Image
                    src="/images/about-image.png"
                    alt="about-image"
                    width={600}
                    height={600}
                    className="rounded-lg"
                />

            </div>

            <div className="md:w-1/2">

                <h2 className="text-4xl font-bold mb-4">
                    Sobre mí
                </h2>

                <p className="text-base md:text-lg mb-4 text-justify">
                    Soy estudiante de Ingeniería en Informática y Sistemas con
                    cierre de cursos y experiencia en soporte técnico, redes y
                    desarrollo de software.

                    Cuento con más de 4 años trabajando en el área tecnológica,
                    participando en tareas de soporte, infraestructura y
                    resolución de problemas técnicos.

                    Paralelamente, he desarrollado proyectos web utilizando
                    Java, Spring Boot, React, Next.js y bases de datos SQL.

                    Disfruto aprender nuevas tecnologías, enfrentar retos
                    técnicos y crear soluciones que aporten valor a los usuarios
                    y a las organizaciones.
                </p>

                <div className="flex flex-row mt-8">

                    <span
                        onClick={() => setTab("Habilidades")}
                        className={`mr-3 font-semibold hover:text-white cursor-pointer ${
                            tab === "Habilidades"
                                ? "text-white border-b-2 border-blue-600"
                                : "text-[#ADB7BE]"
                        }`}
                    >
                        Tecnologías
                    </span>

                    <span
                        onClick={() => setTab("Educacion")}
                        className={`mr-3 font-semibold hover:text-white cursor-pointer ${
                            tab === "Educacion"
                                ? "text-white border-b-2 border-blue-600"
                                : "text-[#ADB7BE]"
                        }`}
                    >
                        Educación
                    </span>

                </div>

                <div className="mt-4">
                    {renderContent()}
                </div>

            </div>

        </div>

    </section>
);


};

export default About;
