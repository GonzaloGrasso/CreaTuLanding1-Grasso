import CartWidget from "../CartWidget/CartWidget";
import "./NavBar.css"

export default function NavBar() {
    return (
        <header>
            <nav>
                <h1>GGSports</h1>
                <ul>
                    <li><a href="#">Inicio</a></li>
                    <li><a href="#">Productos</a></li>
                    <li><a href="#">Contacto</a></li>
                </ul>
                <CartWidget />
            </nav>
        </header>
        );
}