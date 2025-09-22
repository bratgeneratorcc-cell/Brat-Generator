import React from 'react';

interface GeneratorLayoutProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

const GeneratorLayout: React.FC<GeneratorLayoutProps> = ({ title, description, children }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
          <span className="text-primary">{title}</span>
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">{description}</p>
      </div>
      <div className="bg-card-bg border border-border-color rounded-xl shadow-lg p-6 sm:p-8">
        {children}
      </div>
    </div>
  );
};

export default GeneratorLayout;
