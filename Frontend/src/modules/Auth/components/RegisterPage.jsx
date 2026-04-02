import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register, reset } from "../slices/authSlice";

const RegisterPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.auth
    );

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [showPassword, setShowPassword] = useState(false);
    const [localError, setLocalError] = useState('');

    const { username, email, password, confirmPassword } = formData;

    useEffect(() => {
        if (isSuccess) {
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        }

        return () => {
            dispatch(reset());
        };
    }, [isSuccess, navigate, dispatch]);

    const handlePasswordToggle = () => {
        setShowPassword(!showPassword);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLocalError('');

        if (!username || !email || !password || !confirmPassword) {
            return setLocalError('All fields are required');
        }

        if (password !== confirmPassword) {
            return setLocalError('Passwords do not match');
        }

        if (password.length < 6) {
            return setLocalError('Password must be at least 6 characters');
        }

        dispatch(register({ username, email, password }));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_top_left,#1a1c2c_0%,#0d0e14_100%)] font-['Inter'] p-5">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-[24px] p-10 w-full max-w-[480px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-bottom-5 duration-700">
                <div className="text-center mb-8">
                    <h1 className="text-white text-3xl font-bold mb-2 tracking-tight">Create Account</h1>
                    <p className="text-slate-400 text-sm">Join Tanalysis and start tracking your trades</p>
                </div>

                {(localError || (isError && message)) && (
                    <div className="bg-red-500/10 text-red-400 border border-red-500/20 p-3 rounded-xl text-sm mb-6 text-center">
                        {localError || message}
                    </div>
                )}
                {isSuccess && <div className="bg-green-500/10 text-green-400 border border-green-500/20 p-3 rounded-xl text-sm mb-6 text-center">Registration successful! Redirecting to login...</div>}

                <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-white">
                    <div className="flex flex-col gap-2">
                        <label className="text-slate-200 text-sm font-medium ml-1">Username</label>
                        <input
                            type="text"
                            name="username"
                            placeholder="Enter username"
                            value={username}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:bg-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all placeholder:text-slate-600"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-slate-200 text-sm font-medium ml-1">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:bg-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all placeholder:text-slate-600"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-slate-200 text-sm font-medium ml-1">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:bg-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all placeholder:text-slate-600"
                                required
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-400 text-sm font-semibold px-2 py-1 rounded-md hover:bg-indigo-500/10 transition-colors"
                                onClick={handlePasswordToggle}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-slate-200 text-sm font-medium ml-1">Confirm Password</label>
                        <input
                            type={showPassword ? "text" : "password"}
                            name="confirmPassword"
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChange={handleChange}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:bg-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all placeholder:text-slate-600"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-3 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3.5 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_15px_-3px_rgba(99,102,241,0.3)] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
                        disabled={isLoading}
                    >
                        {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : "Create Account"}
                    </button>
                </form>

                <div className="mt-8 text-center text-slate-400 text-sm">
                    <p>Already have an account? <Link to="/login" className="text-indigo-400 font-semibold hover:underline ml-1">Sign In</Link></p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;