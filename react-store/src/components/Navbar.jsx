import {NavLink} from "react-router-dom";
import {useSelector} from "react-redux";
import {useTheme} from "../context/ThemeContext";
function Navbar() {
    const {theme, toggleTheme} = useTheme();
    const totalItems = useSelector((state) => state.cart.items.reduce(
        (sum, item) => sum + item.quantity, 0
    ));
    return (
        <header className="navbar">
            <h1 className="logo">Shop Easy</h1>
            <nav className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/products">Products</NavLink>
                <NavLink to="/cart">Cart ({totalItems})</NavLink>
            </nav>
            <button className="btn btn-outline" onClick={toggleTheme}>
                {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
        </header>
    )
}

export default Navbar;