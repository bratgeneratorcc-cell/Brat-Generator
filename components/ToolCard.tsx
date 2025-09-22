import React from 'react';
import { Link } from 'react-router-dom';

interface ToolCardProps {
  name: string;
  description: string;
  cta: string;
  url: string;
  icon: React.ReactNode;
}

const ToolCard: React.FC<ToolCardProps> = ({ name, description, cta, url, icon }) => {
  return (
    <Link to={url} className="block group">
      <div className="bg-card-bg border border-border-color rounded-lg p-6 h-full flex flex-col transform transition-all duration-300 hover:-translate-y-2 hover:shadow-primary hover:border-primary/50">
        <div className="flex-shrink-0 mb-4">
          <span className="text-primary text-4xl">{icon}</span>
        </div>
        <div className="flex-grow">
          <h3 className="text-xl font-bold mb-2 text-text-main">{name}</h3>
          <p className="text-gray-400 mb-4">{description}</p>
        </div>
        <div className="mt-auto">
          <span className="font-semibold text-primary group-hover:underline">
            {cta} &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ToolCard;
