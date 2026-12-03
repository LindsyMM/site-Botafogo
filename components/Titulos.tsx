import Animar from "./Animar";
import TituloCard from "./TituloCard";
import { titulos } from "@/lib/dados";

export default function Titulos() {
    return (
        <section id="titulos" className="bg-zinc-950 px-6 py-32 text-white">
            <div className="mx-auto max-w-6xl">
                <h2 className="text-5xl font-black">Títulos.</h2>
                <p className="mt-2 text-zinc-400">O Glorioso, através dos anos.</p>
                < div className="mt-12 gap-8 [perspective:1000px md:grid-cols-3]">
                    {titulos.map((titulo, i) => (
                        <Animar 
                            key={titulo.slug}
                            de={{ opacity: 0, rotateY: 90 }}
                            atraso={i * 0.2}
                        >
                            <TituloCard {...titulo} />
                        </Animar>
                    ))}
                </div>
            </div>
        </section> 
    );
}