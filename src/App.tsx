import { useState, useEffect } from 'react';
import { Wheel } from './components/Wheel';
import { NameBox } from './components/NameBox';
import { AdSpace } from './components/AdSpace';
import { Navbar } from './components/Navbar';
import { FAQ } from './components/FAQ';

const DEFAULT_NAMES = [
  'Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry'
];

export default function App() {
  const [items, setItems] = useState<string[]>(DEFAULT_NAMES);
  const [results, setResults] = useState<string[]>([]);
  const [winner, setWinner] = useState<string | null>(null);

  const handleWinner = (w: string) => {
    setWinner(w);
    setResults((prev) => [...prev, w]);
    
    // Auto clear winner highlight after 5 seconds
    setTimeout(() => {
      setWinner(null);
    }, 5000);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans relative pb-10 bg-[#050010]">
      <Navbar />
      
      {/* Background glow effects */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="pt-8 pb-4 flex flex-col items-center relative z-10">
        <h1 className="text-6xl md:text-8xl font-display text-yellow-400 tracking-wider text-center drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)]" style={{ textShadow: '0 0 20px rgba(252, 227, 0, 0.6), 2px 2px 0px #000, -2px -2px 0px #000, 2px -2px 0px #000, -2px 2px 0px #000' }}>
          Name Whirl
        </h1>
        <p className="text-neutral-400 mt-2 font-medium tracking-wide">The Neon Spinning Wheel</p>
      </header>

      {/* Top Center Ad Space */}
      <div className="container mx-auto px-4 mb-8 flex justify-center relative z-10">
        <AdSpace className="w-full max-w-3xl h-24" />
      </div>

      {/* Main Layout Grid */}
      <main className="container mx-auto px-4 flex-1 flex flex-col xl:flex-row gap-8 relative z-10">
        
        {/* Left Ad Sidebar */}
        <div className="hidden xl:block w-64 shrink-0">
          <AdSpace className="w-full h-[600px] sticky top-8" />
        </div>

        {/* Center Content: Wheel on top, Name Box below */}
        <div className="flex-1 flex flex-col gap-8 items-center justify-start w-full max-w-3xl mx-auto">
          
          {/* Wheel Area (Moved to top) */}
          <div className="w-full flex flex-col items-center justify-center min-w-[300px] relative">
            {winner && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-black/90 px-12 py-8 rounded-3xl border-4 border-yellow-400 shadow-[0_0_50px_rgba(252,227,0,0.8)] animate-in fade-in zoom-in duration-300 flex flex-col items-center">
                <h2 className="text-5xl font-display text-white mb-2 text-center">We have a winner!</h2>
                <div className="text-6xl font-display text-yellow-400 text-center uppercase tracking-widest">{winner}</div>
              </div>
            )}
            <Wheel items={items} onWinner={handleWinner} />
            
            {/* Center Bottom Ad Space under wheel */}
            <div className="w-full max-w-lg mt-12">
              <AdSpace className="w-full h-32" />
            </div>
          </div>

          {/* Name Box (Moved under the wheel) */}
          <div className="w-full">
            <NameBox 
              items={items} 
              setItems={setItems} 
              results={results} 
              clearResults={() => setResults([])} 
            />
          </div>

        </div>
        
        {/* Right Ad Sidebar (Optional, but gives balance) */}
        <div className="hidden xl:block w-64 shrink-0">
          <AdSpace className="w-full h-[600px] sticky top-8" />
        </div>
      </main>
      
      <div className="bg-[#0a0014]/80 border-t border-[#330066] mt-20 relative z-10 w-full">
        <FAQ />
      </div>
    </div>
  );
}
