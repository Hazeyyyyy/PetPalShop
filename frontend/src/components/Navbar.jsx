import { NavLink, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import {
    House,
    ShoppingBag,
    ShoppingCart,
    Sparkles,
    User,
    LogOut
} from 'lucide-react';

import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <NavLink to="/" className="nav-link">
                <House size={22} />
                <span>Home</span>
            </NavLink>

            <NavLink to="/products" className="nav-link">
                <ShoppingBag size={22} />
                <span>Products</span>
            </NavLink>

            <NavLink to="/ai-assistant" className="nav-link">
                <Sparkles size={22} />
                <span>AI Assistant</span>
            </NavLink>

            <NavLink to="/cart" className="nav-link">
                <ShoppingCart size={22} />
                <span>Cart</span>
            </NavLink>

            {user ? (
                <button
                    className="nav-link"
                    onClick={handleLogout}
                >
                    <LogOut size={22} />
                    <span>Logout</span>
                </button>
            ) : (
                <NavLink to="/login" className="nav-link">
                    <User size={22} />
                    <span>Account</span>
                </NavLink>
            )}
        </nav>
    );
};

export default Navbar;