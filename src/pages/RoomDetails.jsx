import { useParams } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";
import rooms from "../data/rooms";
import "./RoomDetails.css"

function RoomDetails(){
    const [showHotel, setShowHotel] = useState(false)
    const { id } = useParams();

    const room = rooms.find((item) => item.id === Number(id))

    if(!room){
        return <p className="room-rot-found">Quarto não encontrado.</p>
    }

    return(
        <section className="room-details">
            <div className="room-image">
                <img src={room.image} alt={room.name} />
            </div>

            <div className="room-info">
                <h1>{room.name}</h1>

                <p className="room-city">
                    {room.city}
                </p>

                <span className="room-rating">⭐ {room.rating}</span>

                <p className="room-description">
                    {room.description}
                </p>

                <ul className="room-features">
                    <li>✔️ Wi-Fi gratuito</li>
                    <li>✔️ Ar-condicionado</li>
                    <li>✔️ TV de tela plana</li>
                    <li>✔️ Café da manhã incluso</li>
                    <li>✔️ Banheiro privativo</li>
                </ul>

                <div className="room-price-box">
                    <div>
                        <span className="room-price">R$ {room.price}</span>
                        <small>/ noite</small>
                    </div>

                    <Link to={`/reservar/${room.id}`} className="room-btn">
                        Reservar agora
                    </Link>

                </div>
                <button className="room-btn-secondary" onClick={() => setShowHotel(!showHotel)}>
                        Ver o hotel
                </button>
            </div>

            {showHotel && (
            <section className="hotel-details">
                <img src={room.hotelImage} alt={`Hotel em ${room.city}`} />
                <div className="hotel-details-info">
                    <h2>Hotel em {room.city}</h2>
                    <p>
                        Localizado em {room.city}, nosso hotel oferece conforto,
                        exclente localização e uma experiência completa para sua 
                        estadia.
                    </p>
                </div>
            </section>
        )}
        </section>

    )
}

export default RoomDetails;