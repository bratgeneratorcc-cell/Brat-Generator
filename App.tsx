import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import TextGeneratorPage from './pages/TextGeneratorPage';
import LyricGeneratorPage from './pages/LyricGeneratorPage';
import MemeGeneratorPage from './pages/MemeGeneratorPage';
import AlbumCoverGeneratorPage from './pages/AlbumCoverGeneratorPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="bg-background text-text-main min-h-screen font-sans flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/text-generator" element={<TextGeneratorPage />} />
            <Route path="/brat-lyric-generator" element={<LyricGeneratorPage />} />
            <Route path="/brat-meme-generator" element={<MemeGeneratorPage />} />
            <Route path="/brat-album-cover-generator" element={<AlbumCoverGeneratorPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
