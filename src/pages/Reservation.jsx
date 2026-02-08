import { Link } from "react-router-dom";
import "./Reservation.css"

function Reservation(){
    return(
        <section className="succes-container">
            <div className="success-card">
                <span className="success-icon">✅</span>

                <h1>Reserva confirmada!</h1>

                <p>
                    Sua reserva foi realizada com sucesso.
                    Em breve você receberá os detalhes por e-mail.
                </p>

                <div className="success-actions">
                    <Link to="/" className="success-btn">
                     Voltar para o inicio
                    </Link>

                    <Link to="/minhas-reservas" className="success-link">
                      Ver minhas reservas
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default Reservation;