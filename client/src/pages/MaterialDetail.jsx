import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const MaterialDetail = () => {
    const { slug } = useParams();
    const [material, setMaterial] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/materials`).then((res) => {
            const found = res.data.find((m) => m.slug === slug);
            setMaterial(found);
        });
    }, [slug]);

    if (!material)
        return <div className="p-10 text-white">Memuat materi...</div>;

    return (
        <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-8">
            <article className="max-w-3xl w-full">
                <Link to="/materi" className="text-cyan-400 hover:underline">
                    ← Kembali ke Kurikulum
                </Link>

                <h1 className="text-5xl font-extrabold mt-6 mb-10 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 italic">
                    {material.title}
                </h1>

                <div className="prose prose-invert prose-cyan max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {material.content}
                    </ReactMarkdown>
                </div>

                <div className="mt-16 pt-8 border-t border-slate-800 flex justify-between">
                    <button className="text-slate-400 hover:text-white">
                        Materi Sebelumnya
                    </button>
                    <Link
                        to="/home"
                        className="bg-cyan-600 px-6 py-3 rounded-xl font-bold hover:bg-cyan-500"
                    >
                        Uji Pemahaman di Quest →
                    </Link>
                </div>
            </article>
        </div>
    );
};

export default MaterialDetail;
