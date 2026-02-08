import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import RoomDetails from './pages/RoomDetails'
import Banner from './components/Banner'
import ReserveRoom from './pages/ReserveRoom'
import Reservation from './pages/Reservation'
import MyReservations from './pages/MyReservations'
import Features from './components/Features'
import HotelExperience from './components/HotelExperience'
import Footer from './components/Footer'
import About from './pages/About'
import MinhasReservas from './pages/MinhasReservas'
import Attractions from './components/Attractions'
import Info from './components/Infos'
import Hotels from './components/Hotels'
import './App.css'

function Layout() {
  const location = useLocation()

  return (
    <>
      <Header />

      {location.pathname === "/" && <Banner />}
      {location.pathname === "/" && <Features />}

      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/room/:id' element={<RoomDetails />}/>
        <Route path='/reservar/:id' element={<ReserveRoom />}/>
        <Route path='/reserva-sucesso' element={<MinhasReservas />}/>
        <Route path='/minhas-reservas' element={<MyReservations />}/>
        <Route path='/sobre' element={<About />}/>
        <Route path='/atracoes' element={<Attractions />}/>
        <Route path='/info' element={<Info />}/>
        <Route path='/hotels' element={<Hotels />}/>
      </Routes>

      {location.pathname === "/" && <HotelExperience />}
      {location.pathname === "/" && <Footer />}
    </>
  )
}

function App(){
  return(
    <HashRouter>
      <Layout />
    </HashRouter>
  )
}

export default App
