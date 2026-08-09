import { useEffect, useState } from "react";
import axios from "axios";
import RadarChart from "../components/RadarChart";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser && storedUser.id) {
            axios
                .get(`http://localhost:5000/api/auth/me/${storedUser.id}`)
                .then((res) => {
                    setUser(res.data);
                    setLoading(false);
                })
                .catch((err) => {
                    console.error(err);
                    setLoading(false);
                });
        } else {
            setLoading(false);
            navigate("/");
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    // Fungsi sederhana untuk menentukan "Rank" berdasarkan total XP
    const getRank = (xp) => {
        if (xp < 500)
            return { title: "Junior Scripter", color: "text-slate-400" };
        if (xp < 1500)
            return { title: "Logic Apprentice", color: "text-cyan-400" };
        return { title: "JS Wizard", color: "text-yellow-400" };
    };

    if (loading)
        return (
            <div className="h-screen bg-[#0f172a] flex items-center justify-center text-cyan-400 font-mono">
                LOADING_USER_DATA...
            </div>
        );

    if (!user)
        return (
            <div className="h-screen bg-[#0f172a] flex flex-col items-center justify-center text-white font-mono p-4">
                <h1 className="text-xl font-black text-red-500 mb-4">Gagal memuat profil user</h1>
                <p className="text-slate-400 mb-8">Terjadi kesalahan saat mengambil data dari server atau sesi berakhir.</p>
                <Link to="/" className="px-6 py-2 bg-cyan-600 text-white rounded-full font-bold">Kembali ke Home</Link>
            </div>
        );

    const rank = getRank(user.xp);

    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-8 font-sans">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                    <div className="flex flex-col md:flex-row md:items-center gap-6 justify-between w-full md:w-auto">
                        <div>
                            <h1 className="text-4xl font-black mb-2">
                                Hello,{" "}
                                <span className="text-cyan-400">
                                    {user.username}
                                </span>
                                !
                            </h1>
                            <p className="text-slate-400">
                                Terus asah logika JavaScript kamu untuk menjadi Master.
                            </p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="px-5 py-2 bg-red-600/20 text-red-400 border border-red-500/30 hover:bg-red-600 hover:text-white rounded-xl text-xs font-black transition-all active:scale-95 cursor-pointer md:ml-4"
                        >
                            LOGOUT ✕
                        </button>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-6 rounded-[32px] backdrop-blur-xl flex items-center gap-6">
                        <div className="text-center px-4 border-r border-white/10">
                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-1">
                                Total XP
                            </p>
                            <p className="text-2xl font-black text-white">
                                {user.xp}
                            </p>
                        </div>
                        <div className="text-center px-4">
                            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-1">
                                Rank
                            </p>
                            <p
                                className={`text-lg font-black uppercase ${rank.color}`}
                            >
                                {rank.title}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Kolom Kiri: Radar Chart (Visualisasi Skripsi) */}
                    <div className="lg:col-span-1 bg-white/5 border border-white/10 rounded-[40px] p-8 flex flex-col items-center">
                        <h3 className="text-xs uppercase tracking-[0.2em] text-cyan-500 font-black mb-8">
                            Skill Radar
                        </h3>
                        <div className="w-full aspect-square">
                            <RadarChart stats={user.stats || {}} />
                        </div>
                        <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                            {Object.entries(user.stats || {}).map(([key, value]) => (
                                <div
                                    key={key}
                                    className="bg-black/20 p-3 rounded-2xl border border-white/5"
                                >
                                    <p className="text-[10px] text-slate-500 uppercase font-bold">
                                        {key}
                                    </p>
                                    <p className="text-sm font-bold text-white">
                                        {value} XP
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Kolom Kanan: Progres & Navigation */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 border border-cyan-500/20 rounded-[40px] p-10 relative overflow-hidden group">
                            <div className="relative z-10">
                                <h2 className="text-3xl font-black mb-4">
                                    Lanjutkan Petualanganmu
                                </h2>
                                <p className="text-slate-300 mb-8 max-w-md leading-relaxed">
                                    Selesaikan tantangan berikutnya untuk
                                    membuka badge baru dan meningkatkan posisi
                                    kamu di leaderboard.
                                </p>
                                <Link
                                    to="/home"
                                    className="inline-block px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-[#0f172a] font-black rounded-2xl transition-all active:scale-95"
                                >
                                    MULAI CODING SEKARANG →
                                </Link>
                            </div>
                            <div className="absolute -right-10 -bottom-10 text-[180px] font-black text-white/5 select-none group-hover:rotate-12 transition-transform duration-700">
                                JS
                            </div>
                        </div>

                        {/* Recent Activity / Badges (Coming Soon) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Ganti bagian Badges Earned dengan ini */}
                            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8">
                                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6">
                                    Badges Earned ({user.badges?.length || 0})
                                </h4>
                                <div className="flex flex-wrap gap-4">
                                    {user.badges && user.badges.length > 0 ? (
                                        user.badges.map((badge, index) => (
                                            <div
                                                key={index}
                                                className="group relative flex items-center justify-center w-14 h-14 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl hover:bg-cyan-500/20 transition-all cursor-help"
                                                title={badge.name}
                                            >
                                                <span className="text-2xl">
                                                    {badge.icon}
                                                </span>
                                                {/* Tooltip sederhana */}
                                                <div className="absolute -top-10 scale-0 group-hover:scale-100 transition-all bg-slate-800 text-[10px] px-2 py-1 rounded-lg border border-white/10 whitespace-nowrap">
                                                    {badge.name}
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="italic text-sm text-slate-600">
                                            Selesaikan tantangan untuk
                                            mendapatkan badge...
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8">
                                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6">
                                    Learning Streak
                                </h4>
                                <div className="text-2xl font-black">
                                    🔥 1 Day
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
