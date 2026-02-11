import { useState, useRef } from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';
import { Sparkles, Send } from 'lucide-react';
import GenerativeCanvas from '@/react-app/components/GenerativeCanvas';

interface HeroSectionProps {
  scrollProgress: MotionValue<number>;
}

export default function HeroSection({ scrollProgress }: HeroSectionProps) {
  const opacity = useTransform(scrollProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollProgress, [0, 0.5], [1, 0.8]);

  const highlightWords = [
    { text: 'Transform', highlight: true },
    { text: 'your', highlight: false },
    { text: 'imagination', highlight: true },
    { text: 'into', highlight: false },
    { text: 'stunning', highlight: true },
    { text: 'AI-generated', highlight: false },
    { text: 'artwork', highlight: true }
  ];

  // Prompt state for AI-first input bar
  const [prompt, setPrompt] = useState('');
  const [type, setType] = useState<'Image'|'Video'|'Assist'>('Image');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = () => {
    if (!prompt.trim()) {
      inputRef.current?.focus();
      return;
    }

    // Keep backend logic unchanged — this triggers the generation flow
    console.log('Generate prompt:', { prompt, type });
  };

  return (
    <motion.section
      style={{ opacity, scale }}
      className="relative min-h-screen flex items-center justify-center px-6 py-20"
    >
      {/* Generative Canvas */}
      <GenerativeCanvas scrollProgress={scrollProgress} />

      {/* Animated background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 4
          }}
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Logo/Brand */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <Sparkles className="w-8 h-8 text-purple-400" />
          <h1 className="text-2xl font-bold text-gradient from-purple-400 via-pink-400 to-blue-400">
            ArtifyAI
          </h1>
        </motion.div>

        {/* Main headline with animated highlighted words */}
        <div className="mb-8">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
          >
            {highlightWords.map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.3 + index * 0.1,
                  ease: 'easeOut'
                }}
                className="inline-block mr-3 md:mr-4"
              >
                {word.highlight ? (
                  <motion.span
                    className="relative inline-block"
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="text-gradient from-purple-400 via-pink-400 to-blue-400">
                      {word.text}
                    </span>
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.5 + index * 0.1,
                        ease: 'easeInOut'
                      }}
                      className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 origin-left"
                    />
                  </motion.span>
                ) : (
                  <span className="text-white/90">{word.text}</span>
                )}
              </motion.span>
            ))}
          </motion.h2>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12"
        >
          Harness the power of artificial intelligence to create breathtaking artwork in seconds.
          From concept to masterpiece, your creativity knows no bounds.
        </motion.p>

        {/* CTA Buttons */}
        {/* Prompt Input Section - AI-first prompt bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mx-auto max-w-3xl"
        >
          <div className="bg-gradient-to-br from-neutral-900/70 to-black/60 p-6 md:p-8 rounded-3xl shadow-2xl ring-1 ring-white/6 backdrop-blur-sm">
            <motion.h3
              className="text-2xl md:text-3xl font-semibold text-white text-center"
              initial={{ y: 6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              Create art from words
            </motion.h3>

            <motion.p
              className="text-sm text-gray-400 mt-1 max-w-xl mx-auto text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Describe the image you want to create — use natural language to get the best results.
            </motion.p>

            <div className="mt-6 relative">
              <motion.input
                ref={inputRef}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit(); }}
                placeholder="Describe the image you want to create..."
                whileFocus={{ scale: 1.01 }}
                className="w-full py-4 pl-5 pr-14 rounded-xl bg-black/60 text-white placeholder:text-gray-500 ring-1 ring-white/6 focus:outline-none shadow-xl transition-transform duration-150"
              />

              <motion.button
                onClick={handleSubmit}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-gradient-to-br from-purple-400 to-pink-400 text-white flex items-center justify-center shadow-md"
                aria-label="Generate"
              >
                <Send className="w-4 h-4" />
              </motion.button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-3">
              {['Image', 'Video', 'Assist'].map((t) => (
                <motion.button
                  key={t}
                  onClick={() => setType(t as any)}
                  className={`text-sm px-3 py-1.5 rounded-full transition-colors ${type === t ? 'bg-white text-black' : 'bg-white/5 text-white/70'}`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {t}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="w-6 h-10 border-2 border-white/30 rounded-full p-1"
          >
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="w-1 h-2 bg-white/60 rounded-full mx-auto"
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
