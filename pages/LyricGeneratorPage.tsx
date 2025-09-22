import React, { useState } from 'react';
import GeneratorLayout from '../components/GeneratorLayout';
import { generateBratLyrics } from '../services/geminiService';
import Loader from '../components/Loader';

const LyricGeneratorPage: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    setLyrics('');
    try {
      const generatedLyrics = await generateBratLyrics(topic);
      setLyrics(generatedLyrics);
    } catch (error) {
      setLyrics('An error occurred while writing your hit song. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopy = () => {
    navigator.clipboard.writeText(lyrics);
  };

  return (
    <GeneratorLayout
      title="Brat Lyric Generator"
      description="Generate brat-inspired lyrics instantly. Perfect for parody songs, captions, or creative projects. Just enter a theme or keyword to get started."
    >
      <div className="space-y-6">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter a theme, e.g., 'getting ready', 'summer nights'"
          className="w-full p-3 bg-[#0a0a0a] border border-border-color rounded-md focus:ring-2 focus:ring-primary focus:outline-none transition-shadow"
          disabled={isLoading}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading || !topic.trim()}
          className="w-full bg-primary text-black font-bold py-3 px-4 rounded-md hover:bg-white disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors text-lg"
        >
          {isLoading ? <Loader /> : 'Generate Lyrics'}
        </button>

        {lyrics && (
          <div className="mt-6 bg-[#0a0a0a] border border-border-color p-4 rounded-md animate-[fadeIn_0.5s_ease-in-out]">
            <h3 className="text-lg font-semibold text-primary mb-2">Generated Lyrics:</h3>
             <div className="relative">
              <p className="text-text-main whitespace-pre-wrap pr-10">{lyrics}</p>
               <button
                onClick={handleCopy}
                className="absolute top-0 right-0 p-1 text-gray-400 hover:text-primary"
                title="Copy to clipboard"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </GeneratorLayout>
  );
};

export default LyricGeneratorPage;
