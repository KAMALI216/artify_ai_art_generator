import { Zap } from 'lucide-react';

export default function FooterSection() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <Zap className="w-6 h-6 text-purple-400" />
                            <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">ArtifyAI</h3>
                        </div>
                        <p className="text-gray-400 max-w-sm">
                            Empowering creators with next-generation AI art generation tools.
                            Visualize your imagination in seconds.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4">Product</h4>
                        <ul className="space-y-2">
                            <li><a href="#gallery" className="text-gray-400 hover:text-purple-400 transition-colors">Gallery</a></li>
                            <li><a href="#pricing" className="text-gray-400 hover:text-purple-400 transition-colors">Pricing</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">API</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Showcase</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © {currentYear} ArtifyAI Inc. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors">Discord</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
