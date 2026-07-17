import { FolderOpen, Plus, Save, Share2, Image as ImageIcon, Sparkles } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="bg-[#0a0014] border-b border-[#330066] p-4 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto flex items-center">
        {/* Logo and Name */}
        <div className="flex items-center space-x-3 text-yellow-400 mr-auto">
          <Sparkles className="w-8 h-8" />
          <span className="font-display tracking-widest text-2xl uppercase mt-1">Name Whirl</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-semibold text-neutral-300">
          <button className="flex items-center space-x-2 hover:text-yellow-400 transition-colors">
            <Plus size={16} />
            <span>New</span>
          </button>
          <button className="flex items-center space-x-2 hover:text-yellow-400 transition-colors">
            <FolderOpen size={16} />
            <span>Open</span>
          </button>
          <button className="flex items-center space-x-2 hover:text-yellow-400 transition-colors">
            <Save size={16} />
            <span>Save</span>
          </button>
          <button className="flex items-center space-x-2 hover:text-yellow-400 transition-colors">
            <Share2 size={16} />
            <span>Share</span>
          </button>
          <button className="flex items-center space-x-2 hover:text-yellow-400 transition-colors">
            <ImageIcon size={16} />
            <span>Gallery</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
