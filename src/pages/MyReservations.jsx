import reservations from "../data/reservations";
import "./MyReservations.css"

function MyReservations(){
    return(
        <section className="my-reservations">
            <h1>Minhas Reservas</h1>

            {reservations.length === 0 ? (
                <p>Você ainda não possui reservas.</p>
            ) : (
                <div className="reservations-list">
                    {reservations.map((reserva) => (
                        <div className="reservations-card" key={reserva.id}>
                            <img src={reserva.image} alt={reserva.roomName} />

                            <div className="reservation-info">
                                <h3>{reserva.roomName}</h3>
                                <span className="reservation-city">
                                    {reserva.city}
                                </span>

                                <p>
                                    <strong>Check-in</strong> {reserva.checkin}
                                    <br />
                                    <strong>Check-out</strong> {reserva.checkOut}
                                </p>

                                <p>
                                    <strong>Hóspedes:</strong> {reserva.guests}
                                </p>

                                <span className="reservation-total">
                                    Total: R$ {reserva.total}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    )
}

export default MyReservations