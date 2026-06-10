import React from 'react';

interface SocialProps {
    twitter: string;
    github: string;
    facebook: string;
    linkedin: string;
    youtube: string;
    instagram: string;
}

const Social: React.FC<SocialProps> = ({ twitter, github, facebook, linkedin, youtube, instagram }) => {
    return (
        <div className="mt-20 text-center" id="contact">

    <h2 className="text-4xl font-bold text-white mb-3">
        Contáctame
    </h2>

    <p className="text-gray-400 mb-8">
        Puedes encontrarme en las siguientes plataformas
    </p>

    <div className="flex justify-center flex-wrap gap-4">

        <a href={github} target="_blank" rel="noopener noreferrer">
            <img
                src="/images/Github.png"
                alt="GitHub"
                className="w-14 md:w-16 lg:w-20 hover:scale-110 transition-all duration-300"
            />
        </a>

        <a href={linkedin} target="_blank" rel="noopener noreferrer">
            <img
                src="/images/Linkedin.png"
                alt="LinkedIn"
                className="w-14 md:w-16 lg:w-20 hover:scale-110 transition-all duration-300"
            />
        </a>

        <a href={facebook} target="_blank" rel="noopener noreferrer">
            <img
                src="/images/Facebook.png"
                alt="Facebook"
                className="w-14 md:w-16 lg:w-20 hover:scale-110 transition-all duration-300"
            />
        </a>

        <a href={instagram} target="_blank" rel="noopener noreferrer">
            <img
                src="/images/Instagram.png"
                alt="Instagram"
                className="w-14 md:w-16 lg:w-20 hover:scale-110 transition-all duration-300"
            />
        </a>

    </div>

    <div className="mt-8 text-gray-500 text-sm">
        © 2026 Marco de León · Desarrollador de Software
    </div>

</div>
    );
};

export default Social;
