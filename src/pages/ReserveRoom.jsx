import { useParams } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import rooms from "../data/rooms";
import "./ReserveRoom.css"

function ReserveRoom(){
    const { id } = useParams();
    const navigate = useNavigate();
    const room = rooms.find((item) => item.id === Number(id))

    const [checkin, setCheckin] = useState("")
    const [checkOut, setCheckOut] = useState("")
    const [guests, setGuests] = useState(1)

    const handleConfirmReservation = () => {
        if (!checkin || !checkOut){
            alert("Selecione as datas de check-in e check-out")
            return
        }

        const novaReserva = {
            id: Date.now(),
            roomld: room.id,
            roomName: room.name,
            image: room.image,
            city: room.city,
            checkin,
            checkOut,
            guests,
            price: room.price,
            total
        };

        const reservasSalvas = 
        JSON.parse(localStorage.getItem("reservas")) || [];

        reservasSalvas.push(novaReserva)

        localStorage.setItem(
            "reservas",
            JSON.stringify(reservasSalvas)
        )

        navigate("/reserva-sucesso")
    }

    if(!room){
        return <p className="reserve-not-found">Quarto não encontrado.</p>
    }

    const calculateTotal = () => {
        if(!checkin ||  !checkOut) return 0;

        const start = new Date(checkin)
        const end = new Date(checkOut)
        const nights = (end - start) / (1000 * 60 * 60 * 24)

        return nights > 0 ? nights * room.price : 0
    }

    const total = calculateTotal()

    return(
        <section className="reserve-container">
            <h1>Reserva do Quarto</h1>

            <div className="reserve-card">
                <img src={room.image} alt={room.name} />

                <div className="reserve-info">
                    <h2>{room.name}</h2>
                    <p>{room.description}</p>

                    <div className="reserve-form">
                        <label>
                            Check-in
                            <input 
                            type="date"
                            value={checkin} 
                            onChange={(e) => setCheckin(e.target.value)}/>
                        </label>

                        <label>
                            Check-out
                            <input 
                            type="date" 
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}/>
                        </label>

                        <label>
                            Hóspedes
                            <select 
                            value={guests} 
                            onChange={(e) => setGuests(e.target.value)}>
                                <option value="1">1 hóspede</option>
                                <option value="2">2 hóspede</option>
                                <option value="3">3 hóspede</option>
                                <option value="4">4 hóspede</option>
                            </select>
                        </label>
                    </div>

                    <div className="reserve-total">
                        <span>Total</span>
                        <strong>R$ {total}</strong>
                    </div>

                    <button className="reserve-btn" onClick={handleConfirmReservation}>
                        Confirmar Reserva
                    </button>
                </div>
            </div>
        </section>
    )
}

export default ReserveRoom;