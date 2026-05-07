import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Home = () => {
    const [challenges, setChallenges] = useState([]);
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        // Ambil data user dari localStorage untuk pengecekan status selesai
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser) {
            setUserId(storedUser.id);
        }

        axios
            .get("http://localhost:5000/api/challenges")
            .then((res) => setChallenges(res.data))
            .catch((err) => console.error(err));
    }, []);

    return (
        <div className="min-h-screen bg-slate-900 text-white p-8">
            {/* Tombol Kembali ke Landing Page */}
            <div className="max-w-6xl mx-auto mb-6">
                <Link
                    to="/"
                    className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2 text-sm font-bold"
                >
                    ← Kembali ke Landing Page
                </Link>
            </div>

            <header className="mb-10 text-center">
                <h1 className="text-4xl font-extrabold text-cyan-400">
                    Pilih Level Anda 🎮
                </h1>
                <p className="text-slate-400 mt-2 text-lg">
                    Selesaikan tantangan untuk naik level!
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {challenges.map((item) => {
                    // Logika Perbaikan: Cek apakah ID user ada di array completedBy
                    const isDone =
                        item.completedBy && item.completedBy.includes(userId);

                    return (
                        <div
                            key={item._id}
                            className={`bg-slate-800 p-6 rounded-2xl border ${
                                isDone
                                    ? "border-green-500/50"
                                    : "border-slate-700"
                            } hover:border-cyan-500 transition-all hover:scale-105 shadow-xl group`}
                        >
                            <div className="flex justify-between items-center mb-4">
                                <span
                                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                                        item.difficulty === "Easy"
                                            ? "bg-green-900 text-green-300"
                                            : item.difficulty === "Medium"
                                              ? "bg-yellow-900 text-yellow-300"
                                              : "bg-red-900 text-red-300"
                                    }`}
                                >
                                    {item.difficulty || "Easy"}
                                </span>

                                {/* Indikator Kategori untuk Radar Chart */}
                                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                                    {item.category}
                                </span>
                            </div>

                            <h2 className="text-2xl font-bold group-hover:text-cyan-400 transition-colors flex items-center gap-2">
                                {item.title}
                                {isDone && (
                                    <span className="bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full uppercase animate-bounce">
                                        Selesai ✓
                                    </span>
                                )}
                            </h2>

                            <p className="text-slate-400 mt-3 text-sm leading-relaxed h-12 overflow-hidden">
                                {item.description}
                            </p>

                            <Link
                                to={`/editor/${item._id}`}
                                className={`block text-center w-full mt-8 ${
                                    isDone
                                        ? "bg-slate-700 hover:bg-slate-600"
                                        : "bg-cyan-600 hover:bg-cyan-500 shadow-lg shadow-cyan-900/20"
                                } text-white font-extrabold py-3 rounded-xl transition-all active:scale-95`}
                            >
                                {isDone ? "Main Lagi" : "Mulai Challenge"}
                            </Link>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Home;
