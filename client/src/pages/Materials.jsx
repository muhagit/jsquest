import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Materials = () => {
    const [materials, setMaterials] = useState([]);

    useEffect(() => {
        axios
            .get("http://localhost:5000/api/materials")
            .then((res) => setMaterials(res.data))
            .catch((err) => console.error(err));
    }, []);

    return (
        <div className="min-h-screen bg-slate-900 text-white p-8">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12">
                    <Link to="/" className="text-cyan-400 hover:underline">
                        ← Back to Landing Page
                    </Link>
                    <h1 className="text-4xl font-black mt-4">
                        Kurikulum JavaScript 📚
                    </h1>
                    <p className="text-slate-400 mt-2">
                        Pelajari dasar-dasar hingga mahir secara sistematis.
                    </p>
                </header>

                <div className="space-y-4">
                    {materials.map((m, index) => (
                        <Link
                            to={`/materi/${m.slug}`}
                            key={m._id}
                            className="flex items-center p-6 bg-slate-800 border border-slate-700 rounded-2xl hover:border-cyan-500 transition-all group"
                        >
                            <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                                {index + 1}
                            </div>
                            <div className="ml-6">
                                <h2 className="text-xl font-bold">{m.title}</h2>
                                <p className="text-slate-400 text-sm">
                                    Pelajari konsep {m.title.toLowerCase()}{" "}
                                    secara mendalam.
                                </p>
                            </div>
                            <div className="ml-auto text-slate-500 group-hover:text-cyan-400">
                                →
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Materials;
