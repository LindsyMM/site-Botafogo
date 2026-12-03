import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Animar from "@/components/Animar";
import { titulos } from "@/lib/dados";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return titulos.map((t) => ({ slug: t.slug }));
}

export default async function TituloPage({ params }: Props) {
    const { slug } = await params;
    const titulo = titulos.find((t) => t.slug === slug);

    if(!titulo) notFound();

    return (
        <main className="min-h-screen bg-black px-6 pt-32 pb-20 text-white">
            <Animar de={{ opacity: 0, y: 60 }}>
                <div className="mx-auto max-w-4xl">
                    <Link href="/#titulos" className="text-zinc-400 hover:text-white">
                        ← Voltar
                    </Link>
                    <div className="relative mt-6 h-96 overflow-hidden rounded-xl">
                        <Image
                            src={titulo.foto}
                            alt={titulo.nome}
                            fill
                            sizes="100vw"
                            className="object-cover"
                        />
                    </div>
                    <h1 className="mt-8 text-6xl font-black">
                        {titulo.nome} {titulo.ano}
                    </h1>
                    <p className="mt-2 text-zinc-400">{titulo.local}</p>
                    <p className="mt-6 text-xl">{titulo.resumo}</p>
                </div>
            </Animar>
        </main>
    );
}