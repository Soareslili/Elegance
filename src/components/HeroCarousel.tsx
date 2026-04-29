import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Joia1 from "../assets/Img-1.png";
import Joia2 from '../assets/Img-2.png';
import Joia3 from '../assets/Img-3.png';


const Modelo = [
    {
        id: 1,
        image: Joia1,
        title: "Elegância que transforma cada detalhe",
        description: "Descubra joias que elevam sua presença",
    },
    {
        id: 2,
        image: Joia2,
        title: "Delicadeza que encanta",
        description: "Peças sofisticadas para momentos especiais",
    },
    {
        id: 3,
        image: Joia3,
        title: "Brilhe com autenticidade",
        description: "Joias únicas para realçar sua essência",
    },
];

const HeroCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const M = Modelo.length;

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((p) => (p + 1) % Modelo.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [M]);


    const nextSlide = () => setCurrentSlide((p) => (p + 1) % Modelo.length);
    const prevSlide = () => setCurrentSlide((p) => (p - 1 + Modelo.length) % Modelo.length);



    return (
        <section
            className="relative min-h-screen bg-bg-primary overflow-hidden py-20"
            id="home"
            aria-live="polite"
        >
            {Modelo.map((s, i) => (
                <div
                    key={s.id}
                    className={`absolute inset-0 transition-opacity duration-700 ${i === currentSlide ? "opacity-100" : "opacity-0"
                        }`}
                    aria-hidden={i !== currentSlide}
                >
                    <div className="h-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-2 items-center">

                        {/* TEXTO */}
                        <div className="z-10 text-text-primary text-center md:text-left">
                            <h2 className="font-serif text-4xl md:text-6xl font-bold leading-tight max-w-xl">
                                “{s.title}”
                            </h2>

                            <p className="mt-8 font-serif italic text-xl md:text-2xl text-text-secundary max-w-md">
                                {s.description}
                            </p>
                            <div className=" flex items-center gap-3">
                                <a
                                    href="/produtos"
                                    className="
mt-10 inline-flex items-center justify-center 
bg-bg-primary border border-black text-black 
px-12 py-2 font-serif italic text-xl 

transition-all duration-300 ease-in-out

hover:bg-black hover:text-white hover:scale-105
"
                                >
                                    Expore Coleções
                                </a>

                                <a
                                    href="/produtos"
                                    className="mt-10 inline-flex items-center justify-center bg-btn px-12 py-2 font-serif italic text-xl text-white hover:bg-white hover:border border-black hover:text-black transition-all duration-300 ease-in-out hover:scale-105"
                                >
                                    Compre Agora
                                </a>
                            </div>

                        </div>

                        {/* IMAGEM */}
                        <div className="relative h-[400px] md:h-[700px] mt-28 flex items-end justify-center md:justify-end">
                            <img
                                src={s.image}
                                alt={s.title}
                                className="h-full w-full object-contain md:object-cover object-bottom"
                            />
                        </div>
                    </div>
                </div>
            ))}

            {/* SETA ESQUERDA */}
            <button
                onClick={prevSlide}
                aria-label="Slide anterior"
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 cursor-pointer rounded-full bg-white text-black flex items-center justify-center shadow-md hover:scale-105 transition"
            >
                <ChevronLeft className="h-8 w-8" />
            </button>

            {/* SETA DIREITA */}
            <button
                onClick={nextSlide}
                aria-label="Próximo slide"
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 cursor-pointer rounded-full bg-white text-black flex items-center justify-center shadow-md hover:scale-105 transition"
            >
                <ChevronRight className="h-8 w-8" />
            </button>
        </section>
    );
};

export default HeroCarousel;