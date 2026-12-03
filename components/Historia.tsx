import Link from "next/link";
import Animar from "./Animar";

export default function Historia() {
    return (
        <section id="historia" className="bg-white px-6 py-32 text-black">
            <Animar de={{ opacity: 0, scale: 0.8 }}>
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-sm tracking-widest text-zinc-500">
                        DESDE 1904
                    </p>
                    <h2 className="mt-4 text-5xl font-black md:text-6xl">
                        Campeão da América. 2024.
                    </h2>
                    <p className="mt-6 text-lg text-zinc-600">
                        Libertadores e Brasileirão no mesmo ano. A estrela Solitária nunca brilhou tanto.
                    </p>
                    <Link href="#titulos" className="mt-10 inline-block rounded-full bg-black px-8 py-4 text-white transition hover:scale-105">
                        Ver os títulos
                    </Link>
                </div>
            </Animar>
        </section>
    );
}