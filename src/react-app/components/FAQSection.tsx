import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQSection({ id }: { id: string }) {
    const faqs = [
        {
            question: "How does the AI art generation work?",
            answer: "Our AI model is trained on millions of images to understand the relationship between text and visuals. When you enter a prompt, it diffuses random noise into a coherent image that matches your description."
        },
        {
            question: "Can I use the generated images for commercial purposes?",
            answer: "Yes! If you are on our Pro or Enterprise plan, you own full commercial rights to all images you generate. Free plan users get a personal use license."
        },
        {
            question: "What format are the images downloaded in?",
            answer: "Images are downloadable in high-quality PNG format. Pro users can also request SVG vector conversions or upscale to even higher resolutions."
        },
        {
            question: "Is there a limit to how many images I can generate?",
            answer: "The Free Starter plan allows 50 generations per month. Our Pro Creator plan offers unlimited generations so you can create without boundaries."
        },
        {
            question: "Can I upload my own images to modify?",
            answer: "Absolutely. Our image-to-image feature allows you to upload a reference photo and use AI to transform it into a new style or variation."
        }
    ];

    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <section id={id} className="py-24 px-6 bg-gradient-to-b from-black to-purple-900/10 min-h-[50vh] flex flex-col justify-center">
            <div className="max-w-4xl mx-auto w-full">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">Frequently Asked <span className="text-gradient from-purple-400 to-pink-400">Questions</span></h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden"
                        >
                            <button
                                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                className="flex items-center justify-between w-full p-6 text-left"
                            >
                                <span className="text-lg font-medium text-white">{faq.question}</span>
                                <span className={`p-2 rounded-full transition-colors ${activeIndex === index ? 'bg-purple-500/20 text-purple-400' : 'bg-white/5 text-gray-400'}`}>
                                    {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                                </span>
                            </button>
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
