import attractionss from "../data/attractions";
import AttractionCard from "./AttractionCard";
import "./Attractions.css"

function Attractions(){
    const cities = ["São Paulo", "Guarujá", "Ubatuba"]

    return(
        <div className="attraction-page">
            {cities.map((city) => (
                <section key={city} className="city-section">
                    <h2 className="city-title">
                        Atrações em {city}
                    </h2>

                    <div className="attractions-container">
                        {attractionss
                        .filter((attraction) => attraction.city === city)
                        .map((attraction) => (
                            <AttractionCard 
                            key={attraction.id}
                            attraction={attraction}/>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    )
}

export default Attractions;