import { Link } from "react-router-dom";
import "./HotelCard.css"

function HotelCard({ room }){
    return(
        <div className="hotel-card">
            <div className="hotel-card-image">
                <img src={room.image} alt={room.name} />
                <span className="hotel-city">{room.city}</span>
                <span className="hotel-rating">⭐ {room.rating}</span>
            </div>

            <div className="hotel-card-content">
                <h3>{room.name}</h3>
                <p className="hotel-description">
                    {room.description}
                </p>

                <div className="hotel-card-footer">
                    <div className="hotel-price">
                        <span>R$ {room.price}</span>
                        <small>/ noite</small>
                    </div>

                    <Link to={`/room/${room.id}`} className="hotel-btn">
                      Ver detalhes
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default HotelCard;