import Image from "next/image";
import Link from "next/link";

type Props = {  slug: string; ano: number; nome: string; local: string; foto: string };

export default function TituloCard({ slug, ano, nome, local, foto }: Props) {
    return (
        <Link href={`/titulos/${slug}`} className="group block">
            <div className="relative h-64 overflow-hidden rounded-xl">
                <Image 
                    src={foto} 
                    alt={nome} 
                    fill 
                    sizes="33vw"
                    className="object-cover grayscale transition duration-500 group-hover:grayscale-0 group-hover:scale-110"/>
                </div>
                <p className="mt-4 text-4xl font-black">{ano}</p>
                <p className="text-zinc-400">{nome} . {local}
                </p>
            </Link>
    );
}