import React from 'react';
// Move your image to: resources/images/wehlo-everyone.jpg
import heroImage from '../../images/wehlo-everyone.jpg'; 

export default function Hero() {
    return (
        <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gray-900">
            
            {/* 1. THE IMAGE LAYER */}
            <div className="absolute inset-0 z-0">
                <img 
                    src={heroImage} 
                    alt="WEHLO for Every Juan infographic" 
                    className="w-full h-full object-cover object-center opacity-80"
                />
                {/* Dark Overlay to make text pop */}
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* 2. THE CONTENT LAYER */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                <div className="bg-white/10 backdrop-blur-md p-8 md:p-16 rounded-[2.5rem] border border-white/20 shadow-2xl">
                    <h1 className="text-4xl md:text-7xl font-black text-white leading-tight">
                        Turning Weather Data into <br />
                        <span className="text-blue-400">Lifesaving Decisions.</span>
                    </h1>
                    
                    <p className="mt-6 text-lg md:text-xl text-gray-100 max-w-2xl mx-auto font-medium">
                        We provide real-time, hyperlocal weather and environmental data to empower 
                        communities and agencies with actionable insights.
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                        <button className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg">
                            Get Started
                        </button>
                        <button className="px-8 py-4 bg-white/10 text-white border border-white/30 rounded-xl font-bold text-lg hover:bg-white/20 transition">
                            View Platform
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}