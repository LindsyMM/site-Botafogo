"use client";

import { useEffect, useState } from "react";
import { idolos } from "@/lib/dados";

export default function VotacaoPage() {
    const [ votos, setVotos ] = useState<Record<string, number>>({});

    useEffect(() => {
        setVotos(JSON.parse(localStorage.getItem("votos") ?? "{}"));
    }, []);

    function votar(nome: string) {
        const novos = { ...votos, [nome]: (votos[nome] ?? 0) + 1 };
        setVotos(novos);
        localStorage.setItem("votos", JSON.stringify(novos));
    }

    return (
        <main className="min-h-screen bg-black px-6 pt-32 pb-20 text-white">
            <div className="mx-auto max-w-4xl">
                <h1 className="text-6xl font-black">Votação.</h1>
                <p className="mt-2 text-zinc-400">
                    Quem é o maior ídolo? Os votos ficam no seu navegador.
                </p>
                <ul className="mt-10 space-y-3">
                    {idolos.map((idolo) => (
                        <li key={idolo.nome}
                            className="flex items-center justify-between rounded-xl bc-zinc-900 px-6 py-4">
                        <span className="text-2xl font-bold">
                            {idolo.nome}
                        </span>
                        <button onClick={() => votar(idolo.nome)}
                                className="rounded-full bg-white px-5 py-2 font-bold text-black hover:scale-105">
                                    * {votos[idolo.nome] ?? 0}
                                </button>
                            </li>
                    ))}
                </ul>
            </div>
        </main>
    );
}