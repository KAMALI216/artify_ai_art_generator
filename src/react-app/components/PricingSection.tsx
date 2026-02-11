import { motion } from 'framer-motion';
import { Check, Star, Zap, Shield } from 'lucide-react';

export default function PricingSection({ id }: { id: string }) {
    const plans = [
        {
            name: 'Free Starter',
            price: '$0',
            period: '/month',
            description: 'Perfect for exploring AI art generation.',
            features: ['50 Images per month', 'Standard Resolution', 'Public Gallery Access', 'Basic Styles'],
            icon: Star,
            popular: false,
        },
        {
            name: 'Pro Creator',
            price: '$29',
            period: '/month',
            description: 'Unlock your full creative potential.',
            features: ['Unlimited Images', 'High Resolution (4K)', 'Private Gallery', 'Priority Generation', 'Commercial License'],
            icon: Zap,
            popular: true,
        },
        {
            name: 'Enterprise',
            price: '$99',
            period: '/month',
            description: 'For teams and high-volume needs.',
            features: ['API Access', 'Custom Model Training', 'Dedicated Support', 'Team Collaboration', 'SSO Integration'],
            icon: Shield,
            popular: false,
        },
    ];

    return (
        <section id={id} className="py-24 px-6 bg-black min-h-screen flex flex-col justify-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-7xl mx-auto w-full"
            >
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">Choose Your <span className="text-gradient from-purple-400 to-pink-400">Plan</span></h2>
                <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">Select the perfect plan to fuel your creativity. Upgrade anytime as your needs grow.</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`relative flex flex-col p-8 rounded-2xl border backdrop-blur-sm transition-all ${plan.popular
                                    ? 'bg-gradient-to-b from-purple-900/40 to-black/40 border-purple-500/50 shadow-2xl shadow-purple-900/20'
                                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-0 -mr-2 -mt-2 px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-xs font-bold text-white shadow-lg">
                                    POPULAR
                                </div>
                            )}

                            <div className="mb-6">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${plan.popular ? 'bg-purple-500/20 text-purple-400' : 'bg-white/10 text-gray-400'
                                    }`}>
                                    <plan.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                                <p className="text-gray-400 text-sm h-10">{plan.description}</p>
                            </div>

                            <div className="mb-6">
                                <span className="text-4xl font-bold text-white">{plan.price}</span>
                                <span className="text-gray-500 ml-1">{plan.period}</span>
                            </div>

                            <ul className="flex-grow space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                                        <Check size={16} className={`mt-0.5 ${plan.popular ? 'text-green-400' : 'text-gray-500'}`} />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-3 rounded-xl font-bold transition-all ${plan.popular
                                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-500/40'
                                    : 'bg-white text-black hover:bg-gray-200'
                                }`}>
                                Get Started
                            </button>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
