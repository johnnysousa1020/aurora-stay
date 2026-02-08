import { Link } from "react-router-dom";
import "./Header.css"
// /minhas-reservas
function Header(){
    return(
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                  Aurora Stay
                </Link>

                <nav className="nav">
                    <Link to="/">Inicio</Link>
                    <Link to="/sobre">Sobre</Link>
                    <Link to="/atracoes">Atrações</Link>
                    <Link to="/info">Ajuda</Link>
                    <Link to="/reserva-sucesso">Minhas Reservas</Link>
                </nav>
            </div>
        </header>
    )
}

export default Header