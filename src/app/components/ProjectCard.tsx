import React from 'react';
import { CodeBracketIcon, EyeIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

interface ProjectCardProps {
imgUrl: string;
title: string;
description: string;
gitUrl: string;
previewUrl: string;
technologies: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({
imgUrl,
title,
description,
gitUrl,
previewUrl,
technologies
}) => {
return ( <div className="bg-[#181818] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">


  <div
    className="h-52 md:h-64 relative group"
    style={{
      background: `url(${imgUrl})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >

    <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-0 hidden group-hover:flex group-hover:bg-opacity-70 transition-all duration-300 items-center justify-center">

      <Link
        href={gitUrl}
        target="_blank"
        className="h-14 w-14 mr-3 border-2 relative rounded-full border-white hover:bg-white hover:text-black transition-all"
      >
        <CodeBracketIcon className="h-8 w-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </Link>

      {previewUrl !== "" && (
        <Link
          href={previewUrl}
          target="_blank"
          className="h-14 w-14 border-2 relative rounded-full border-white hover:bg-white hover:text-black transition-all"
        >
          <EyeIcon className="h-8 w-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </Link>
      )}

    </div>

  </div>

  <div className="p-5">

    <h3 className="text-xl font-bold text-white mb-2">
      {title}
    </h3>

    <p className="text-gray-400 mb-4">
      {description}
    </p>

    <div className="flex flex-wrap gap-2 mb-4">
      {technologies.map((tech, index) => (
        <span
          key={index}
          className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full"
        >
          {tech}
        </span>
      ))}
    </div>

    <div className="flex gap-3">

      <Link
        href={gitUrl}
        target="_blank"
        className="bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-300 transition"
      >
        GitHub
      </Link>

      {previewUrl !== "" && (
        <Link
          href={previewUrl}
          target="_blank"
          className="border border-white text-white px-4 py-2 rounded-lg hover:bg-white hover:text-black transition"
        >
          Ver
        </Link>
      )}

    </div>

  </div>

</div>


);
};

export default ProjectCard;
