import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

export default function Auth({ mode = 'login' }) {
    const isLogin = mode === 'login';
    const [showPassword, setShowPassword] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmitted(true);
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
                        <h2>{isLogin ? 'Welcome Back!' : 'Join BookNest'}</h2>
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
                                <input type="text" name="name" placeholder="Enter your name" required />
                            </label>
                        )}

                        {!isLogin && (
                            <label>
                                <span>Phone Number</span>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Enter your phone number"
                                    autoComplete="tel"
                                    required
                                />
                            </label>
                        )}

                        <label>
                            <span>Email Address</span>
                            <input type="email" name="email" placeholder="Enter your email" required />
                        </label>

                        <label>
                            <span>Password</span>
                            <div className="password-field">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="Enter your password"
                                    minLength={6}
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

                        {isLogin && (
                            <div className="auth-options">
                                <label className="remember-option">
                                    <input type="checkbox" name="remember" />
                                    <span>Remember me</span>
                                </label>
                                <button type="button" className="forgot-button">Forgot Password?</button>
                            </div>
                        )}

                        <button type="submit" className="auth-submit">
                            {isLogin ? 'Login' : 'Create Account'}
                        </button>

                        {submitted && (
                            <p className="auth-status" role="status">
                                {isLogin ? 'Login details submitted.' : 'Registration details submitted.'}
                            </p>
                        )}
                    </form>
                </div>
            </section>
        </main>
    );
}
