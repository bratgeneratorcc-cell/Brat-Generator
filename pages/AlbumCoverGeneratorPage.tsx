import React, { useState } from 'react';
import GeneratorLayout from '../components/GeneratorLayout';
import { generateImage } from '../services/geminiService';
import Loader from '../components/Loader';

const AlbumCoverGeneratorPage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setImageUrl('');
    setError('');
    try {
      const albumPrompt = `Create a modern, brat-style album cover. The theme is '${prompt}'. It should be bold, edgy, and use a vibrant color palette with a clean, high-fashion aesthetic. Include abstract text-like elements but no readable words. Photographic style.`;
      const generatedImageUrl = await generateImage(albumPrompt, '1:1');
      setImageUrl(generatedImageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <GeneratorLayout
      title="Brat Album Cover Generator"
      description="Design a brat-style album cover in seconds. Enter your album name or theme and let our AI create the perfect cover art."
    >
      <div className="space-y-6">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter album name or theme, e.g., 'Summer Heartbreak'"
          className="w-full p-3 bg-[#0a0a0a] border border-border-color rounded-md focus:ring-2 focus:ring-primary focus:outline-none transition-shadow"
          disabled={isLoading}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt.trim()}
          className="w-full bg-primary text-black font-bold py-3 px-4 rounded-md hover:bg-white disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors text-lg"
        >
          {isLoading ? <Loader /> : 'Generate Album Cover'}
        </button>

        {isLoading && <p className="text-center text-primary">Generating your cover... this can take a moment.</p>}
        
        {error && <p className="text-center text-red-500">{error}</p>}

        {imageUrl && (
          <div className="mt-6 bg-[#0a0a0a] border border-border-color p-4 rounded-md animate-[fadeIn_0.5s_ease-in-out] text-center">
            <h3 className="text-lg font-semibold text-primary mb-4">Your Album Cover:</h3>
            <img src={imageUrl} alt={prompt} className="max-w-sm mx-auto rounded-lg border-2 border-primary shadow-primary-lg" />
            <a
              href={imageUrl}
              download={`${prompt.replace(/\s+/g, '_')}_cover.jpg`}
              className="mt-4 inline-block bg-primary text-black font-bold py-2 px-6 rounded-md hover:bg-white transition-colors"
            >
              Download Cover
            </a>
          </div>
        )}
      </div>
    </GeneratorLayout>
  );
};

export default AlbumCoverGeneratorPage;
