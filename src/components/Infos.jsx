import "./Info.css"

function Info() {
    return (
        <section className="info-container">
            <h1>Informações do Hóspede</h1>

            <div className="info-grid">
                <div className="info-card">
                    <h3>🕒 Check-in & Check-out</h3>
                    <p><strong>Check-in:</strong> a partir das 14h</p>
                    <p><strong>Check-out:</strong> até 12h</p>
                    <p>Late check-out sujeito à disponibilidade.</p>
                </div>

                <div className="info-card">
                    <h3>🐾 Pet Friendly</h3>
                    <p>O hotel aceita pets de pequeno e médio porte.</p>
                    <p>Limite de 2 pet por quarto.</p>
                    <p>Taxa adicional pode ser aplicada.</p>
                </div>

                <div className="info-card">
                    <h3>📋 Regras da Hospedagem</h3>
                    <p>Proibido fumar nos quartos.</p>
                    <p>Silêncio após as 22h.</p>
                    <p>Documento obrigatório no check-in.</p>
                </div>

                <div className="info-card">
                    <h3>🍳 Café da Manhã</h3>
                    <p>Servido das 7h às 10h.</p>
                    <p>Incluso na diária.</p>
                    <p>opções variadas para todos os gostos.</p>
                </div>

                <div className="info-card">
                    <h3>📞 Contato Rápido</h3>
                    <p>📱 WhatsApp: (11) 99999-9999.</p>
                    <p>☎️ Telefone: (11) 3333-3333.</p>
                    <p>✉️ Email: contato@aurorastay.com.</p>
                </div>
            </div>
        </section>
    )
}

export default Info;