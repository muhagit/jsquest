import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Editor from "@monaco-editor/react";
import Swal from "sweetalert2";

const EditorPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [challenge, setChallenge] = useState(null);
    const [userCode, setUserCode] = useState("");
    const [consoleOutput, setConsoleOutput] = useState("");

    useEffect(() => {
        axios
            .get(`http://localhost:5000/api/challenges`)
            .then((res) => {
                const found = res.data.find((c) => c._id === id);
                if (found) {
                    setChallenge(found);
                    setUserCode(found.defaultCode);
                }
            })
            .catch((err) => console.error(err));
    }, [id]);

    const handleRunCode = () => {
        setConsoleOutput("⚡ Executing in Sandbox...");
        const userData = JSON.parse(localStorage.getItem("user"));

        // 1. BLOB WORKER: Lingkungan Terisolasi
        const workerCode = `
            onmessage = function(e) {
            const code = e.data;
            let logs = [];
            const MAX_LOGS = 100; // Batas maksimal perulangan/log
            
            const customConsole = {
                log: (...args) => {
                    if (logs.length < MAX_LOGS) {
                        logs.push(args.map(arg => 
                            typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
                        ).join(' '));
                    } else if (logs.length === MAX_LOGS) {
                        logs.push("\\n⚠️ OUTPUT TERPOTONG: Perulangan terlalu banyak (Maksimal " + MAX_LOGS + " baris).");
                        // Menghentikan eksekusi dengan melempar error internal
                        throw new Error("LOG_LIMIT_REACHED");
                    }
                }
            };

            try {
                const run = new Function('console', code);
                const result = run(customConsole);
                
                let output = logs.join('\\n');
                if (output === "" && result !== undefined) output = String(result);
                
                postMessage({ success: true, output: output || "> Success" });
            } catch (err) {
                // Jika berhenti karena limit, tetap anggap sukses menampilkan log
                if (err.message === "LOG_LIMIT_REACHED") {
                    postMessage({ success: true, output: logs.join('\\n') });
                } else {
                    postMessage({ success: false, output: "⚠️ Error: " + err.message });
                }
            }
        };
    `;

        const blob = new Blob([workerCode], { type: "application/javascript" });
        const worker = new Worker(URL.createObjectURL(blob));

        // 2. TIMEOUT (Rem Darurat): Mencegah Infinite Loop
        const timeoutId = setTimeout(() => {
            worker.terminate();
            setConsoleOutput(
                "🚨 EXECUTION TIMEOUT: Kode kamu terlalu berat atau mengandung Infinite Loop (perulangan tak terbatas)!",
            );
        }, 3000); // Kita beri waktu 3 detik

        // 3. KIRIM KODE KE SANDBOX
        worker.postMessage(userCode);

        // 4. TERIMA HASIL DARI SANDBOX
        worker.onmessage = async (e) => {
            clearTimeout(timeoutId);
            worker.terminate();

            const { success, output } = e.data;
            setConsoleOutput(output);

            // 1. Cek apakah output dari sandbox cocok dengan expected output
            if (success && output.trim() === challenge.expectedOutput.trim()) {
                setConsoleOutput((prev) => prev + "\n\n✅ JAWABAN BENAR!");

                try {
                    // Ambil data user dari localStorage
                    const storedUser = JSON.parse(localStorage.getItem("user"));

                    // Pastikan kita punya userId (bisa 'id' atau '_id' tergantung cara Anda menyimpannya)
                    const userId = storedUser.id || storedUser._id;

                    if (!userId) {
                        console.error(
                            "User ID tidak ditemukan di localStorage",
                        );
                        return;
                    }

                    // 2. Panggil API untuk update XP dan Badge di Backend (Correct Endpoint)
                    const response = await axios.patch(
                        `http://localhost:5000/api/auth/challenges/${id}/complete-user`,
                        {
                            userId: userId,
                        },
                    );

                    // 3. Tampilkan SweetAlert jika API sukses
                    if (response.status === 200) {
                        Swal.fire({
                            title: "Mission Accomplished!",
                            text: `Selamat! Kamu mendapatkan +${challenge.xp || 100} XP dan badge baru jika tersedia.`,
                            icon: "success",
                            background: "#0f172a",
                            color: "#fff",
                            confirmButtonText: "Lihat Dashboard",
                            confirmButtonColor: "#0891b2",
                        }).then(() => {
                            navigate("/dashboard");
                        });
                    }
                } catch (err) {
                    // Diagnostic logging
                    console.log("=== DIAGNOSTIC LOG (FRONTEND) ===");
                    console.log("Request URL:", `http://localhost:5000/api/auth/challenges/${id}/complete-user`);
                    console.log("Payload:", { userId: userId });
                    if (err.response) {
                        console.log("Response Status:", err.response.status);
                        console.log("Response Data:", err.response.data);
                    } else {
                        console.log("Error Message:", err.message);
                    }
                    console.log("=================================");

                    let errorMessage = "Koneksi terputus";
                    if (err.code === "ECONNABORTED" || err.message.includes("timeout")) {
                        errorMessage = "Request timed out.";
                    } else if (!err.response) {
                        errorMessage = "Server is unavailable.";
                    } else {
                        switch (err.response.status) {
                            case 401:
                                errorMessage = "Your session has expired.";
                                break;
                            case 404:
                                errorMessage = "Challenge endpoint not found.";
                                break;
                            case 500:
                                errorMessage = "Unexpected server error.";
                                break;
                            default:
                                errorMessage = err.response.data?.message || "Unexpected server error.";
                        }
                    }

                    console.error(
                        "Gagal update XP:",
                        err.response?.data || err.message,
                    );
                    setConsoleOutput(
                        (prev) =>
                            prev +
                            "\n\n⚠️ Gagal sinkronisasi ke server: " +
                            errorMessage,
                    );

                    Swal.fire({
                        title: "Opps!",
                        text: `Jawaban benar, tapi gagal menyimpan progres: ${errorMessage}`,
                        icon: "error",
                        background: "#0f172a",
                        color: "#fff",
                    });
                }
            } else if (success) {
                setConsoleOutput(
                    (prev) =>
                        prev + "\n\n❌ SALAH! Output tidak sesuai target.",
                );
            }
        };

        worker.onerror = (err) => {
            clearTimeout(timeoutId);
            worker.terminate();
            setConsoleOutput("⚠️ Worker Error: " + err.message);
        };
    };

    const handleReset = () => {
        if (window.confirm("Reset kode? Progresmu saat ini akan hilang.")) {
            setUserCode(challenge.defaultCode);
            setConsoleOutput("");
        }
    };

    if (!challenge)
        return (
            <div className="bg-[#0f172a] h-screen flex items-center justify-center text-cyan-400 font-mono animate-pulse">
                PREPARING SANDBOX...
            </div>
        );

    return (
        <div className="flex flex-col h-screen w-full bg-[#0f172a] text-white overflow-hidden">
            {/* Header / Navbar Editor */}
            <div className="flex justify-between items-center px-6 py-4 bg-[#1e293b]/50 border-b border-white/5 backdrop-blur-md">
                <div className="flex items-center gap-4">
                    <Link
                        to="/home"
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        ← Back
                    </Link>
                    <h1 className="text-sm font-bold uppercase tracking-widest text-cyan-400">
                        {challenge.title}
                    </h1>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handleReset}
                        className="px-4 py-2 bg-slate-800 rounded-xl text-xs font-bold hover:bg-slate-700 transition-all border border-white/10"
                    >
                        Reset
                    </button>
                    <button
                        onClick={handleRunCode}
                        className="px-6 py-2 bg-cyan-600 rounded-xl text-xs font-black hover:bg-cyan-500 shadow-lg shadow-cyan-900/20 transition-all"
                    >
                        RUN CODE ▶
                    </button>
                </div>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {/* Panel Instruksi */}
                <div className="w-80 md:w-96 p-8 overflow-y-auto border-r border-white/5 bg-[#0f172a]">
                    <h2 className="text-xs uppercase tracking-[0.2em] text-cyan-500 font-black mb-6">
                        Objective
                    </h2>
                    <p className="text-slate-300 text-sm leading-relaxed mb-8">
                        {challenge.description}
                    </p>
                    <div className="p-5 bg-white/5 rounded-2xl border border-white/10">
                        <p className="text-[10px] text-slate-500 uppercase font-black mb-3">
                            Expected Result
                        </p>
                        <code className="text-yellow-400 font-mono text-base">
                            "{challenge.expectedOutput}"
                        </code>
                    </div>
                </div>

                {/* Editor & Console */}
                <div className="flex-1 flex flex-col bg-[#0b1222]">
                    <div className="flex-1">
                        <Editor
                            height="100%"
                            theme="vs-dark"
                            defaultLanguage="javascript"
                            value={userCode}
                            onChange={(val) => setUserCode(val)}
                            options={{
                                fontSize: 16,
                                minimap: { enabled: false },
                                automaticLayout: true,
                                fontFamily: "JetBrains Mono, monospace",
                            }}
                        />
                    </div>
                    {/* Console Output */}
                    <div className="h-64 bg-[#0f172a] border-t border-white/5 p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
                            <h3 className="text-[10px] uppercase font-black tracking-widest text-slate-500">
                                Sandbox Console
                            </h3>
                        </div>
                        <div className="h-full max-h-[160px] font-mono text-sm p-4 bg-black/40 rounded-2xl border border-white/5 text-cyan-400 overflow-y-auto whitespace-pre-wrap">
                            {consoleOutput ||
                                "> Siap menjalankan kode di lingkungan terisolasi..."}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditorPage;
