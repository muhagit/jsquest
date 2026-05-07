import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthModal from "../components/AuthModal";

const LandingPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();

    // Cek status login saat halaman dimuat
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setIsLoggedIn(true);
        }
    }, []);

    const handleStartAction = () => {
        if (isLoggedIn) {
            navigate("/home");
        } else {
            setIsModalOpen(true);
        }
    };

    return (
        <div className="min-h-screen bg-[#0f172a] text-white font-sans selection:bg-cyan-500 overflow-x-hidden">
            {/* Modal Auth */}
            <AuthModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />

            {/* Glass Navbar */}
            <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 md:px-20 py-6 backdrop-blur-md bg-[#0f172a]/50 border-b border-white/5">
                <div className="text-2xl font-black tracking-tighter text-cyan-400">
                    JSQUEST<span className="text-white">.</span>
                </div>

                <div className="hidden md:flex items-center space-x-10 text-sm font-medium text-slate-400">
                    <a
                        href="#features"
                        className="hover:text-cyan-400 transition-colors"
                    >
                        Fitur
                    </a>
                    <a
                        href="#about"
                        className="hover:text-cyan-400 transition-colors"
                    >
                        Kurikulum
                    </a>
                    {isLoggedIn ? (
                        <Link
                            to="/dashboard"
                            className="px-6 py-2 bg-cyan-600/20 text-cyan-400 rounded-full hover:bg-cyan-600/30 transition-all border border-cyan-500/30 font-bold"
                        >
                            Dashboard
                        </Link>
                    ) : (
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="px-6 py-2 bg-white/5 text-white rounded-full hover:bg-white/10 transition-all border border-white/10 font-bold"
                        >
                            Masuk
                        </button>
                    )}
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative pt-32 md:pt-48 pb-20 flex flex-col items-center justify-center text-center px-6">
                {/* Decorative Background Glows */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -z-10"></div>

                <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-[10px] font-bold tracking-[0.2em] text-cyan-400 uppercase bg-cyan-400/5 border border-cyan-400/20 rounded-full animate-pulse">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                    Ready to Level Up Your JS Skills
                </div>

                <h1 className="max-w-5xl text-5xl md:text-8xl font-black tracking-tight leading-[1.1] mb-8">
                    Cara{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                        Seru
                    </span>{" "}
                    Belajar <br className="hidden md:block" /> JavaScript.
                </h1>

                <p className="max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed mb-12">
                    Kuasai JavaScript melalui tantangan interaktif dengan{" "}
                    <span className="text-white border-b border-cyan-500/50">
                        real-time code sandboxing
                    </span>
                    . Belajar, praktik, dan selesaikan quest untuk jadi pro.
                </p>

                <div className="flex flex-col sm:flex-row gap-6">
                    <button
                        onClick={handleStartAction}
                        className="px-10 py-5 bg-cyan-600 hover:bg-cyan-500 text-white font-black rounded-2xl shadow-2xl shadow-cyan-900/40 transition-all hover:scale-105 active:scale-95 text-lg flex items-center gap-3"
                    >
                        Mulai Belajar Sekarang
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>

                    <Link
                        to={isLoggedIn ? "/materi" : "#"}
                        onClick={() => !isLoggedIn && setIsModalOpen(true)}
                        className="px-10 py-5 bg-slate-800/50 hover:bg-slate-800 text-white font-bold rounded-2xl border border-white/5 transition-all text-lg backdrop-blur-sm"
                    >
                        Lihat Kurikulum
                    </Link>
                </div>

                {/* Mockup Showcase */}
                <div className="mt-24 relative group max-w-6xl w-full">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[32px] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                    <div className="relative bg-[#0b1222] rounded-[28px] border border-white/10 overflow-hidden shadow-2xl">
                        {/* Fake Window Header */}
                        <div className="bg-white/5 px-6 py-4 border-b border-white/5 flex items-center gap-2">
                            <div className="w-3 h-3 bg-red-500/50 rounded-full"></div>
                            <div className="w-3 h-3 bg-yellow-500/50 rounded-full"></div>
                            <div className="w-3 h-3 bg-green-500/50 rounded-full"></div>
                            <div className="ml-4 px-3 py-1 bg-white/5 rounded text-[10px] text-slate-500 font-mono">
                                jsquest_editor.js
                            </div>
                        </div>
                        {/* Fake Content Area */}
                        <div className="h-[400px] flex items-center justify-center bg-slate-950/50 p-10">
                            <div className="text-left font-mono space-y-2 opacity-40">
                                <p className="text-purple-400">
                                    function{" "}
                                    <span className="text-blue-400">
                                        solveChallenge
                                    </span>
                                    () {"{"}
                                </p>
                                <p className="ml-6 text-slate-300">
                                    const{" "}
                                    <span className="text-cyan-400">name</span>{" "}
                                    ={" "}
                                    <span className="text-yellow-200">
                                        "Muhammad"
                                    </span>
                                    ;
                                </p>
                                <p className="ml-6 text-green-400">
                                    // Real-time feedback here...
                                </p>
                                <p className="ml-6 text-purple-400">
                                    return{" "}
                                    <span className="text-cyan-400">name</span>;
                                </p>
                                <p className="text-purple-400">{"}"}</p>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1222] via-transparent to-transparent"></div>
                            <div className="absolute bottom-10 flex flex-col items-center">
                                <div className="px-6 py-3 bg-cyan-500/20 border border-cyan-400/30 rounded-xl backdrop-blur-md text-cyan-400 font-bold text-sm">
                                    Interactive Sandboxing Enabled 🚀
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="py-20 text-center border-t border-white/5 bg-slate-950/20">
                <p className="text-slate-500 text-sm">
                    &copy; 2026 JSQuest. Built by Muhammad for Final Project
                    Amikom.
                </p>
            </footer>
        </div>
    );
};

export default LandingPage;
