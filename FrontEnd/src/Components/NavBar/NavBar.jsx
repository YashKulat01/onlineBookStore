import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import './NavBar.css'

export default function NavBar() {
    const { user, signOut } = useAuth()

    return (
        <header className="site-header">
            <div className="header-top">
                <div className="header-inner">
                    <Link to="/" className="brand" aria-label="BookNest home">
                        <span className="brand-mark" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
                                <path d="M4 5.5v16M8 7h8M8 11h6" />
                            </svg>
                        </span>
                        BookNext
                    </Link>

                    <div className="header-actions">
                        <Link to="/cart" className="cart-btn" aria-label="Shopping cart">
                            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="9" cy="20" r="1" />
                                <circle cx="18" cy="20" r="1" />
                                <path d="M3 4h2l2.2 11h11.3l1.8-8H7" />
                            </svg>
                        </Link>
                        {user ? (
                            <>
                                <Link to="/orders" className="login-btn">My Orders</Link>
                                <button type="button" className="login-btn" onClick={signOut}>Sign Out</button>
                            </>
                        ) : (
                            <Link to="/login" className="login-btn">Login / Sign Up</Link>
                        )}
                    </div>
                </div>
            </div>

            <nav className="header-sub" aria-label="Primary">
                <div className="header-inner sub-inner">
                    <NavLink to="/" end>Home</NavLink>
                    <Link to="/categories">Categories</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </div>
            </nav>
        </header>
    )
}
