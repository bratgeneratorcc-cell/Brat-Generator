import React from 'react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const menuItems = [
    { name: 'Home', url: '/' },
    { name: 'Lyric Generator', url: '/brat-lyric-generator' },
    { name: 'Meme Generator', url: '/brat-meme-generator' },
    { name: 'Album Cover Generator', url: '/brat-album-cover-generator' },
  ];

  const activeLinkStyle = {
    color: '#66ff66',
    textShadow: '0 0 8px rgba(102, 255, 102, 0.7)',
  };

  return (
    <header className="sticky top-0 bg-black/80 backdrop-blur-sm z-10 border-b border-border-color">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-2xl font-bold tracking-wider text-primary" style={({ isActive }) => isActive ? {} : {color: '#ffffff'}}>
              Brat Generator
            </NavLink>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {menuItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.url}
                  className="text-text-main hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  style={({ isActive }) => isActive ? activeLinkStyle : {}}
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
