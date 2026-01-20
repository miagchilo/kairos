import React, { useState } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';
import { generateProfessionalBio } from '../services/geminiService';
import { Button } from './ui/Button';

interface BioGeneratorProps {
  name: string;
  interests: string[];
  currentBio: string;
  onBioChange: (bio: string) => void;
}

export const BioGenerator: React.FC<BioGeneratorProps> = ({ name, interests, currentBio, onBioChange }) => {
  const [vibe, setVibe] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!vibe.trim()) return;
    
    setIsGenerating(true);
    try {
      const bio = await generateProfessionalBio(name, interests, vibe);
      onBioChange(bio);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
           <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">AI Profile Assistant</label>
        </div>
        
        <div className="flex gap-0 border border-gray-800 focus-within:border-white transition-colors">
          <input 
            type="text" 
            value={vibe}
            onChange={(e) => setVibe(e.target.value)}
            placeholder="Keywords (e.g. Executive, Stoic, Fitness)"
            className="flex-1 bg-transparent px-4 py-3 text-white placeholder-gray-600 focus:outline-none text-sm"
          />
          <Button 
            onClick={handleGenerate} 
            disabled={!vibe || isGenerating}
            variant="secondary"
            className="px-6 h-auto border-l border-gray-800"
          >
            {isGenerating ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      <div className="space-y-2">
         <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Manifesto</label>
         <textarea
          value={currentBio}
          onChange={(e) => onBioChange(e.target.value)}
          className="w-full h-40 bg-gray-950/50 border border-gray-800 p-4 text-lg text-white font-sans leading-relaxed focus:border-white focus:outline-none resize-none placeholder-gray-800"
          placeholder="I am..."
        />
      </div>
    </div>
  );
};