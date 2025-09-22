import React, { useState } from 'react';
import GeneratorLayout from '../components/GeneratorLayout';
import { generateImage, generateBratText } from '../services/geminiService';
import Loader from '../components/Loader';

const MemeGeneratorPage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setImageUrl('');
    setCaption('');
    setError('');
    try {
      const imagePrompt = `A high-quality, funny meme image of: ${prompt}. Clean background, vibrant colors.`;
      const captionPrompt = `Write a short, witty, brat-style meme caption for an image about: ${prompt}. Under 10 words.`;
      
      const [generatedImageUrl, generatedCaption] = await Promise.all([
        generateImage(imagePrompt, '1:1'),
        generateBratText(captionPrompt)
      ]);
      
      setImageUrl(generatedImageUrl);
      setCaption(generatedCaption);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <GeneratorLayout
      title="Brat Meme Generator"
      description="Turn your wildest ideas into brat-style memes. Just describe a scene and our AI will generate both the image and a witty caption."
    >
      <div className="space-y-6">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., 'a cat wearing sunglasses', 'someone spilling tea'"
          className="w-full p-3 bg-[#0a0a0a] border border-border-color rounded-md focus:ring-2 focus:ring-primary focus:outline-none transition-shadow"
          disabled={isLoading}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt.trim()}
          className="w-full bg-primary text-black font-bold py-3 px-4 rounded-md hover:bg-white disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors text-lg"
        >
          {isLoading ? <Loader /> : 'Generate Meme'}
        </button>

        {isLoading && <p className="text-center text-primary">Generating your masterpiece... this might take a moment.</p>}

        {error && <p className="text-center text-red-500">{error}</p>}
        
        {imageUrl && caption && (
          <div className="mt-6 bg-[#0a0a0a] border border-border-color p-4 rounded-md animate-[fadeIn_0.5s_ease-in-out] text-center">
            <h3 className="text-lg font-semibold text-primary mb-4">Your Brat Meme:</h3>
            <p className="text-xl font-bold mb-4 h-14 flex items-center justify-center">"{caption}"</p>
            <img src={imageUrl} alt={prompt} className="max-w-full mx-auto rounded-lg border-2 border-primary shadow-primary" />
          </div>
        )}
      </div>
    </GeneratorLayout>
  );
};

export default MemeGeneratorPage;
