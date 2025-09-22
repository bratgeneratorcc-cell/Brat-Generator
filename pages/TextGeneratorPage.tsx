import React, { useState } from 'react';
import GeneratorLayout from '../components/GeneratorLayout';
import { generateBratText } from '../services/geminiService';
import Loader from '../components/Loader';

const TextGeneratorPage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setResult('');
    try {
      const generatedText = await generateBratText(prompt);
      setResult(generatedText);
    } catch (error) {
      setResult('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopy = () => {
    navigator.clipboard.writeText(result);
  };

  return (
    <GeneratorLayout
      title="Brat Text Generator"
      description="Enter any text, phrase, or idea, and we'll give it that iconic brat attitude. Perfect for social media captions, comebacks, or just for fun."
    >
      <div className="space-y-6">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., 'I'm bored' or 'going to a party'"
          className="w-full h-28 p-3 bg-[#0a0a0a] border border-border-color rounded-md focus:ring-2 focus:ring-primary focus:outline-none transition-shadow"
          disabled={isLoading}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt.trim()}
          className="w-full bg-primary text-black font-bold py-3 px-4 rounded-md hover:bg-white disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors text-lg"
        >
          {isLoading ? <Loader /> : 'Generate Text'}
        </button>

        {result && (
          <div className="mt-6 bg-[#0a0a0a] border border-border-color p-4 rounded-md animate-[fadeIn_0.5s_ease-in-out]">
            <h3 className="text-lg font-semibold text-primary mb-2">Generated Brat Text:</h3>
            <div className="relative">
              <p className="text-text-main whitespace-pre-wrap pr-10">{result}</p>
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

export default TextGeneratorPage;
