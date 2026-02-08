import rooms from "../data/rooms";
import HotelCard from "../components/HotelCard";
import "./Home.css"

function Home(){
    return(
        <main className="container">
            <section className="hero">
                <h1>Encontre o hotel ideal para sua estadia</h1>
                <p>Conforto, praticidade e as melhores opções para você.</p>
            </section>

            <section className="rooms">
                <h2>Nossos Quartos</h2>

                <div className="rooms-grid">
                    {rooms.map(room => (
                        <HotelCard key={room.id} room={room}/>
                    ))}
                </div>
            </section>
        </main>
    )
}

export default Home;