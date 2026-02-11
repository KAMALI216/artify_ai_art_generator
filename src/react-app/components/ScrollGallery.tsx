import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

const galleryImages = [
    { id: 1, src: new URL('../public/images/category_nature1.jpg', import.meta.url).href, alt: 'Nature' },
    { id: 2, src: new URL('../public/images/category_food1.jpg', import.meta.url).href, alt: 'Food' },
    { id: 3, src: new URL('../public/images/category_art1.png', import.meta.url).href, alt: 'Art' },
    { id: 4, src: new URL('../public/images/category_architecture1.jpg', import.meta.url).href, alt: 'Architecture' },
    { id: 5, src: new URL('../public/images/category_abstract1.jpg', import.meta.url).href, alt: 'Abstract' },
];

function Card({ img, index, scrollYProgress, total }: { img: { src: string; alt: string }; index: number; scrollYProgress: MotionValue<number>; total: number }) {
    // Calculate the segment of scroll relevant to this card
    // Segment size is 1 / total
    const step = 1 / total;
    const start = index * step;
    const end = start + step;

    // Transform scroll progress into card specific animations
    // When scroll matches this card's segment, it enters/stays
    // 0 -> start -> end -> 1

    const opacity = useTransform(scrollYProgress,
        [start - step / 2, start, end - step / 2, end],
        [0, 1, 1, 0]
    );

    const scale = useTransform(scrollYProgress,
        [start - step, start, end],
        [0.8, 1, 1.1]
    );

    const x = useTransform(scrollYProgress,
        [start - step, start, end],
        ['100%', '0%', '-100%']
    );

    const zIndex = useTransform(scrollYProgress, [start, end], [1, 0]);

    // Special logic for the first item to always be visible initially if we are at the top
    // But strictly, let's just follow the scroll.

    return (
        <motion.div
            style={{
                opacity,
                scale,
                x,
                zIndex
            }}
            className="absolute inset-0 flex items-center justify-center p-8"
        >
            <div className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-neutral-900">
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <h3 className="text-3xl font-bold text-white tracking-tight">{img.alt}</h3>
                </div>
            </div>
        </motion.div>
    );
}

export default function ScrollGallery() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    return (
        <div ref={containerRef} className="h-[400vh] bg-black text-white relative">
            <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">

                {/* Gallery Title Overlay - Fades out as we scroll deep */}
                <motion.div
                    style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
                    className="absolute top-10 left-0 right-0 text-center z-20 pointer-events-none"
                >
                    <h2 className="text-xl md:text-3xl font-light tracking-[0.2em] text-white/50 uppercase">
                        Curated Gallery
                    </h2>
                    <p className="text-xs md:text-sm text-white/30 mt-2">Scroll to explore</p>
                </motion.div>

                {/* Cards Stack */}
                <div className="relative w-full h-full max-h-[80vh] flex items-center justify-center">
                    {galleryImages.map((img, index) => (
                        <Card
                            key={img.id}
                            img={img}
                            index={index}
                            scrollYProgress={scrollYProgress}
                            total={galleryImages.length}
                        />
                    ))}
                </div>

                {/* Progress Indicator */}
                <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20">
                    {galleryImages.map((_, idx) => (
                        <motion.div
                            key={idx}
                            initial={false}
                            className="w-1.5 h-1.5 rounded-full bg-white/20"
                            style={{
                                backgroundColor: useTransform(scrollYProgress,
                                    [idx / galleryImages.length, (idx + 1) / galleryImages.length],
                                    ["rgba(255,255,255,0.2)", "rgba(255,255,255,1)"]
                                ),
                                scale: useTransform(scrollYProgress,
                                    [idx / galleryImages.length, (idx + 1) / galleryImages.length],
                                    [1, 1.5]
                                )
                            }}
                        />
                    ))}
                </div>

            </div>
        </div>
    );
}
