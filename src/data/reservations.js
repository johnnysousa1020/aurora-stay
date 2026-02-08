import deluxe from "../assets/deluxe.jpg"
import mar from "../assets/mar.jpg"

const reservations = [
    {
        id: 1,
        roomName: "Quarto Deluxe",
        city: "São Paulo",
        checkin: "10/03/2026",
        checkOut: "13/03/2026",
        guests: 2,
        total: 1260,
        image: deluxe,
    },
    {
        id: 2,
        roomName: "Suíte Vista Mar",
        city: "Ubatuba",
        checkin: "22/04/2026",
        checkOut: "25/04/2026",
        guests: 3,
        total: 2460,
        image: mar,
    },
]

export default reservations;