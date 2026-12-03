import { idolos } from "@/lib/dados";

export const dynamic = "force-dynamic";

export default function IdolosPage() {
    const hora = new Date().toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo" });

    return (
        <main className="min-h-screen bg-black px-6 pt-32 pb-20 text-white">
            <div className="mx-auto max-w-4xl">
                <h1 className="text-6x font-black">Ídolos.</h1>
                <p className="mt-2 text-zinc-400">
                    Página gerada no servidor às {hora}. Recarregue e veja a hora mudar.
                </p>
                <ul className="mt-10 divide-y divide-zinc-800">
                    {idolos.map((idolo) => (
                        <li key={idolo.nome} className="flex justify-between py-5 text-2xl">
                            <span className="font-bold">{idolo.nome}</span>
                            <span className="text-zinc-500">{idolo.posicao}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
}