import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background border-t border-border-color mt-12">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-400">
        <div className="flex justify-center space-x-6 mb-4">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/brat-lyric-generator" className="hover:text-primary transition-colors">Lyrics</Link>
            <Link to="/brat-meme-generator" className="hover:text-primary transition-colors">Memes</Link>
            <Link to="/brat-album-cover-generator" className="hover:text-primary transition-colors">Album Covers</Link>
        </div>
        <p>&copy; {new Date().getFullYear()} Brat Generator. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
