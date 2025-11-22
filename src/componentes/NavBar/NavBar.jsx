import { useState } from "react";
import CartWidget from "../CartWidget/CartWidget";
import "./NavBar.css"
import { NavLink } from "react-router";

export default function NavBar() {
    const [mostrarSubnav, setMostrarSubnav] = useState(false);
    const [categoriaActiva, setCategoriaActiva] = useState(null);

    const handleEnterCategoria = (categoria) => {
        setCategoriaActiva(categoria);
        setMostrarSubnav(true);
    };

    const handleLeaveHeader = () => {
        setMostrarSubnav(false);
        setCategoriaActiva(null);
    };

    return (
        <header className="navbar-header" onMouseLeave={handleLeaveHeader}>
            <nav className="navbar">
                <h1 className="navbar-logo"><NavLink to="/">GGSports</NavLink></h1>
                <ul className="navbar-opciones">
                    <li className="navbar-item has-subnav" onMouseEnter={() => handleEnterCategoria("actuales")}>
                        <NavLink to="/categorias/actuales">Camisetas Actuales</NavLink>
                    </li>
                    <li className="navbar-item has-subnav" onMouseEnter={() => handleEnterCategoria("retro")}>
                        <NavLink to="/categorias/retro">Camisetas Retro</NavLink>
                    </li>
                    <li className="navbar-item"><NavLink to="/categorias/contacto">Contacto</NavLink></li>
                </ul>
                <CartWidget />
            </nav>
            {mostrarSubnav && (
                <div className="subnav-bar">
                <NavLink className="subnav-link"to={`/categorias/${categoriaActiva}/sudamericanas`}>
                    Sudamericanas
                </NavLink>
                <NavLink className="subnav-link" to={`/categorias/${categoriaActiva}/europeas`}>
                    Europeas
                </NavLink>
                <NavLink className="subnav-link" to={`/categorias/${categoriaActiva}/selecciones`}>
                    Selecciones
                </NavLink>
                </div>
            )}
        </header>
        );
}