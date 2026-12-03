import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-black text-zinc-400 px-6 py-12 border-t border-zinc-800">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6">
                <p className="text-white font-semibold">
                    ★ Botafogo de Futebol e Regatas
                </p>
                <Link href="/#inicio" className="hover:text-white">
                    ↑ Voltar ao topo
                </Link>
            </div>
        </footer>
    );
}