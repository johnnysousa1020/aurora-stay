import "./Hotels.css"
import hoteis from "../data/hotels";

function Hotels(){
    return(
        <section className="hotelsis">
            <h2>Nossos hotéis</h2>
            <p>Conheça as unidades do Aurora Stay</p>

            <div className="hotelsis-grid">
                {hoteis.map((hotel) => (
                    <div key={hotel.id} className="hotelis-card">
                        <img src={hotel.image} alt={hotel.city} />
                        <h3>{hotel.city}</h3>
                        <p>{hotel.description}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Hotels;