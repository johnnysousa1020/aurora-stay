import "./Features.css"

function Features(){
    return(
        <section className="features">
            <div className="features-grid">

                <div className="feature-item">
                    <span className="feature-icon">🛏️</span>
                    <h3>Conforto Premium</h3>
                    <p>Quartos planejatos para oferecer máximo
                        conforto e descanso.
                    </p>
                </div>

                <div className="feature-item">
                    <span className="feature-icon">📍</span>
                    <h3>Ótima Localização</h3>
                    <p>Hotéis em São Paulo, Guarujá e Ubatuba.</p>
                </div>

                <div className="feature-item">
                    <span className="feature-icon">☕</span>
                    <h3>Café da Manhã</h3>
                    <p>Café da manhã incluso em todas as reservas.</p>
                </div>

                <div className="feature-item">
                    <span className="feature-icon">📶</span>
                    <h3>Wi-Fi Gratuito</h3>
                    <p>Internet rápida e gratuita em todo o hotel.</p>
                </div>
            </div>
        </section>
    )
}

export default Features;