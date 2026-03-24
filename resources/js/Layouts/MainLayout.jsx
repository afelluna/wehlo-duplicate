import React, { useState } from 'react';
import { Link } from '@inertiajs/react';

export default function MainLayout({ children }) {
    const [isLangOpen, setIsLangOpen] = useState(false);
    const [currentLang, setCurrentLang] = useState('English');

    const languages = [
        { name: 'English', code: 'en' },
        { name: 'Filipino', code: 'fil' },
        { name: 'Cebuano', code: 'ceb' }
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-900">
            {/* NAVIGATION */}
            <nav className="container flex items-center p-2 justify-between mx-auto space-x-8 text-sm md:justify-center lg:space-x-6 sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        {/* Logo */}
                        

                        {/* Desktop Menu */}
                        <div className="hidden md:flex space-x-8 items-center w-full justify-between">
                            <div className="flex-shrink-0 flex items-center">
                                <Link href="/" className="transition hover:opacity-80">
                                   <img 
                                        src="/images/search.svg" 
                                        alt="Search" 
                                        className="h-5 w-auto" 
                                        />
                           </Link>
                           </div>
            
                            <Link href="/" className="hover:text-blue-600 font-medium transition">Home</Link>
                            <Link href="#" className="hover:text-blue-600 font-medium transition">About Us</Link>
                            <Link href="#" className="hover:text-blue-600 font-medium transition">Features</Link>
                            <div className="flex-shrink-0 flex items-center">
                                <Link href="/" className="transition hover:opacity-80">
                                   <img 
                                        src="/images/wehlo_logo.png" 
                                        alt="WEHLO Logo" 
                                        className="h-15 w-auto" 
                                        />
                           </Link>
                            </div>
                            <Link href="#" className="hover:text-blue-600 font-medium transition">Blog</Link>
                            <Link href="#" className="hover:text-blue-600 font-medium transition">Contact Us</Link>
                            
                            
                       {/* LANGUAGE DROPDOWN */}
<div className="relative">
    <button 
        onClick={() => setIsLangOpen(!isLangOpen)}
        className="flex items-center gap-3 bg-white border border-gray-300 px-4 py-1.5 rounded-lg text-blue-600 font-medium hover:border-gray-400 transition-all duration-200 shadow-sm"
    >
        <span className="text-[15px]">{currentLang}</span>
        <svg 
            className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isLangOpen ? 'rotate-180' : ''}`} 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
        >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="19 9l-7 7-7-7" />
        </svg>
    </button>

    {/* Dropdown Menu */}
    {isLangOpen && (
        <>
            {/* Invisible backdrop to close dropdown when clicking outside */}
            <div className="fixed inset-0 z-10" onClick={() => setIsLangOpen(false)}></div>
            
            <div className="absolute right-0 mt-2 w-40 rounded-xl bg-white shadow-2xl ring-1 ring-black ring-opacity-5 z-20 overflow-hidden py-1 border border-gray-100">
                {languages.map((lang) => (
                    <button
                        key={lang.code}
                        onClick={() => {
                            setCurrentLang(lang.name);
                            setIsLangOpen(false);
                        }}
                        className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                            currentLang === lang.name 
                            ? 'bg-blue-50 text-blue-600 font-semibold' 
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                        {lang.name}
                    </button>
                ))}
            </div>
        </>
    )}
</div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* MAIN CONTENT */}
            <main className="flex-grow">
                {children}
            </main>

            {/* FOOTER */}
            <footer className="bg-gray-900 text-gray-300 py-12">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-1">
                        <span className="text-2xl font-bold text-white">WEHLO</span>
                        <p className="mt-4 text-sm leading-relaxed">
                            Turning weather data into lifesaving decisions. Real-time, hyperlocal monitoring for a safer tomorrow.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white transition">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                            <li><a href="#" className="hover:text-white transition">Success Stories</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Products</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white transition">Platform Overview</a></li>
                            <li><a href="#" className="hover:text-white transition">Weather Stations</a></li>
                            <li><a href="#" className="hover:text-white transition">Sensors</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
                        </ul>
                    </div>
                    {/* CONNECT WITH US & NEWSLETTER */}
<div className="md:col-span-1">
    <h4 className="text-white font-bold mb-4 text-lg">Connect With Us</h4>
    </div>
    {/* Social Icons */}
    <div className="flex gap-4 mb-8">
        {[
            { name: 'Facebook', icon: 'bi-facebook', path: 'M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951' },
            { name: 'Twitter', icon: 'bi-twitter-x', path: 'M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.055-4.425 5.055H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633Z' },
            { name: 'Instagram', icon: 'bi-instagram', path: 'M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334' },
            { name: 'LinkedIn', icon: 'bi-linkedin', path: 'M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z' },
        ].map((social) => (
            <a 
                key={social.name} 
                href="#" 
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#2560E2] text-[#111827] hover:bg-white transition-colors"
                title={social.name}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                    <path d={social.path} />
                </svg>
            </a>
        ))}
    </div>

    {/* Newsletter Signup */}
    <h4 className="text-white font-bold mb-4 text-lg">Newsletter Signup</h4>
    <form className="flex w-full bg-white max-w-sm overflow-hidden rounded-lg">
        <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-grow px-4 py-3 text-gray-900 focus:outline-none"
            required
        />
        <button 
            type="submit" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 transition"
        >
            Subscribe
        </button>
    </form>
</div>
            </footer>
        </div>
    );
}