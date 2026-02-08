import "./AttractionCard.css"

function AttractionCard({ attraction }){
    return(
        <div className="attraction-card">
            <img src={attraction.image} 
            alt={attraction.name} 
            className="attraction-image"/>

            <div className="attraction-content">
                <span className="attraction-type">{attraction.type}</span>
                <h3>{attraction.name}</h3>
                <p>{attraction.description}</p>

                <div className="attraction-footer">
                    <span>📍 {attraction.city}</span>
                    <span>🚗 {attraction.distance}</span>
                </div>
            </div>
        </div>
    )
}

export default AttractionCard;