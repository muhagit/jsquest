import { useState, useRef } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const AuthModal = ({ isOpen, onClose }) => {
    const [mode, setMode] = useState("login");
    const [forgotStep, setForgotStep] = useState(1);
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [showPassword, setShowPassword] = useState(false);
    const inputRefs = useRef([]);

    const [form, setForm] = useState({
        username: "",
        password: "",
        confirmPassword: "",
        emailOrPhone: "",
    });

    if (!isOpen) return null;

    // --- LOGIKA AUTH (LOGIN & REGISTER) ---
    const handleAuth = async (e) => {
        e.preventDefault();

        if (mode === "register" && form.password !== form.confirmPassword) {
            return Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Konfirmasi password tidak cocok!",
                background: "#0f172a",
                color: "#fff",
            });
        }

        const endpoint = mode === "login" ? "login" : "register";

        try {
            const res = await axios.post(
                `http://localhost:5000/api/auth/${endpoint}`,
                form,
            );

            if (mode === "login") {
                localStorage.setItem("token", res.data.token);
                localStorage.setItem(
                    "user",
                    JSON.stringify({
                        id: res.data.user.id || res.data.user._id,
                        username: res.data.user.username,
                    }),
                );

                Swal.fire({
                    icon: "success",
                    title: "Welcome Back!",
                    background: "#0f172a",
                    color: "#fff",
                }).then(() => window.location.reload());
            } else {
                Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "Akun dibuat, silakan login.",
                    background: "#0f172a",
                    color: "#fff",
                });
                setMode("login");
            }
        } catch (err) {
            Swal.fire({
                icon: "error",
                title: "Gagal",
                text: err.response?.data?.message || "Terjadi kesalahan",
                background: "#0f172a",
                color: "#fff",
            });
        }
    };

    // --- LOGIKA OTP INPUT ---
    const handleOtpChange = (index, value) => {
        if (isNaN(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        if (value && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    // --- LOGIKA FORGOT PASSWORD (OTP) ---
    const handleForgotPassword = async (e) => {
        e.preventDefault();
        try {
            if (forgotStep === 1) {
                await axios.post(
                    "http://localhost:5000/api/auth/forgot-password",
                    { email: form.emailOrPhone },
                );
                Swal.fire({
                    icon: "info",
                    title: "OTP Terkirim",
                    background: "#0f172a",
                    color: "#fff",
                });
                setForgotStep(2);
            } else if (forgotStep === 2) {
                const otpString = otp.join("");
                await axios.post(
                    "http://localhost:5000/api/auth/verify-otp-only",
                    {
                        email: form.emailOrPhone,
                        otp: otpString,
                    },
                );
                setForgotStep(3);
            } else {
                if (form.password !== form.confirmPassword) {
                    return Swal.fire({
                        icon: "error",
                        title: "Password tidak cocok",
                        background: "#0f172a",
                        color: "#fff",
                    });
                }
                await axios.post(
                    "http://localhost:5000/api/auth/reset-password-final",
                    {
                        email: form.emailOrPhone,
                        newPassword: form.password,
                    },
                );
                Swal.fire({
                    icon: "success",
                    title: "Berhasil!",
                    text: "Password diperbarui.",
                    background: "#0f172a",
                    color: "#fff",
                });
                setMode("login");
                setForgotStep(1);
                setOtp(["", "", "", "", "", ""]);
            }
        } catch (err) {
            Swal.fire({
                icon: "error",
                title: "Gagal",
                text: err.response?.data?.message || "Terjadi kesalahan",
                background: "#0f172a",
                color: "#fff",
            });
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 font-sans">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-md"
                onClick={onClose}
            ></div>

            <div className="relative z-10 w-full max-w-[400px] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[40px] p-10 shadow-2xl animate-in fade-in zoom-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-8 right-8 text-slate-400 hover:text-white transition-colors"
                >
                    ✕
                </button>

                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-cyan-500/20 rounded-2xl flex items-center justify-center mb-6 border border-cyan-400/30 shadow-inner">
                        <span className="text-2xl font-black text-cyan-400 font-mono">
                            JS
                        </span>
                    </div>

                    <h2 className="text-3xl font-black text-white mb-2">
                        {mode === "login"
                            ? "Welcome Back"
                            : mode === "register"
                              ? "Join Quest"
                              : "Reset Access"}
                    </h2>

                    <p className="text-slate-400 text-sm mb-10 text-center leading-relaxed">
                        {mode === "forgot"
                            ? forgotStep === 2
                                ? "Masukkan kode unik dari emailmu."
                                : "Ikuti langkah untuk pulihkan akun."
                            : "Asah skill JavaScript kamu di JSQuest."}
                    </p>

                    <form
                        onSubmit={
                            mode === "forgot"
                                ? handleForgotPassword
                                : handleAuth
                        }
                        className="w-full space-y-4"
                    >
                        {/* FORM LOGIN & REGISTER */}
                        {mode !== "forgot" && (
                            <>
                                <input
                                    type="text"
                                    placeholder="Username"
                                    className="w-full p-4 bg-black/30 border border-white/10 rounded-2xl text-white outline-none focus:border-cyan-500/50 transition-all"
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            username: e.target.value,
                                        })
                                    }
                                    required
                                />
                                {mode === "register" && (
                                    <input
                                        type="text"
                                        placeholder="Email Terdaftar"
                                        className="w-full p-4 bg-black/30 border border-white/10 rounded-2xl text-white outline-none focus:border-cyan-500/50 transition-all"
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                emailOrPhone: e.target.value,
                                            })
                                        }
                                        required
                                    />
                                )}
                                <div className="relative">
                                    <input
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        placeholder="Password"
                                        className="w-full p-4 bg-black/30 border border-white/10 rounded-2xl text-white outline-none focus:border-cyan-500/50 transition-all"
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                password: e.target.value,
                                            })
                                        }
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                                    >
                                        {showPassword ? "🙈" : "👁️"}
                                    </button>
                                </div>
                                {mode === "register" && (
                                    <input
                                        type="password"
                                        placeholder="Konfirmasi Password"
                                        className="w-full p-4 bg-black/30 border border-white/10 rounded-2xl text-white outline-none focus:border-cyan-500/50"
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                confirmPassword: e.target.value,
                                            })
                                        }
                                        required
                                    />
                                )}
                            </>
                        )}

                        {/* FORM FORGOT PASSWORD (DIPISAH BERDASARKAN STEP) */}
                        {mode === "forgot" && (
                            <div className="space-y-6">
                                {forgotStep === 1 && (
                                    <input
                                        type="email"
                                        placeholder="Email Terdaftar"
                                        className="w-full p-4 bg-black/30 border border-white/10 rounded-2xl text-white outline-none focus:border-cyan-500/50"
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                emailOrPhone: e.target.value,
                                            })
                                        }
                                        required
                                    />
                                )}

                                {forgotStep === 2 && (
                                    <div className="flex justify-between gap-2">
                                        {otp.map((data, index) => (
                                            <input
                                                key={index}
                                                type="text"
                                                maxLength="1"
                                                ref={(el) =>
                                                    (inputRefs.current[index] =
                                                        el)
                                                }
                                                value={data}
                                                onChange={(e) =>
                                                    handleOtpChange(
                                                        index,
                                                        e.target.value,
                                                    )
                                                }
                                                onKeyDown={(e) =>
                                                    handleKeyDown(index, e)
                                                }
                                                className="w-12 h-14 bg-white/5 border border-white/10 rounded-xl text-center text-xl font-bold text-cyan-400 focus:border-cyan-500 focus:bg-cyan-500/10 outline-none transition-all"
                                            />
                                        ))}
                                    </div>
                                )}

                                {forgotStep === 3 && (
                                    <div className="space-y-4">
                                        <input
                                            type="password"
                                            placeholder="Password Baru"
                                            className="w-full p-4 bg-black/30 border border-white/10 rounded-2xl text-white outline-none focus:border-cyan-500/50"
                                            onChange={(e) =>
                                                setForm({
                                                    ...form,
                                                    password: e.target.value,
                                                })
                                            }
                                            required
                                        />
                                        <input
                                            type="password"
                                            placeholder="Konfirmasi Password Baru"
                                            className="w-full p-4 bg-black/30 border border-white/10 rounded-2xl text-white outline-none focus:border-cyan-500/50"
                                            onChange={(e) =>
                                                setForm({
                                                    ...form,
                                                    confirmPassword:
                                                        e.target.value,
                                                })
                                            }
                                            required
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        <button
                            className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg mt-6 active:scale-95 transition-all ${mode === "forgot" ? "bg-orange-600 shadow-orange-900/40" : "bg-gradient-to-r from-cyan-600 to-blue-600 shadow-cyan-900/40"}`}
                        >
                            {mode === "login"
                                ? "Masuk"
                                : mode === "register"
                                  ? "Daftar"
                                  : forgotStep === 1
                                    ? "Kirim OTP"
                                    : forgotStep === 2
                                      ? "Verifikasi OTP"
                                      : "Update Password"}
                        </button>
                    </form>

                    {/* Navigasi Bawah */}
                    <div className="mt-8 text-center space-y-2">
                        {mode === "login" && (
                            <button
                                onClick={() => {
                                    setMode("forgot");
                                    setForgotStep(1);
                                }}
                                className="text-slate-500 text-xs hover:text-white transition-all block mx-auto"
                            >
                                Lupa password?
                            </button>
                        )}
                        <p className="text-slate-400 text-sm">
                            {mode === "login"
                                ? "Belum punya akun?"
                                : "Sudah punya akun?"}{" "}
                            <button
                                onClick={() => {
                                    setMode(
                                        mode === "login" ? "register" : "login",
                                    );
                                    setForgotStep(1);
                                }}
                                className="text-cyan-400 font-bold hover:underline"
                            >
                                {mode === "login" ? "Daftar" : "Login"}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;
