import React from 'react';
import MainLayout from '../Layouts/MainLayout'; // Adjust path if needed

export default function Home() {
    return (
        <MainLayout>
            {/* HERO SECTION */}
            <section className="h-screen bg-[url('/images/hero-bg.jpg')] bg-cover bg-center">
  {/* Content here */}
</section>
            <section className="relative bg-white pt-20 pb-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-tight">
                        Turning Weather Data into <br />
                        <span className="text-blue-600">Lifesaving Decisions.</span>
                    </h1>
                    <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
                        We provide real-time, hyperlocal weather and environmental data to empower communities and agencies with actionable insights.
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                        <button className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-xl">
                            Get Started
                        </button>
                        <button className="px-8 py-4 bg-gray-100 text-gray-900 rounded-xl font-bold text-lg hover:bg-gray-200 transition">
                            View Platform
                        </button>
                    </div>
                </div>
            </section>
            
            {/* Placeholder for more sections */}
            <div className="h-64 bg-gray-50 flex items-center justify-center text-gray-400 italic">
                Stats and Features sections coming next...
            </div>
        </MainLayout>
    );
}