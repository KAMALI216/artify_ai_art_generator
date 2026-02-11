import { useState } from 'react';
import { motion, AnimatePresence, PanInfo, useMotionValue, useTransform } from 'framer-motion';

const phases = [
    {
        id: 'nature',
        label: 'Phase 01',
        title: 'Nature',
        heading: 'Organic Harmony',
        description: 'Explore the raw beauty of the natural world, from lush forests to serene landscapes, reimagined through AI precision.',
        image: new URL('../public/images/category_nature.png', import.meta.url).href,
        color: 'from-green-500/20 to-emerald-900/20'
    },
    {
        id: 'food',
        label: 'Phase 02',
        title: 'Food',
        heading: 'Culinary Delight',
        description: 'Savor the visual taste of gourmet creations. Perfect lighting, steam, and texture bring every dish to life.',
        image: 'https://images.pexels.com/photos/34613803/pexels-photo-34613803.jpeg',
        color: 'from-orange-500/20 to-red-900/20'
    },
    {
        id: 'art',
        label: 'Phase 03',
        title: 'Art',
        heading: 'Digital Canvas',
        description: 'Unlimited creativity where classical techniques meet futuristic vision. A true masterpiece in every generation.',
        image: new URL('../public/images/category_art.png', import.meta.url).href,
        color: 'from-purple-500/20 to-indigo-900/20'
    },
    {
        id: 'architecture',
        label: 'Phase 04',
        title: 'Architecture',
        heading: 'Structural Future',
        description: 'Designing the skylines of tomorrow with parametric precision, glass reflections, and structural integrity.',
        image: new URL('../public/images/category_architecture.png', import.meta.url).href,
        color: 'from-blue-500/20 to-cyan-900/20'
    },
    {
        id: 'abstract',
        label: 'Phase 05',
        title: 'Abstract',
        heading: 'Fluid Thoughts',
        description: 'Dive into the subconscious with fluid shapes, neon gradients, and mysterious forms that defy explanation.',
        image: new URL('../public/images/category_abstract.png', import.meta.url).href,
        color: 'from-pink-500/20 to-rose-900/20'
    }
];

export default function CreativeJourney() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const x = useMotionValue(0);
    const scale = useTransform(x, [-200, 0, 200], [0.9, 1, 0.9]);
    const rotate = useTransform(x, [-200, 0, 200], [-10, 0, 10]);
    const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 0.5, 1, 0.5, 0]);

    const currentPhase = phases[currentIndex];

    const handleDragEnd = (_: any, info: PanInfo) => {
        if (info.offset.x > 100) {
            // Swiped Right -> Previous
            setCurrentIndex((prev) => (prev - 1 + phases.length) % phases.length);
        } else if (info.offset.x < -100) {
            // Swiped Left -> Next
            setCurrentIndex((prev) => (prev + 1) % phases.length);
        }
    };

    return (
        <section className="bg-black text-white py-24 px-6 md:px-12 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className={`absolute inset-0 bg-gradient-to-br ${currentPhase.color} transition-colors duration-1000 opacity-30 pointer-events-none`} />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Text Content */}
                <div className="space-y-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentPhase.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="space-y-6"
                        >
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-mono tracking-widest uppercase text-white/60 border border-white/20 px-3 py-1 rounded-full">
                                    {currentPhase.label}
                                </span>
                                <span className="text-sm font-semibold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                                    {currentPhase.title}
                                </span>
                            </div>

                            <h2 className="text-5xl md:text-7xl font-bold leading-tight font-display">
                                {currentPhase.heading}
                            </h2>

                            <p className="text-lg md:text-xl text-white/70 max-w-md leading-relaxed">
                                {currentPhase.description}
                            </p>
                        </motion.div>
                    </AnimatePresence>

                    <div className="pt-8 flex items-center gap-2 text-white/40 text-sm">
                        <div className="w-12 h-[1px] bg-white/40" />
                        <p>Drag card to explore</p>
                    </div>
                </div>

                {/* Interactive Card */}
                <div className="flex justify-center items-center h-[500px]">
                    <motion.div
                        style={{ x, scale, rotate, opacity, cursor: 'grab' }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.2}
                        onDragEnd={handleDragEnd}
                        whileTap={{ cursor: 'grabbing' }}
                        className="relative w-full max-w-md aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-neutral-900 border border-white/10"
                    >
                        <AnimatePresence mode="popLayout" custom={x.get()}>
                            <motion.img
                                key={currentPhase.image}
                                src={currentPhase.image}
                                alt={currentPhase.title}
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.6 }}
                                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                            />
                        </AnimatePresence>

                        {/* Card Overlay Text */}
                        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="text-2xl font-bold">{currentPhase.title}</h3>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
