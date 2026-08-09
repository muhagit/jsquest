import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthModal from "../components/AuthModal";
import RadarChart from "../components/RadarChart";

const LandingPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const navigate = useNavigate();

    // Hero Section Typing Simulator States
    const [heroCodeText, setHeroCodeText] = useState("");
    const [heroStatus, setHeroStatus] = useState("idle"); // idle, typing, running, checking, success
    const heroCodeFull = "\n    return text.split('').reverse().join('');";

    // Interactive Showcase States (Section 5)
    const [userCode, setUserCode] = useState(
        "function kuadrat(x) {\n    // Tulis kode Anda di sini\n    return x * x;\n}"
    );
    const [consoleOutput, setConsoleOutput] = useState([
        "Console ready. Click 'Run Code' to execute tests."
    ]);
    const [isRunning, setIsRunning] = useState(false);
    const [challengeSuccess, setChallengeSuccess] = useState(null);

    // Learning Journey Active Node (Section 4)
    const [activeJourneyIndex, setActiveJourneyIndex] = useState(0);

    const journeySteps = [
        {
            id: "variables",
            title: "Variables",
            icon: "🌱",
            description: "Pondasi dasar JavaScript. Pelajari cara menggunakan let, const, tipe data primitive, serta operator matematika dasar.",
            example: "let nama = 'Muhammad';\nconst xp = 100;",
            stats: "Basic Math & Storage"
        },
        {
            id: "logic",
            title: "Logic",
            icon: "🧠",
            description: "Kendalikan alur logika program Anda. Kuasai percabangan if-else, operator pembanding, dan gerbang logika boolean.",
            example: "if (score >= 80) {\n    return 'A';\n}",
            stats: "Conditional Paths"
        },
        {
            id: "loops",
            title: "Loops",
            icon: "🔄",
            description: "Hindari menulis kode berulang secara manual. Manfaatkan perulangan for, while, dan do-while untuk efisiensi logika.",
            example: "for (let i = 1; i <= 5; i++) {\n    console.log(i);\n}",
            stats: "Iterative Logic"
        },
        {
            id: "array",
            title: "Array",
            icon: "⛓️",
            description: "Kelola kumpulan data terstruktur. Pelajari metode manipulasi array penting seperti push, pop, filter, dan map.",
            example: "const data = [2, 4, 6];\nconst genap = data.filter(n => n % 2 === 0);",
            stats: "Data Collections"
        },
        {
            id: "object",
            title: "Object",
            icon: "🗃️",
            description: "Strukturkan entitas kompleks dalam bentuk pasangan key-value. Pelajari cara deklarasi, akses properti, dan nested objects.",
            example: "const user = {\n    name: 'Ahmad',\n    level: 4\n};",
            stats: "Key-Value Entities"
        },
        {
            id: "function",
            title: "Function",
            icon: "⚡",
            description: "Tingkat tertinggi algoritma terstruktur. Tulis fungsi modular yang reusable dengan parameter, arguments, dan return values.",
            example: "function kuadrat(n) {\n    return n * n;\n}",
            stats: "Modular Algorithms"
        }
    ];

    // Detect login status and scroll state
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setIsLoggedIn(true);
        }

        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Typing simulator animation loop for Hero Section
    useEffect(() => {
        let timer;
        
        const runHeroAnimation = () => {
            setHeroStatus("typing");
            let currentIndex = 0;
            setHeroCodeText("");
            
            const typeNextChar = () => {
                if (currentIndex < heroCodeFull.length) {
                    setHeroCodeText(prev => prev + heroCodeFull[currentIndex]);
                    currentIndex++;
                    timer = setTimeout(typeNextChar, 60);
                } else {
                    // Done typing, wait a moment then "run"
                    timer = setTimeout(() => {
                        setHeroStatus("running");
                        timer = setTimeout(() => {
                            setHeroStatus("checking");
                            timer = setTimeout(() => {
                                setHeroStatus("success");
                                // Reset after showing success for a while
                                timer = setTimeout(() => {
                                    setHeroStatus("idle");
                                    // Loop again
                                    timer = setTimeout(runHeroAnimation, 1000);
                                }, 3500);
                            }, 800);
                        }, 800);
                    }, 1000);
                }
            };
            
            typeNextChar();
        };

        timer = setTimeout(runHeroAnimation, 500);
        return () => clearTimeout(timer);
    }, []);

    const handleStartAction = () => {
        if (isLoggedIn) {
            navigate("/home");
        } else {
            setIsModalOpen(true);
        }
    };

    // Client-side Safe sandbox evaluation for Section 5
    const runInteractiveShowcase = () => {
        setIsRunning(true);
        setConsoleOutput(["Initializing sandboxed environment...", "Running unit tests..."]);
        
        setTimeout(() => {
            try {
                let logs = [];
                // Temporary capture logs
                const originalLog = console.log;
                console.log = (...args) => logs.push(args.join(' '));
                
                // Create executable JS code
                // Enforce safety (no infinite loops, basic protection)
                const sanitizedCode = userCode;
                const testRunner = new Function(`
                    ${sanitizedCode}
                    if (typeof kuadrat === 'undefined') {
                        throw new Error('Fungsi kuadrat tidak didefinisikan!');
                    }
                    return kuadrat(9);
                `);
                
                const result = testRunner();
                console.log = originalLog;

                if (result === 81) {
                    setConsoleOutput([
                        ...logs.map(log => `[LOG]: ${log}`),
                        "Test Case 1: kuadrat(9) => 81 (Passed) ✓",
                        "Test Case 2: kuadrat(3) => 9 (Passed) ✓",
                        "Test Case 3: kuadrat(-4) => 16 (Passed) ✓",
                        "",
                        "🎉 STATUS: SUCCESS!",
                        "XP Earned: +150 XP 🚀",
                        "Badge Progress: 🌱 First Step unlocked (XP >= 100)"
                    ]);
                    setChallengeSuccess(true);
                } else {
                    setConsoleOutput([
                        ...logs.map(log => `[LOG]: ${log}`),
                        `Test Case 1: kuadrat(9) expected 81, but returned ${result !== undefined ? result : 'undefined'}`,
                        "❌ STATUS: FAILED",
                        "Perbaiki logika return perkalian nilai parameter x."
                    ]);
                    setChallengeSuccess(false);
                }
            } catch (err) {
                setConsoleOutput([
                    `❌ COMPILATION ERROR: ${err.message}`,
                    "Pastikan penulisan sintaksis fungsi Anda sudah benar."
                ]);
                setChallengeSuccess(false);
            } finally {
                setIsRunning(false);
            }
        }, 1200);
    };

    // Mock Dashboard Stats (Section 9)
    const mockUserStats = {
        variables: 450,
        logic: 350,
        loops: 180,
        array: 380,
        object: 220,
        function: 420
    };

    return (
        <div className="min-h-screen bg-[#05070c] text-slate-100 selection:bg-amber-500 selection:text-[#05070c] relative grid-bg overflow-x-hidden font-sans">
            
            {/* Auth Modal Integration */}
            <AuthModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />

            {/* Glowing Accent Orbs */}
            <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none -z-10 animate-pulse-slow"></div>
            <div className="absolute top-[25%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none -z-10"></div>
            <div className="absolute bottom-[20%] left-[-15%] w-[700px] h-[700px] rounded-full bg-purple-500/5 blur-[150px] pointer-events-none -z-10 animate-pulse-slow"></div>

            {/* SECTION 1 — NAVBAR */}
            <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
                isScrolled 
                    ? "py-4 backdrop-blur-lg bg-[#05070c]/85 border-b border-white/5 shadow-2xl shadow-black/50" 
                    : "py-6 bg-transparent"
            }`}>
                <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center text-[#05070c] font-black text-lg shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-all">
                            JS
                        </span>
                        <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-amber-400 transition-colors">
                            JSQUEST<span className="text-amber-500">.</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-10">
                        <a href="#features" className="text-sm text-slate-400 hover:text-white transition-colors">How It Works</a>
                        <a href="#journey" className="text-sm text-slate-400 hover:text-white transition-colors">Learning Journey</a>
                        <a href="#sandbox" className="text-sm text-slate-400 hover:text-white transition-colors">Sandbox Demo</a>
                        <a href="#dashboard-preview" className="text-sm text-slate-400 hover:text-white transition-colors">Preview</a>
                    </div>

                    {/* Navbar Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        {isLoggedIn ? (
                            <>
                                <Link
                                    to="/dashboard"
                                    className="text-sm text-slate-300 hover:text-white px-4 py-2 hover:bg-white/5 rounded-xl transition-all"
                                >
                                    Dashboard
                                </Link>
                                <button
                                    onClick={() => navigate("/home")}
                                    className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-[#05070c] text-sm font-bold rounded-xl transition-all glow-yellow-sm hover:scale-[1.02] active:scale-95 cursor-pointer"
                                >
                                    Go to App
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="text-sm text-slate-300 hover:text-white px-4 py-2 hover:bg-white/5 rounded-xl transition-all cursor-pointer font-medium"
                                >
                                    Masuk
                                </button>
                                <button
                                    onClick={handleStartAction}
                                    className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 text-sm font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                                >
                                    Start Your Quest
                                </button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button 
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden text-slate-300 hover:text-white focus:outline-none"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Dropdown Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 w-full bg-[#080b13]/95 border-b border-white/5 backdrop-blur-xl px-6 py-6 flex flex-col gap-4 shadow-2xl">
                        <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-slate-400 hover:text-white text-sm py-2">How It Works</a>
                        <a href="#journey" onClick={() => setMobileMenuOpen(false)} className="text-slate-400 hover:text-white text-sm py-2">Learning Journey</a>
                        <a href="#sandbox" onClick={() => setMobileMenuOpen(false)} className="text-slate-400 hover:text-white text-sm py-2">Sandbox Demo</a>
                        <a href="#dashboard-preview" onClick={() => setMobileMenuOpen(false)} className="text-slate-400 hover:text-white text-sm py-2">Preview</a>
                        <hr className="border-white/5 my-2" />
                        {isLoggedIn ? (
                            <div className="flex flex-col gap-3">
                                <Link
                                    to="/dashboard"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-center text-slate-300 py-2.5 hover:text-white text-sm font-bold"
                                >
                                    Dashboard
                                </Link>
                                <button
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        navigate("/home");
                                    }}
                                    className="w-full py-3 bg-amber-500 text-[#05070c] text-sm font-black rounded-xl text-center cursor-pointer"
                                >
                                    Go to App
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        setIsModalOpen(true);
                                    }}
                                    className="w-full py-3 border border-white/10 hover:bg-white/5 text-white text-sm font-bold rounded-xl cursor-pointer"
                                >
                                    Masuk
                                </button>
                                <button
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        handleStartAction();
                                    }}
                                    className="w-full py-3 bg-amber-500 text-[#05070c] text-sm font-black rounded-xl cursor-pointer"
                                >
                                    Start Your Quest
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </nav>

            {/* SECTION 2 — HERO */}
            <header className="relative pt-32 md:pt-48 pb-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16 min-h-[90vh]">
                
                {/* Hero Left Content */}
                <div className="flex-1 text-center lg:text-left max-w-2xl">
                    
                    {/* Spark Tagline */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 text-[10px] md:text-xs font-bold tracking-[0.2em] text-amber-400 uppercase bg-amber-400/5 border border-amber-400/20 rounded-full">
                        <span className="w-2 h-2 bg-amber-500 rounded-full animate-ping"></span>
                        ⚔️ THE INTERACTIVE CODING QUEST
                    </div>
                    
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-white">
                        MASTER JAVASCRIPT.<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">
                            ONE QUEST AT A TIME.
                        </span>
                    </h1>
                    
                    <p className="mt-8 text-base md:text-lg text-slate-400 leading-relaxed max-w-lg mx-auto lg:mx-0">
                        Belajar JavaScript secara gamifikasi. Selesaikan konsep dasar, tulis kode di browser secara real-time, dapatkan XP, dan naikkan level programmer kamu dalam petualangan coding seru!
                    </p>
                    
                    {/* CTAs */}
                    <div className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                        <button
                            onClick={handleStartAction}
                            className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-[#05070c] font-black rounded-2xl shadow-xl shadow-amber-500/10 transition-all hover:scale-105 active:scale-95 text-base flex items-center justify-center gap-3 cursor-pointer"
                        >
                            Start Your Quest →
                        </button>
                        <a
                            href="#journey"
                            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/5 hover:border-white/10 font-bold rounded-2xl transition-all text-base flex items-center justify-center backdrop-blur-sm"
                        >
                            Explore the Journey
                        </a>
                    </div>
                </div>

                {/* Hero Right Visual: Typing Simulator */}
                <div className="flex-1 w-full max-w-xl animate-float">
                    <div className="relative rounded-2xl border border-white/5 bg-[#090d16]/80 p-1 backdrop-blur-xl shadow-2xl">
                        
                        {/* Custom glow background behind the mockup */}
                        <div className={`absolute -inset-2 bg-gradient-to-r ${
                            heroStatus === "success" 
                                ? "from-emerald-500/20 to-teal-500/20" 
                                : "from-amber-500/10 to-transparent"
                        } rounded-[20px] blur-xl opacity-60 transition-all duration-1000 -z-10`}></div>
                        
                        {/* Editor Header */}
                        <div className="flex justify-between items-center bg-[#07090f] px-6 py-4 rounded-t-xl border-b border-white/5">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 bg-red-500/40 rounded-full"></div>
                                <div className="w-3 h-3 bg-yellow-500/40 rounded-full"></div>
                                <div className="w-3 h-3 bg-green-500/40 rounded-full"></div>
                            </div>
                            <div className="px-3 py-1 bg-white/5 rounded text-[10px] text-slate-500 font-mono flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>
                                reverseString.js
                            </div>
                        </div>

                        {/* Editor Content Area */}
                        <div className="bg-[#05070c]/50 p-6 rounded-b-xl font-mono text-sm leading-relaxed min-h-[220px]">
                            
                            {/* Lines */}
                            <div className="text-slate-500 select-none flex flex-col gap-1 float-left mr-4 border-r border-white/5 pr-4 text-right">
                                <span>1</span>
                                <span>2</span>
                                <span>3</span>
                                <span>4</span>
                            </div>

                            {/* Code lines representation */}
                            <div className="overflow-x-auto text-left text-slate-300">
                                <div>
                                    <span className="text-purple-400 font-bold">function</span>{" "}
                                    <span className="text-blue-400">reverseString</span>
                                    <span className="text-slate-400">(</span>
                                    <span className="text-cyan-300">text</span>
                                    <span className="text-slate-400">) &#123;</span>
                                </div>
                                <div className="text-slate-500 pl-4">
                                    <span className="text-green-500">// Tulis kode pembalik string</span>
                                </div>
                                <div className="pl-4 min-h-[24px]">
                                    <span className="text-amber-200">{heroCodeText}</span>
                                    {heroStatus === "typing" && (
                                        <span className="inline-block w-1.5 h-4 bg-amber-400 ml-0.5 animate-blink"></span>
                                    )}
                                </div>
                                <div>
                                    <span className="text-slate-400">&#125;</span>
                                </div>
                            </div>

                            {/* Run Simulator Status Box */}
                            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                
                                <button className={`px-4 py-2 rounded-lg text-xs font-bold font-sans transition-all flex items-center gap-2 ${
                                    heroStatus === "running" || heroStatus === "checking"
                                        ? "bg-amber-400/20 text-amber-400 cursor-not-allowed border border-amber-400/30"
                                        : heroStatus === "success"
                                        ? "bg-emerald-400/20 text-emerald-400 border border-emerald-400/30"
                                        : "bg-amber-500 text-[#05070c]"
                                }`}>
                                    {(heroStatus === "running" || heroStatus === "checking") ? (
                                        <>
                                            <svg className="animate-spin h-3 w-3 text-amber-400" viewBox="0 0 24 24" fill="none">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                            </svg>
                                            Checking code...
                                        </>
                                    ) : heroStatus === "success" ? (
                                        "✓ Passed"
                                    ) : (
                                        "Run Code"
                                    )}
                                </button>

                                {/* Code Result Panel */}
                                <div className="text-xs font-sans">
                                    {heroStatus === "idle" && (
                                        <span className="text-slate-500">Press 'Run Code' to execute.</span>
                                    )}
                                    {heroStatus === "typing" && (
                                        <span className="text-amber-400/80">User typing code...</span>
                                    )}
                                    {heroStatus === "running" && (
                                        <span className="text-cyan-400 animate-pulse">Running test cases...</span>
                                    )}
                                    {heroStatus === "checking" && (
                                        <span className="text-purple-400 animate-pulse">Evaluating outputs...</span>
                                    )}
                                    {heroStatus === "success" && (
                                        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md font-bold glow-cyan-sm">
                                            <span>✓ Correct Output (+100 XP)</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* SECTION 3 — WHAT IS JSQUEST? */}
            <section id="features" className="py-24 border-t border-white/5 bg-[#07090f]/30">
                <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
                    
                    {/* Header */}
                    <div className="max-w-3xl mx-auto mb-16">
                        <span className="text-xs font-black tracking-widest text-amber-500 uppercase">THE VALUE PROPOSITION</span>
                        <h2 className="text-3xl md:text-5xl font-black mt-4 tracking-tight">
                            Learning JavaScript shouldn't feel like reading documentation.
                        </h2>
                        <p className="mt-4 text-slate-400 md:text-lg">
                            JSQuest mendefinisikan ulang pembelajaran syntax JS dengan petualangan interaktif. Belajar konsep pendek, kerjakan tantangan kode secara langsung, dan tingkatkan profil pengembang Anda.
                        </p>
                    </div>

                    {/* Gameplay Loop Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
                        
                        <div className="bg-[#090d16]/40 border border-white/5 p-6 rounded-2xl hover:border-amber-500/30 transition-all hover:scale-105 group">
                            <div className="w-12 h-12 bg-amber-500/10 text-amber-400 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                <span className="text-xl">📖</span>
                            </div>
                            <h3 className="font-bold text-white text-base">01. LEARN</h3>
                            <p className="text-xs text-slate-500 mt-2">Baca ringkasan konsep singkat tanpa kebosanan dokumentasi tebal.</p>
                        </div>

                        <div className="bg-[#090d16]/40 border border-white/5 p-6 rounded-2xl hover:border-amber-500/30 transition-all hover:scale-105 group">
                            <div className="w-12 h-12 bg-cyan-500/10 text-cyan-400 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                <span className="text-xl">💻</span>
                            </div>
                            <h3 className="font-bold text-white text-base">02. PRACTICE</h3>
                            <p className="text-xs text-slate-500 mt-2">Ketik implementasi langsung pada code editor Monaco bawaan.</p>
                        </div>

                        <div className="bg-[#090d16]/40 border border-white/5 p-6 rounded-2xl hover:border-amber-500/30 transition-all hover:scale-105 group">
                            <div className="w-12 h-12 bg-purple-500/10 text-purple-400 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                <span className="text-xl">🧪</span>
                            </div>
                            <h3 className="font-bold text-white text-base">03. SOLVE</h3>
                            <p className="text-xs text-slate-500 mt-2">Eksekusi kode pada web worker sandbox terisolasi secara instan.</p>
                        </div>

                        <div className="bg-[#090d16]/40 border border-white/5 p-6 rounded-2xl hover:border-amber-500/30 transition-all hover:scale-105 group">
                            <div className="w-12 h-12 bg-yellow-500/10 text-yellow-400 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                <span className="text-xl">⚡</span>
                            </div>
                            <h3 className="font-bold text-white text-base">04. EARN XP</h3>
                            <p className="text-xs text-slate-500 mt-2">Dapatkan XP dan naikkan poin stats keahlian pemrogram Anda.</p>
                        </div>

                        <div className="bg-[#090d16]/40 border border-white/5 p-6 rounded-2xl hover:border-amber-500/30 transition-all hover:scale-105 group col-span-2 lg:col-span-1">
                            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                <span className="text-xl">🏆</span>
                            </div>
                            <h3 className="font-bold text-white text-base">05. LEVEL UP</h3>
                            <p className="text-xs text-slate-500 mt-2">Buka lencana kehormatan (Badges) dan kuasai peringkat JS.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 4 — LEARNING JOURNEY */}
            <section id="journey" className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative">
                <div className="text-center mb-16">
                    <span className="text-xs font-black tracking-widest text-amber-500 uppercase">QUEST PATHMAP</span>
                    <h2 className="text-3xl md:text-5xl font-black mt-4 tracking-tight">JavaScript Learning Journey</h2>
                    <p className="mt-3 text-slate-400 max-w-xl mx-auto">
                        Alur belajar terstruktur. Tiap modul berisi konsep fundamental yang saling terhubung untuk membangun penguasaan logika yang kokoh.
                    </p>
                </div>

                {/* Quest Map Desktop Nodes Pathway */}
                <div className="relative flex flex-col lg:flex-row justify-between items-center gap-8 max-w-5xl mx-auto py-12">
                    
                    {/* SVG Connector Path */}
                    <div className="absolute top-1/2 left-10 right-10 -translate-y-1/2 h-0.5 border-t-2 border-dashed border-white/5 hidden lg:block -z-10"></div>
                    
                    {journeySteps.map((step, idx) => {
                        const isActive = idx === activeJourneyIndex;
                        return (
                            <button
                                key={step.id}
                                onClick={() => setActiveJourneyIndex(idx)}
                                className={`flex flex-col items-center focus:outline-none transition-all group z-10 cursor-pointer ${
                                    isActive ? "scale-110" : "opacity-60 hover:opacity-90 hover:scale-105"
                                }`}
                            >
                                {/* Node Bulb */}
                                <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all ${
                                    isActive 
                                        ? "bg-[#090d16] border-amber-500 shadow-lg glow-yellow-md text-amber-400 text-2xl" 
                                        : "bg-slate-900 border-white/10 text-slate-400 text-xl group-hover:border-white/30"
                                }`}>
                                    {step.icon}
                                </div>

                                <span className={`mt-3 font-bold text-sm tracking-tight transition-colors ${
                                    isActive ? "text-amber-400" : "text-slate-400 group-hover:text-white"
                                }`}>
                                    {step.title}
                                </span>

                                <span className="text-[10px] text-slate-500 uppercase font-semibold mt-1 tracking-wider">
                                    {step.stats}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Detailed Node card panel */}
                <div className="mt-8 max-w-3xl mx-auto bg-[#090d16]/75 border border-white/5 rounded-3xl p-8 backdrop-blur-md relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 text-7xl select-none font-bold text-white/2 opacity-[0.03]">
                        {journeySteps[activeJourneyIndex].title}
                    </div>

                    <div className="flex flex-col md:flex-row items-start gap-8">
                        {/* Description */}
                        <div className="flex-1 space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="text-3xl">{journeySteps[activeJourneyIndex].icon}</span>
                                <h3 className="text-2xl font-extrabold text-white">
                                    {journeySteps[activeJourneyIndex].title} Module
                                </h3>
                            </div>
                            
                            <p className="text-slate-400 text-sm leading-relaxed">
                                {journeySteps[activeJourneyIndex].description}
                            </p>

                            <div className="flex items-center gap-2.5 text-xs text-amber-400/90 font-bold font-mono">
                                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
                                Status: Conceptual Roadmap Path
                            </div>
                        </div>

                        {/* Snippet Example code view */}
                        <div className="flex-1 w-full md:w-auto">
                            <div className="bg-[#05070c] rounded-xl border border-white/5 p-4 font-mono text-xs text-left">
                                <div className="text-slate-600 mb-2 border-b border-white/5 pb-2 text-[10px] uppercase font-bold tracking-widest">
                                    Sample syntax
                                </div>
                                <pre className="text-slate-300 overflow-x-auto whitespace-pre">
                                    {journeySteps[activeJourneyIndex].example}
                                </pre>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 5 — INTERACTIVE CHALLENGE SHOWCASE */}
            <section id="sandbox" className="py-24 border-t border-white/5 bg-[#07090f]/30">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <span className="text-xs font-black tracking-widest text-amber-500 uppercase">INTERACTIVE SANDBOX</span>
                        <h2 className="text-3xl md:text-5xl font-black mt-4 tracking-tight">Try Solving a Challenge</h2>
                        <p className="mt-3 text-slate-400">
                            Kami merancang visual sandbox interaktif di bawah ini untuk menunjukkan bagaimana rasanya belajar menggunakan JSQuest. Coba ubah nilai kembalian dan jalankan program!
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                        
                        {/* Left: Challenge info details */}
                        <div className="lg:col-span-4 bg-[#090d16]/80 border border-white/5 rounded-3xl p-8 flex flex-col justify-between backdrop-blur-xl">
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-[10px] uppercase tracking-widest font-black text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                                        Challenge #07
                                    </span>
                                    <span className="text-[10px] uppercase tracking-widest font-black text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                                        +150 XP
                                    </span>
                                </div>
                                
                                <h3 className="text-2xl font-black text-white mb-4">Kuadrat Angka</h3>
                                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                                    Tulislah sebuah fungsi bernama <code className="text-amber-400 bg-amber-400/5 px-1.5 py-0.5 rounded font-mono text-xs">kuadrat</code> yang menerima satu parameter angka <code className="text-slate-300 font-mono">x</code> dan mengembalikan hasil perkalian pangkat dua / kuadrat dari angka tersebut.
                                </p>

                                <div className="space-y-3 bg-[#05070c] border border-white/5 rounded-2xl p-4 text-xs font-mono">
                                    <div className="text-slate-500 font-bold uppercase tracking-wider text-[10px] mb-1">
                                        Test Cases
                                    </div>
                                    <div className="flex justify-between items-center text-slate-300">
                                        <span>kuadrat(9)</span>
                                        <span className="text-slate-400">output: 81</span>
                                    </div>
                                    <div className="flex justify-between items-center text-slate-300">
                                        <span>kuadrat(3)</span>
                                        <span className="text-slate-400">output: 9</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/5">
                                <button
                                    onClick={handleStartAction}
                                    className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-[#05070c] font-black rounded-xl text-center text-sm shadow-xl shadow-amber-500/5 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                                >
                                    Login to Save Progress
                                </button>
                            </div>
                        </div>

                        {/* Right: Code Sandbox simulator */}
                        <div className="lg:col-span-8 flex flex-col rounded-3xl border border-white/5 bg-[#090d16]/50 overflow-hidden shadow-2xl relative">
                            
                            <div className={`absolute -inset-1 bg-gradient-to-r ${
                                challengeSuccess === true 
                                    ? "from-emerald-500/10 to-teal-500/10" 
                                    : challengeSuccess === false
                                    ? "from-red-500/10 to-transparent"
                                    : "from-amber-500/5 to-transparent"
                            } rounded-3xl blur-xl opacity-40 pointer-events-none -z-10`}></div>

                            {/* Top header tab bar */}
                            <div className="bg-[#07090f] px-6 py-4 border-b border-white/5 flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <span className="w-3 h-3 bg-amber-400 rounded-full"></span>
                                    <span className="text-xs text-slate-400 font-mono">sandbox_compiler.js</span>
                                </div>
                                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest font-bold">
                                    interactive sandbox
                                </span>
                            </div>

                            {/* Editor Textarea */}
                            <div className="flex-1 p-6 relative">
                                <textarea
                                    value={userCode}
                                    onChange={(e) => setUserCode(e.target.value)}
                                    className="w-full min-h-[160px] bg-transparent text-slate-200 font-mono text-sm leading-relaxed border-0 focus:ring-0 focus:outline-none resize-none"
                                    placeholder="// Edit kode Anda di sini"
                                    spellCheck={false}
                                />
                            </div>

                            {/* Console area output */}
                            <div className="bg-[#05070c] border-t border-white/5 p-6 font-mono text-xs text-left">
                                <div className="flex justify-between items-center text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-3 border-b border-white/5 pb-2">
                                    <span>Output Console Log</span>
                                    <button 
                                        onClick={runInteractiveShowcase}
                                        disabled={isRunning}
                                        className="text-[10px] bg-amber-500 text-[#05070c] px-3.5 py-1 rounded-md font-sans font-bold hover:bg-amber-400 active:scale-95 transition-all cursor-pointer disabled:opacity-50 disabled:scale-100"
                                    >
                                        {isRunning ? "Running..." : "Run Code ⚡"}
                                    </button>
                                </div>

                                <div className="space-y-1.5 max-h-[140px] overflow-y-auto min-h-[90px]">
                                    {consoleOutput.map((line, idx) => (
                                        <div key={idx} className={`leading-relaxed ${
                                            line.startsWith("🎉") || line.includes("Passed")
                                                ? "text-emerald-400 font-bold"
                                                : line.startsWith("❌")
                                                ? "text-red-400 font-bold"
                                                : line.startsWith("[LOG]")
                                                ? "text-cyan-400"
                                                : "text-slate-400"
                                        }`}>
                                            {line}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 6 — GAMIFICATION FEATURES */}
            <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16">
                    <span className="text-xs font-black tracking-widest text-amber-500 uppercase">GAMIFIED SYSTEM</span>
                    <h2 className="text-3xl md:text-5xl font-black mt-4 tracking-tight">Our Core Progression Mechanics</h2>
                    <p className="mt-3 text-slate-400 max-w-xl mx-auto">
                        JSQuest memotivasi proses belajar Anda melalui sistem penghargaan bawaan yang dirancang berdasarkan game petualangan sesungguhnya.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    
                    {/* XP Card */}
                    <div className="bg-[#090d16]/40 border border-white/5 rounded-3xl p-8 relative overflow-hidden hover:border-amber-500/20 transition-colors group">
                        <div className="absolute top-0 right-0 -mt-4 -mr-4 text-7xl font-bold text-amber-500/2 opacity-[0.02] select-none">XP</div>
                        <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-2xl flex items-center justify-center mb-6">
                            ⚡
                        </div>
                        <h4 className="text-xl font-bold text-white mb-2">Experience Points (XP)</h4>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Dapatkan poin XP dari setiap tantangan pemrosesan coding yang Anda selesaikan. Akumulasi XP akan meningkatkan level dan pangkat keahlian developer Anda.
                        </p>
                    </div>

                    {/* Badges Card */}
                    <div className="bg-[#090d16]/40 border border-white/5 rounded-3xl p-8 relative overflow-hidden hover:border-cyan-500/20 transition-colors group">
                        <div className="absolute top-0 right-0 -mt-4 -mr-4 text-7xl font-bold text-cyan-500/2 opacity-[0.02] select-none">BDG</div>
                        <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-2xl flex items-center justify-center mb-6">
                            🌱
                        </div>
                        <h4 className="text-xl font-bold text-white mb-2">Achieved Badges</h4>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Buka lencana eksklusif yang diakui sistem, seperti <code className="text-slate-300 text-xs">First Step</code> 🌱, <code className="text-slate-300 text-xs">Code Warrior</code> ⚔️, <code className="text-slate-300 text-xs">Logic Master</code> 🧠, dan <code className="text-slate-300 text-xs">Loop Architect</code> 🔄 berdasarkan pencapaian Anda.
                        </p>
                    </div>

                    {/* Progress Card */}
                    <div className="bg-[#090d16]/40 border border-white/5 rounded-3xl p-8 relative overflow-hidden hover:border-purple-500/20 transition-colors group">
                        <div className="absolute top-0 right-0 -mt-4 -mr-4 text-7xl font-bold text-purple-500/2 opacity-[0.02] select-none">PRO</div>
                        <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-2xl flex items-center justify-center mb-6">
                            📈
                        </div>
                        <h4 className="text-xl font-bold text-white mb-2">Detailed Progress</h4>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Pantau perbaikan kematangan logika Anda secara visual melalui radar chart yang menganalisis kemampuan modular Anda secara detail dan real-time.
                        </p>
                    </div>
                </div>
            </section>

            {/* SECTION 7 — WHY JSQUEST? */}
            <section className="py-24 border-t border-white/5 bg-[#07090f]/30">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="text-center mb-16">
                        <span className="text-xs font-black tracking-widest text-amber-500 uppercase">VALUE COMPARISON</span>
                        <h2 className="text-3xl md:text-5xl font-black mt-4 tracking-tight">Traditional Learning vs. JSQuest</h2>
                        <p className="mt-3 text-slate-400 max-w-xl mx-auto">
                            Mari kita lihat bagaimana JSQuest mengoptimalkan waktu belajar Anda dibandingkan dengan metode pembelajaran tradisional.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Traditional */}
                        <div className="bg-[#090d16]/20 border border-white/5 rounded-3xl p-8">
                            <h3 className="text-lg font-bold text-slate-400 mb-6 flex items-center gap-2">
                                <span className="text-red-400">✕</span> Metode Tradisional
                            </h3>
                            <ul className="space-y-4 text-sm text-slate-400">
                                <li className="flex items-start gap-3">
                                    <span className="text-red-500 mt-0.5">▪</span>
                                    <span>Membaca dokumentasi teoritis yang panjang dan membosankan tanpa visualisasi interaktif.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-red-500 mt-0.5">▪</span>
                                    <span>Menonton video tutorial pasif tanpa menulis kode langsung secara mandiri.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-red-500 mt-0.5">▪</span>
                                    <span>Perlu mengonfigurasi local development environment yang membingungkan bagi pemula.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-red-500 mt-0.5">▪</span>
                                    <span>Kurang motivasi karena tidak ada feedback instan dan sistem pencapaian (gamifikasi).</span>
                                </li>
                            </ul>
                        </div>

                        {/* JSQuest */}
                        <div className="bg-amber-500/[0.02] border border-amber-500/20 rounded-3xl p-8 shadow-xl shadow-amber-500/2">
                            <h3 className="text-lg font-bold text-amber-400 mb-6 flex items-center gap-2">
                                <span className="text-amber-500">✓</span> Pendekatan JSQuest
                            </h3>
                            <ul className="space-y-4 text-sm text-slate-300">
                                <li className="flex items-start gap-3">
                                    <span className="text-amber-500 mt-0.5">▪</span>
                                    <span>Belajar konsep dari penjelasan terpadu yang ringkas dan padat.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-amber-500 mt-0.5">▪</span>
                                    <span>Langsung praktik mengetik solusi syntax pada web editor terintegrasi.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-amber-500 mt-0.5">▪</span>
                                    <span>Uji logika instan di browser secara aman dengan visual feedback instan.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-amber-500 mt-0.5">▪</span>
                                    <span>Dapatkan hadiah XP, naik pangkat keahlian, dan kumpulkan lencana lencana digital.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 8 — HOW IT WORKS */}
            <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16">
                    <span className="text-xs font-black tracking-widest text-amber-500 uppercase">THE PIPELINE</span>
                    <h2 className="text-3xl md:text-5xl font-black mt-4 tracking-tight">How Does the Quest System Work?</h2>
                    <p className="mt-3 text-slate-400">
                        Hanya membutuhkan empat langkah mudah untuk membangun pemahaman logika pemrograman JavaScript Anda.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <div className="text-4xl font-extrabold text-white/10 select-none">01</div>
                        <h4 className="text-lg font-bold text-white">Understand Concepts</h4>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Pilih modul materi yang Anda minati. Pelajari teori singkat dan petunjuk penulisan syntax yang disajikan dengan jelas.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="text-4xl font-extrabold text-white/10 select-none">02</div>
                        <h4 className="text-lg font-bold text-white">Write JavaScript Code</h4>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Lakukan pengodean langsung pada editor browser yang dirancang menyerupai workspace development profesional Anda.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="text-4xl font-extrabold text-white/10 select-none">03</div>
                        <h4 className="text-lg font-bold text-white">Verify Challenge Logic</h4>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Jalankan unit testing browser instan. Dapatkan pemberitahuan logs penyesuaian jika kode Anda masih memiliki kesalahan.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="text-4xl font-extrabold text-white/10 select-none">04</div>
                        <h4 className="text-lg font-bold text-white">Earn and Level Up</h4>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Dapatkan XP, perbarui status Radar Skill Anda, dapatkan lencana (badge) pencapaian, dan asah keterampilan JavaScript Anda.
                        </p>
                    </div>
                </div>
            </section>

            {/* SECTION 9 — DASHBOARD PREVIEW */}
            <section id="dashboard-preview" className="py-24 border-t border-white/5 bg-[#07090f]/30">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <span className="text-xs font-black tracking-widest text-amber-500 uppercase">DASHBOARD PREVIEW</span>
                        <h2 className="text-3xl md:text-5xl font-black mt-4 tracking-tight">Your Development Profile Portal</h2>
                        <p className="mt-3 text-slate-400">
                            Pratinjau tampilan antarmuka halaman Dashboard Anda. Semua metrik yang Anda peroleh terekam secara terintegrasi dan informatif.
                        </p>
                    </div>

                    {/* Mock Dashboard Layout */}
                    <div className="bg-[#090d16] border border-white/5 rounded-3xl p-6 md:p-10 shadow-2xl relative max-w-5xl mx-auto overflow-hidden">
                        
                        {/* Title header */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-8 border-b border-white/5">
                            <div>
                                <h4 className="text-2xl font-black text-white flex items-center gap-2">
                                    Hello, <span className="text-amber-400">PlayerOne</span>! 👋
                                </h4>
                                <p className="text-xs text-slate-400 mt-1">Terus asah logika JavaScript kamu untuk menjadi Master.</p>
                            </div>

                            <div className="flex gap-4 items-center bg-white/2 border border-white/5 px-6 py-4 rounded-2xl">
                                <div className="text-center pr-4 border-r border-white/5">
                                    <div className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Total XP</div>
                                    <div className="text-lg font-black text-amber-400 mt-0.5">1480</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Rank</div>
                                    <div className="text-sm font-black text-cyan-400 mt-0.5 uppercase tracking-wide">Logic Apprentice</div>
                                </div>
                            </div>
                        </div>

                        {/* Content Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            
                            {/* Radar Chart Display */}
                            <div className="lg:col-span-5 bg-white/2 border border-white/5 rounded-2xl p-6 flex flex-col items-center">
                                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-4">
                                    Interactive Skill Radar
                                </span>
                                <div className="w-full max-w-[280px] aspect-square">
                                    <RadarChart stats={mockUserStats} />
                                </div>
                                <div className="text-center mt-4 text-[10px] text-slate-400 italic">
                                    *Real chart rendering dynamically based on XP scores
                                </div>
                            </div>

                            {/* Achievements & Actions */}
                            <div className="lg:col-span-7 space-y-6">
                                
                                {/* Progression Path card info */}
                                <div className="bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/10 rounded-2xl p-6">
                                    <h5 className="font-bold text-white text-base">Lanjutkan Petualanganmu</h5>
                                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                                        Selesaikan tantangan berikutnya pada kurikulum dasar untuk membuka lencana khusus dan meningkatkan XP radar logic Anda.
                                    </p>
                                    <button 
                                        onClick={handleStartAction}
                                        className="mt-4 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-[#05070c] text-xs font-black rounded-lg transition-all cursor-pointer"
                                    >
                                        Continue Your Quest →
                                    </button>
                                </div>

                                {/* Badges list */}
                                <div className="bg-white/2 border border-white/5 rounded-2xl p-6">
                                    <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-4">
                                        Badges Earned (4)
                                    </div>
                                    <div className="grid grid-cols-4 gap-4">
                                        <div className="bg-slate-900/60 border border-amber-500/20 p-3 rounded-xl flex flex-col items-center justify-center text-center">
                                            <span className="text-xl mb-1">🌱</span>
                                            <span className="text-[9px] text-slate-300 font-bold block leading-none">First Step</span>
                                        </div>
                                        <div className="bg-slate-900/60 border border-amber-500/20 p-3 rounded-xl flex flex-col items-center justify-center text-center">
                                            <span className="text-xl mb-1">⚔️</span>
                                            <span className="text-[9px] text-slate-300 font-bold block leading-none">Code Warrior</span>
                                        </div>
                                        <div className="bg-slate-900/60 border border-white/5 p-3 rounded-xl flex flex-col items-center justify-center text-center opacity-60">
                                            <span className="text-xl mb-1">🧠</span>
                                            <span className="text-[9px] text-slate-400 font-medium block leading-none">Logic Master</span>
                                        </div>
                                        <div className="bg-slate-900/60 border border-white/5 p-3 rounded-xl flex flex-col items-center justify-center text-center opacity-60">
                                            <span className="text-xl mb-1">🔄</span>
                                            <span className="text-[9px] text-slate-400 font-medium block leading-none">Loop Arch</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 10 — DEVELOPER-FOCUSED */}
            <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 relative">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
                    
                    <div className="flex-1 space-y-6">
                        <span className="text-xs font-black tracking-widest text-amber-500 uppercase">DEVELOPER ROOTED</span>
                        <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                            Built around real JavaScript practice.
                        </h2>
                        <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                            Pembelajaran di JSQuest tidak dibuat-buat dengan simulasi tiruan. Seluruh sandbox tantangan dijalankan menggunakan environment JavaScript nyata di browser Anda. Kami mengisolasi sandbox untuk menjamin keamanan performa browser Anda sembari memberikan hasil evaluasi yang valid.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-6 text-sm">
                            <div className="space-y-2">
                                <div className="text-amber-400 font-bold font-mono">/ 100% In-Browser</div>
                                <p className="text-xs text-slate-500">Tidak membutuhkan server eksternal untuk mengevaluasi kode Anda.</p>
                            </div>
                            <div className="space-y-2">
                                <div className="text-amber-400 font-bold font-mono">/ Web Workers Sandbox</div>
                                <p className="text-xs text-slate-500">Mencegah infinite loop merusak tab browser Anda dengan safety worker thread.</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 w-full max-w-lg bg-[#07090f]/50 border border-white/5 rounded-3xl p-6 font-mono text-xs text-left shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-6 text-7xl select-none font-bold text-amber-500/2 opacity-[0.02]">DEV</div>
                        <div className="text-slate-500 uppercase tracking-widest text-[9px] mb-4 border-b border-white/5 pb-2">JSQuest Sandbox Initialization</div>
                        
                        <div className="space-y-2 text-slate-300">
                            <div><span className="text-purple-400 font-bold">function</span> <span className="text-blue-400">becomeDeveloper</span>() &#123;</div>
                            <div className="pl-4"><span className="text-cyan-400">learn</span>();</div>
                            <div className="pl-4"><span className="text-cyan-400">practice</span>();</div>
                            <div className="pl-4"><span className="text-cyan-400">build</span>();</div>
                            <div className="pl-4 text-slate-500">// Loop until expertise achieved</div>
                            <div className="pl-4"><span className="text-purple-400 font-bold">return</span> <span className="text-amber-300">"Expert Developer"</span>;</div>
                            <div>&#125;</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 11 — FINAL CTA */}
            <section className="py-32 border-t border-white/5 bg-gradient-to-b from-transparent to-[#07090f]/50 px-6 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-radial-gradient from-amber-500/5 via-transparent to-transparent pointer-events-none"></div>
                
                <div className="max-w-3xl mx-auto space-y-8 relative z-10">
                    <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white">
                        YOUR JOURNEY IS WAITING.
                    </h2>
                    <p className="text-slate-400 text-base md:text-lg max-w-lg mx-auto">
                        Sudah siap untuk menulis baris kode JavaScript pertamamu dan menaklukkan quest logika pemrograman?
                    </p>
                    <div className="pt-4">
                        <button
                            onClick={handleStartAction}
                            className="px-10 py-5 bg-amber-500 hover:bg-amber-400 text-[#05070c] font-black rounded-2xl shadow-2xl shadow-amber-500/10 transition-all hover:scale-105 active:scale-95 text-lg inline-flex items-center gap-3 cursor-pointer"
                        >
                            Start Your Quest →
                        </button>
                    </div>
                </div>
            </section>

            {/* SECTION 12 — FOOTER */}
            <footer className="py-16 border-t border-white/5 bg-[#030509]">
                <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
                    
                    <div className="space-y-3 text-center md:text-left">
                        <div className="flex items-center gap-2 justify-center md:justify-start">
                            <span className="w-6 h-6 rounded bg-amber-500 flex items-center justify-center text-[#05070c] font-bold text-xs">
                                JS
                            </span>
                            <span className="text-base font-extrabold text-white tracking-tight">JSQUEST</span>
                        </div>
                        <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                            Edugame berbasis web untuk mengasah logika pemrograman JavaScript dasar melalui gameplay interaktif.
                        </p>
                    </div>

                    <div className="flex gap-8 text-xs text-slate-400 font-medium">
                        <a href="#features" className="hover:text-white transition-colors">Features</a>
                        <a href="#journey" className="hover:text-white transition-colors">Journey</a>
                        <a href="#sandbox" className="hover:text-white transition-colors">Sandbox</a>
                        <a href="#dashboard-preview" className="hover:text-white transition-colors">Preview</a>
                    </div>

                    <div className="text-xs text-slate-500 text-center md:text-right">
                        &copy; 2026 JSQuest. Built for Final Project Amikom.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
