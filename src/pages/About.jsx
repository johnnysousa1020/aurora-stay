import "./About.css"
import aboutimage from "../assets/about.jpg"

function About(){
    return(
        <section className="about">
            <div className="about-container">
                <div className="about-image">
                    <img src={aboutimage} alt="Aurora Stay Hotel" />
                </div>

                <div className="about-content">
                    <h1>Sobre a Aurora Stay</h1>
                    <p>
                        A Aurora Stay nasceu com o propósito de oferecer experiência únicas
                        de hospedagem, unindo conforto, elegância e praticidade em destinos
                        cuidadosamente selecionados.
                    </p>
                    <p>
                        Nossos hotéis são pensados para atender tanto viajantes a lazer 
                        quanto a negócios, sempre priorizando bem-estar, localização 
                        estratégica e atendimento de excelência.
                    </p>

                    <div className="about-highlights">
                        <div>
                            <strong>🏩 Conforto premium</strong>
                            <span>Ambientes modernos e acolhedores</span>
                        </div>

                        <div>
                            <strong>📍 Localização estratégica</strong>
                            <span>Próximo aos principais pontos da cidade</span>
                        </div>

                        <div>
                            <strong>⭐ Experiência completa</strong>
                            <span>Serviços pensados para sua tranquilidade</span>
                        </div>
                    </div>

                    <div className="abou-cidade">
                        <h3>Cidades atendidas</h3>
                        <ul>
                            <li>São Paulo</li>
                            <li>Guarujá</li>
                            <li>Ubatuba</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About;