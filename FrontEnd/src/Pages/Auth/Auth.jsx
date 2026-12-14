import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Auth.css';
import { api, getErrorMessage } from '../../api';
import { useAuth } from '../../AuthContext';
import { useToast } from '../../ToastContext';

export default function Auth({ mode = 'login' }) {
    const isLogin = mode === 'login';
    const navigate = useNavigate();
    const location = useLocation();
    const { signIn } = useAuth();
    const showToast = useToast();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!location.state?.message) return;
        showToast(location.state.message, 'info');
        navigate(location.pathname, { replace: true, state: null });
    }, [location.pathname, location.state, navigate, showToast]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        const values = Object.fromEntries(new FormData(event.currentTarget));

        try {
            if (isLogin) {
                const { data } = await api.post('/auth/login', {
                    email: values.email,
                    password: values.password,
                });
                if (!data.token || !data.userDto) throw new Error('The server returned an invalid login response.');
                signIn(data.token, data.userDto);
                const role = data.userDto.role?.roleName;
                showToast('Signed in successfully.');
                navigate(role === 'ROLE_ADMIN' || role === 'ADMIN' ? '/admin/books' : '/');
            } else {
                await api.post('/users/register', {
                    name: values.name,
                    email: values.email,
                    password: values.password,
                    phoneNo: values.phoneNo,
                });
                showToast('Your account was created. Sign in to continue.');
                navigate('/login');
            }
        } catch (requestError) {
            showToast(getErrorMessage(requestError, isLogin ? 'Could not sign in.' : 'Could not create your account.'), 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-page">
            <section className="auth-card" aria-label={isLogin ? 'Login' : 'Register'}>
                <aside className="auth-illustration">
                    <div className="auth-brand">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
                            <path d="M4 5.5v16M8 7h8M8 11h6" />
                        </svg>
                        <span>BookNext</span>
                    </div>

                    <div className="auth-illustration-copy">
                        <h2>{isLogin ? 'Welcome Back!' : 'Join BookNext'}</h2>
                        <p>
                            {isLogin
                                ? 'Sign in to continue your reading journey.'
                                : 'Create an account and discover your next favorite book.'}
                        </p>
                    </div>

                    <div className="book-illustration" aria-hidden="true">
                        <div className="plant">
                            <span className="leaf leaf-left" />
                            <span className="leaf leaf-right" />
                            <span className="leaf leaf-top" />
                            <span className="stem" />
                            <span className="pot" />
                        </div>
                        <div className="stacked-books">
                            <span className="book-stack book-stack-one" />
                            <span className="book-stack book-stack-two" />
                            <span className="book-stack book-stack-three" />
                        </div>
                    </div>
                </aside>

                <div className="auth-form-panel">
                    <nav className="auth-tabs" aria-label="Authentication">
                        <Link className={!isLogin ? 'active' : ''} to="/register">Register</Link>
                        <Link className={isLogin ? 'active' : ''} to="/login">Login</Link>
                    </nav>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>

                        {!isLogin && (
                            <label>
                                <span>Full Name</span>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    autoComplete="name"
                                    minLength={2}
                                    maxLength={100}
                                    pattern=".*\S.*"
                                    title="Enter a name with at least one non-space character."
                                    required
                                />
                            </label>
                        )}

                        {!isLogin && (
                            <label>
                                <span>Phone Number</span>
                                <input
                                    type="tel"
                                    name="phoneNo"
                                    placeholder="Enter your phone number"
                                    autoComplete="tel"
                                    inputMode="numeric"
                                    pattern="[0-9]{10}"
                                    maxLength={10}
                                    title="Enter a 10-digit phone number."
                                    required
                                />
                            </label>
                        )}

                        <label>
                            <span>Email Address</span>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                autoComplete="email"
                                maxLength={254}
                                required
                            />
                        </label>

                        <label>
                            <span>Password</span>
                            <div className="password-field">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="Enter your password"
                                    minLength={6}
                                    autoComplete={isLogin ? 'current-password' : 'new-password'}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((visible) => !visible)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </label>

                        <button type="submit" className="auth-submit" disabled={loading}>
                            {loading ? 'Please wait...' : isLogin ? 'Login' : 'Create Account'}
                        </button>

                    </form>
                </div>
            </section>
        </main>
    );
}
