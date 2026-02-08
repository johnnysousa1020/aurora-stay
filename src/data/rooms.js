import standa from "../assets/standa.jpg"
import deluxe from "../assets/deluxe.jpg"
import familia from "../assets/familia.jpg"
import suite from "../assets/suite.jpg"
import economico from "../assets/economico.jpg"
import mar from "../assets/mar.jpg"
import executivo from "../assets/executivo.jpg"
import master from "../assets/master.jpg"
import sao from "../assets/saopaulo.jpg"
import ubatuba from "../assets/ubatuba.jpg"
import guaruja from "../assets/guaruja.jpg"
import quarosao from "../assets/quartosao.jpeg"
import quarogu from "../assets/quartogu.jpeg"
import quaroub from "../assets/quartoub.jpeg"


const rooms = [
    {
        id: 1,
        name: "Quarto Standard",
        price: 280,
        rating: 4.5,
        city: "São Paulo",
        image: standa,
        hotelImage: sao,
        description: "Conforto e praticidade para uma estadia agradável."
    },
    {
        id: 2,
        name: "Quarto Deluxe",
        price: 420,
        rating: 4.8,
        city: "Guarujá",
        image: deluxe,
        hotelImage: guaruja,
        description: "Mais espaço, conforto premium e vista incrível."
    },
    {
        id: 3,
        name: "Quarto Family",
        price: 560,
        rating: 4.9,
        city: "Ubatuba",
        image: familia,
        hotelImage: ubatuba,
        description: "Ideal para famílias que buscam conforto e praticidade."
    },
    {
        id: 4,
        name: "Suite Luxo",
        price: 750,
        rating: 5.0,
        city: "Ubatuba",
        image: suite,
        hotelImage: ubatuba,
        description: "Experiência completa com acabamento de alto padrão."
    },
    {
        id: 5,
        name: "Quarto Econômico",
        price: 220,
        rating: 4.2,
        city: "São Paulo",
        image: economico,
        hotelImage: sao,
        description: "Ótima opção para quem busca economia e conforto."
    },
    {
        id: 6,
        name: "Suíte Vista Mar",
        price: 820,
        rating: 4.9,
        city: "Guarujá",
        image: mar,
        hotelImage: guaruja,
        description: "Vista incrível para o mar com total conforto."
    },
    {
        id: 7,
        name: "Quarto Executivo",
        price: 480,
        rating: 4.7,
        city: "São Paulo",
        image: executivo,
        hotelImage: sao,
        description: "Ideal para viagens de negócios e estadias rápidas."
    },
    {
        id: 8,
        name: "Suíte Master",
        price: 980,
        rating: 5.0,
        city: "Guarujá",
        image: master,
        hotelImage: guaruja,
        description: "O máximo em luxo, conforto e exclusividade."
    },
    {
        id: 9,
        name: "Quarto Pet Friendly Premium",
        price: 520,
        rating: 4.9,
        city: "São Paulo",
        image: quarosao,
        hotelImage: sao,
        description: "Quarto amplo com cama de casal, banheiro moderno e caminha exclusiva para seu pet."
    },
    {
        id: 10,
        name: "Suite Pet Friendly Vista Mar",
        price: 780,
        rating: 5.0,
        city: "Guarujá",
        image: quarogu,
        hotelImage: guaruja,
        description: "Suite espaçosa com vista para o mar, banheiro completo e conforto especial para seu pet."
    },
    {
        id: 11,
        name: "Quarto Pet Friendly Familia",
        price: 640,
        rating: 4.8,
        city: "Ubatuba",
        image: quaroub,
        hotelImage: ubatuba,
        description: "Ideal para famílias e pets, com ambiente amplo banheiro confortável e espaço dedicado ao animal."
    },
]

export default rooms;