import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Lightbulb } from 'lucide-react';
import { useState } from 'react';

export default function PromptInput() {
  const [prompt, setPrompt] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleInspire = () => {
    const examples = [
      "A futuristic city floating in the clouds, cyberpunk style",
      "A serene Japanese garden with cherry blossoms at sunset",
      "A portrait of a cyborg woman with neon glowing eyes",
      "A magical forest with bioluminescent plants and creatures",
      "An astronaut meditation on Mars, synthwave aesthetic",
      "A steampunk coffee shop in London, intricate details"
    ];
    setPrompt(examples[Math.floor(Math.random() * examples.length)]);
  };

  return (
    <motion.div
      className={`relative z-20 w-full max-w-3xl mx-auto mt-8 p-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 ${
        isFocused ? 'ring-2 ring-purple-500/50 scale-[1.01] bg-white/10' : 'hover:bg-white/10'
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
    >
      <div className="relative flex items-center bg-black/20 rounded-xl overflow-hidden group">
        {/* Sparkle Icon */}
        <div className="pl-4 text-purple-400 group-focus-within:text-purple-300 transition-colors">
          <Sparkles size={24} />
        </div>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Describe the image you want to create..."
          className="w-full py-4 px-4 bg-transparent text-white text-lg placeholder-gray-400 focus:outline-none resize-none h-[60px] leading-[28px] scrollbar-hide"
          spellCheck={false}
        />

        <div className="flex items-center pr-2 gap-2">
          {/* Inspiration Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleInspire}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/5 hover:border-white/20"
            title="Get Inspiration"
          >
            <Lightbulb size={16} />
            <span className="hidden md:inline">Inspire</span>
          </motion.button>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`p-3 rounded-lg shadow-lg transition-all flex items-center justify-center ${
              prompt.trim() 
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-purple-500/30 cursor-pointer' 
                : 'bg-white/10 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!prompt.trim()}
          >
            <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>

      {/* Mobile Inspiration Link */}
      <div className="sm:hidden mt-3 flex justify-end px-1">
        <button 
          onClick={handleInspire} 
          className="text-xs text-gray-400 flex items-center gap-1 hover:text-purple-400 transition-colors"
        >
          <Lightbulb size={12} /> Need inspiration?
        </button>
      </div>
    </motion.div>
  );
}
