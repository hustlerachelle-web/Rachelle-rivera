import React, { useState } from 'react';
import { Shuffle, SortAsc, Image as ImageIcon, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface NameBoxProps {
  items: string[];
  setItems: (items: string[]) => void;
  results: string[];
  clearResults: () => void;
}

export function NameBox({ items, setItems, results, clearResults }: NameBoxProps) {
  const [activeTab, setActiveTab] = useState<'entries' | 'results' | 'advanced'>('entries');
  const [text, setText] = useState(items.join('\n'));

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    // Only update items if we want live sync, or we can sync on blur.
    // Let's live sync, filtering out empty lines.
    const newItems = e.target.value.split('\n').filter(line => line.trim() !== '');
    setItems(newItems);
  };

  // Sync external changes (like shuffle/sort) back to local text state
  // We need to be careful not to overwrite user typing if they just added empty lines
  // Let's use a simple approach: if active tab is entries, we rely on text.
  // When shuffle/sort is clicked, we update text.

  const handleShuffle = () => {
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    setItems(shuffled);
    setText(shuffled.join('\n'));
  };

  const handleSort = () => {
    const sorted = [...items].sort((a, b) => a.localeCompare(b));
    setItems(sorted);
    setText(sorted.join('\n'));
  };

  const handleAddImage = () => {
    alert("Image upload feature coming soon!");
  };

  return (
    <div className="flex flex-col bg-[#110022] rounded-xl overflow-hidden border border-[#330066] h-[350px] shadow-[0_0_20px_rgba(252,227,0,0.1)]">
      {/* Tabs */}
      <div className="flex bg-[#0a0014]">
        <button
          onClick={() => setActiveTab('entries')}
          className={cn(
            "flex-1 py-2 text-sm font-semibold transition-colors",
            activeTab === 'entries' ? "bg-[#110022] text-yellow-400 border-t-2 border-yellow-400" : "text-neutral-400 hover:text-white"
          )}
        >
          Entries ({items.length})
        </button>
        <button
          onClick={() => setActiveTab('results')}
          className={cn(
            "flex-1 py-2 text-sm font-semibold transition-colors",
            activeTab === 'results' ? "bg-[#110022] text-yellow-400 border-t-2 border-yellow-400" : "text-neutral-400 hover:text-white"
          )}
        >
          Results ({results.length})
        </button>
        <button
          onClick={() => setActiveTab('advanced')}
          className={cn(
            "flex-1 py-2 text-sm font-semibold transition-colors",
            activeTab === 'advanced' ? "bg-[#110022] text-yellow-400 border-t-2 border-yellow-400" : "text-neutral-400 hover:text-white"
          )}
        >
          Advanced
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-4 overflow-hidden">
        {activeTab === 'entries' ? (
          <>
            <textarea
              value={text}
              onChange={handleTextChange}
              placeholder="Enter names here, one per line..."
              className="flex-1 w-full bg-[#0a0014] border border-[#330066] rounded-lg p-3 text-white resize-none focus:outline-none focus:border-yellow-400 font-sans text-2xl tracking-wider leading-relaxed"
            />
            
            {/* Toolbar */}
            <div className="flex justify-between items-center mt-3 pt-3 border-t border-[#330066]">
              <div className="flex space-x-2">
                <button onClick={handleShuffle} className="p-2 bg-[#220044] hover:bg-[#330066] rounded-md text-neutral-300 hover:text-white transition-colors group relative" aria-label="Shuffle">
                  <Shuffle size={18} />
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">Shuffle</span>
                </button>
                <button onClick={handleSort} className="p-2 bg-[#220044] hover:bg-[#330066] rounded-md text-neutral-300 hover:text-white transition-colors group relative" aria-label="Sort">
                  <SortAsc size={18} />
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">Sort</span>
                </button>
                <button onClick={handleAddImage} className="p-2 bg-[#220044] hover:bg-[#330066] rounded-md text-neutral-300 hover:text-white transition-colors group relative" aria-label="Add Image">
                  <ImageIcon size={18} />
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Add Image</span>
                </button>
              </div>
              <button 
                onClick={() => { setItems([]); setText(''); }}
                className="text-xs text-neutral-500 hover:text-red-400 transition-colors"
              >
                Clear All
              </button>
            </div>
          </>
        ) : activeTab === 'results' ? (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto bg-[#0a0014] rounded-lg border border-[#330066] p-2">
              {results.length === 0 ? (
                <div className="h-full flex items-center justify-center text-neutral-500 text-sm italic">
                  No winners yet.
                </div>
              ) : (
                <ul className="space-y-1">
                  {results.map((res, idx) => (
                    <li key={idx} className="px-3 py-2 bg-[#220044] rounded text-yellow-400 text-xl flex items-center space-x-2">
                      <span className="text-neutral-500 text-xs w-6">{idx + 1}.</span>
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {results.length > 0 && (
              <button 
                onClick={clearResults}
                className="mt-3 flex items-center justify-center space-x-2 w-full py-2 bg-red-900/30 text-red-400 hover:bg-red-900/50 rounded-lg transition-colors text-sm"
              >
                <Trash2 size={16} />
                <span>Clear Results</span>
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col h-full items-center justify-center text-neutral-400">
            <p className="text-sm">Advanced settings coming soon.</p>
          </div>
        )}
      </div>

      {/* Add Wheel Option */}
      <div className="bg-[#0a0014] border-t border-[#330066] p-3 flex justify-center">
        <button className="text-xs font-bold uppercase tracking-widest text-yellow-400 hover:text-yellow-300 bg-[#220044] hover:bg-[#330066] px-6 py-2 rounded-full transition-colors w-full border border-yellow-400/30">
          + Add Wheel
        </button>
      </div>
    </div>
  );
}
