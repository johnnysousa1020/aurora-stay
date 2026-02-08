import { useEffect, useState } from "react";
import "./MinhasReservas.css"

function MinhasReservas(){
    const [reservas, setReservas] = useState([])

    useEffect(() => {
        const reservasSalvas = 
        JSON.parse(localStorage.getItem("reservas")) || [];

        setReservas(reservasSalvas)
    }, [])

    return(
        <section className="my-reservations">
            <h1>Minhas Reservas</h1>

            {reservas.length === 0 ? (
                <p className="no-reservations">
                    Você ainda não possui reservas
                </p>
            ) : (
                <div className="reservations-list">
                    {reservas.map((reserva) => (
                        <div className="reservation-card" key={reserva.id}>
                            <img src={reserva.image} alt={reserva.roomName} />

                            <div className="reservation-info">
                                <h2>{reserva.roomName}</h2>
                                <span className="reservation-city">
                                    {reserva.city}
                                </span>

                                <p>
                                    <strong>Check-in:</strong> {reserva.checkin}
                                </p>

                                <p>
                                    <strong>Check-out:</strong> {reserva.checkOut}
                                </p>

                                <p>
                                    <strong>Hóspedes:</strong> {reserva.guests}
                                </p>

                                <span className="reservation-price">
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

export default MinhasReservas;