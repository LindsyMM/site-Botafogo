import Link from "next/link";

export default function Navbar() {
    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-black/70 text-white backdrop-blur">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <Link href="/" className="text-xl font-black tracking-wide">
                 ★ BOTAFOGO
                </Link>
                <div className="flex gap-6 text-sm">
                    <Link href="/#titulos" className="hover:text-zinc-400">
                        Títulos
                    </Link>
                    <Link href="/idolos" className="hover:text-zinc-400">
                        Ídolos
                    </Link>
                    <Link href="/votacao" className="hover:text-zinc-400">
                        Votação
                    </Link>
                </div>
            </nav>
        </header>
    );
}