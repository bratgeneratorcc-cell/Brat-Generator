import React from 'react';
import ToolCard from '../components/ToolCard';

// Dummy icons - in a real app, these would be proper SVG components
const TextIcon = () => <span>🔠</span>;
const MusicIcon = () => <span>🎵</span>;
const MemeIcon = () => <span>😂</span>;
const AlbumIcon = () => <span>💿</span>;

const tools = [
  {
    name: 'Brat Text Generator',
    description: 'Create brat-inspired text instantly for captions, memes, and lyrics. Fun, creative, and easy to use.',
    tool_type: 'text',
    cta: 'Generate Text',
    url: '/text-generator',
    icon: <TextIcon />,
  },
  {
    name: 'Brat Lyric Generator',
    description: 'Generate brat-inspired lyrics with just one click. Fun, creative, and customizable.',
    tool_type: 'lyric',
    cta: 'Generate Lyrics',
    url: '/brat-lyric-generator',
    icon: <MusicIcon />,
  },
  {
    name: 'Brat Meme Generator',
    description: 'Turn brat-inspired ideas into viral memes effortlessly. Quick, fun, and creative.',
    tool_type: 'meme',
    cta: 'Generate Meme',
    url: '/brat-meme-generator',
    icon: <MemeIcon />,
  },
  {
    name: 'Brat Album Cover Generator',
    description: 'Design brat-style album covers in seconds with our AI-powered generator.',
    tool_type: 'album',
    cta: 'Generate Album Cover',
    url: '/brat-album-cover-generator',
    icon: <AlbumIcon />,
  },
];

const faqs = [
  {
    q: 'What is Brat Generator?',
    a: 'Brat Generator is an AI-powered tool that creates brat-style text, lyrics, memes, and album covers instantly.',
  },
  {
    q: 'Is Brat Generator free to use?',
    a: 'Yes, you can use the Brat Generator tools online for free.',
  },
  {
    q: 'Do I need to install anything?',
    a: 'No, Brat Generator works directly in your browser with no installation required.',
  },
];

const HomePage: React.FC = () => {
  return (
    <div className="space-y-20">
      <section className="text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tighter">
          Brat Generator
        </h1>
        <h2 className="text-2xl md:text-4xl font-bold mb-6 text-primary" style={{textShadow: '0 0 10px rgba(102, 255, 102, 0.5)'}}>
            Create Brat-Style Content Instantly
        </h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-300">
          The ultimate AI platform for brat-inspired text, catchy lyrics, hilarious memes, and stylish album covers. Unleash your creativity—fast, fun, and effortlessly.
        </p>
      </section>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool) => (
            <ToolCard key={tool.name} {...tool} />
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 text-center">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-primary">How It Works</h3>
            <ol className="text-left space-y-2 list-decimal list-inside text-gray-300">
                <li>Enter your text, keyword, or idea.</li>
                <li>Click on the generate button.</li>
                <li>Copy or customize your brat-style result.</li>
            </ol>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4 text-primary">User Approved</h3>
            <div className="space-y-4">
                <blockquote className="bg-card-bg p-4 rounded-lg border border-border-color">
                    <p className="italic">"Super easy and fun! I made brat captions for my socials in seconds."</p>
                    <footer className="text-right text-sm text-gray-400 mt-2">- Anna K. ⭐⭐⭐⭐⭐</footer>
                </blockquote>
                 <blockquote className="bg-card-bg p-4 rounded-lg border border-border-color">
                    <p className="italic">"Perfect for memes and TikTok content. Love it!"</p>
                    <footer className="text-right text-sm text-gray-400 mt-2">- Mike R. ⭐⭐⭐⭐⭐</footer>
                </blockquote>
            </div>
          </div>
      </section>
      
      <section className="max-w-4xl mx-auto">
        <h3 className="text-3xl font-bold mb-6 text-center text-primary">FAQs</h3>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-card-bg p-4 rounded-lg border border-border-color">
              <p className="font-bold text-lg text-text-main">{faq.q}</p>
              <p className="text-gray-300 mt-1">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default HomePage;
