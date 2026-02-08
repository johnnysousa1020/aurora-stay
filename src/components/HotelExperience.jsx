import "./HotelExperience.css"
import hotelimg from "../assets/sobre.jpg"
import { useNavigate } from "react-router-dom";

function HotelExperience(){
    const navigate = useNavigate()

    return(
        <section className="hotel-experience">
            <div className="hotel-experience-container">

                <div className="hotel-image">
                    <img src={hotelimg} alt="Aurora Stay Hotel" />
                </div>

                <div className="hotel-content">
                    <h2>Viva a experiência Aurora Stay</h2>
                    <p>
                        Hotéis localizados em São Paulo, Guarujá e Ubatuba,
                        pensados para oferecer conforto, sofisticação 
                        experiências inesquecíveis
                    </p>

                    <ul>
                        <li>Localizações privilegiadas</li>
                        <li>Arquitetura moderna</li>
                        <li>Atendimento premium</li>
                    </ul>

                    <button onClick={() => navigate("/hotels")}>Ver hotéis</button>
                </div>
            </div>
        </section>
    )
}

export default HotelExperience;