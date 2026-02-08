import parque from "../assets/parque.jpg"
import avenida from "../assets/avenida.jpg"
import batman from "../assets/batman.jpg"
import mercado from "../assets/mercado.jpg"
import forte from "../assets/forte.jpg"
import teleferico from "../assets/teleferico.jpg"
import aquario from "../assets/aquario.jpg"
import feirinha from "../assets/feirinha.jpg"
import tamar from "../assets/tamar.jpg"
import aquarioub from "../assets/aquarioub.jpg"
import ilha from "../assets/ilha.jpg"
import praca from "../assets/praca.jpg"

const attractionss = [
    {
        id: 1,
        city: "São Paulo",
        name: "Parque Ibirapuera",
        type: "Natureza / Lazer",
        distance: "2 km",
        description: "Área verde icônica da cidade, ideal para caminhadas, lazer e eventos culturais.",
        image: parque,
    },
    {
        id: 2,
        city: "São Paulo",
        name: "Avenida Paulista",
        type: "Culttura / Urbano",
        distance: "1.5 km",
        description: "Principal avenida cultural da cidade, com museus, cafés e centros culturais.",
        image: avenida,
    },
    {
        id: 3,
        city: "São Paulo",
        name: "Beco do Batman",
        type: "Arte / Cultura",
        distance: "4 km",
        description: "Galeria a céu aberto com grafites famosos e ambiente artístico.",
        image: batman,
    },
    {
        id: 4,
        city: "São Paulo",
        name: "Mercado Municipal",
        type: "Gastronomia",
        distance: "6 km",
        description: "Mercado tradicional conhecido pela culinária e arquitetura histórica.",
        image: mercado,
    },
    {
        id: 5,
        city: "Guarujá",
        name: "Forte dos Andradas",
        type: "História / Cultura",
        distance: "6 km",
        description: "Forte histórico com vista panorâmica e trilhas guiadas.",
        image: forte,
    },
    {
        id: 6,
        city: "Guarujá",
        name: "Teleférico do Morro da Campina",
        type: "Lazer / Mirante",
        distance: "2 km",
        description: "Passeio com vista privilegiada da cidade e da orla.",
        image: teleferico,
    },
    {
        id: 7,
        city: "Guarujá",
        name: "Aquário do Guarujá",
        type: "Família / Educação",
        distance: "1 km",
        description: "Espaço educativo com espécies marinhas, ideal para famílias.",
        image: aquario,
    },
    {
        id: 8,
        city: "Guarujá",
        name: "Feirinha de Artesanato das Astúrias",
        type: "Cultura Local",
        distance: "3 km",
        description: "Feira com produtos artesanais e lembranças da região.",
        image: feirinha,
    },
    {
        id: 9,
        city: "Ubatuba",
        name: "Projeto Tamar",
        type: "Educação Ambiental",
        distance: "3 km",
        description: "Centro de conservação das tartarugas marinhas com atividades educativas.",
        image: tamar,
    },
    {
        id: 10,
        city: "Ubatuba",
        name: "Aquário de Ubatuba",
        type: "Família / Cultura",
        distance: "1.8 km",
        description: "Aquário com foco em espécies marinhas da região.",
        image: aquarioub,
    },
    {
        id: 11,
        city: "Ubatuba",
        name: "Ilha Anchieta",
        type: "Natureza / História",
        distance: "8 km",
        description: "Parque estadual com trilhas, ruínas históricas e natureza preservada.",
        image: ilha,
    },
    {
        id: 12,
        city: "Ubatuba",
        name: "Feirinha da Praça da Baleia",
        type: "Cultura Local",
        distance: "5 km",
        description: "Feira de artesanato e comidas típicas da região.",
        image: praca,
    },
]

export default attractionss;