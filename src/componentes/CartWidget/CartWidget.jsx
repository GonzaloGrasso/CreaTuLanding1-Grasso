import "./CartWidget.css"
import { NavLink } from "react-router";

export default function CartWidget() {
    return (
        <div className="IconoCarrito">
            <span role="img" aria-label="carrito" className="cart-icon"><NavLink to="/carrito">🛒</NavLink></span>
            <span className="contador-carrito">0</span>
        </div>
    );
}