import "./Footer.css"

function Footer(){
    return(
    <footer className="footer">
        <div className="footer-container">

            <div className="footer-column">
                <h3>Aurora Stay</h3>
                <p>
                    Conforto, praticidade e experiência únicas para
                    sua estadia.
                </p>
            </div>

            <div className="footer-column">
                <h4>Nossa Experiência</h4>
                <ul>
                    <li>Atendimento personalizado</li>
                    <li>Localizações privilegiadas</li>
                    <li>Conforto premium</li>
                    <li>Reservas rápidas e seguras</li>
                </ul>
            </div>

            <div className="footer-column">
                <h4>Destinos</h4>
                <ul>
                    <li>São Paulo</li>
                    <li>Guarujá</li>
                    <li>Ubatuba</li>
                </ul>
            </div>
        </div>

        <div className="footer-bootom">
            <p>
                2026 Aurora Stay - Todos os direitos reservados.
            </p>
        </div>
    </footer>
    )
}

export default Footer;