"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const letras = "GLORIOSO".split("");

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] })
    const zoom = useTransform(p, [0, 1], [1, 1.15]);
    const brilho = useTransform(p, [0, 1], [1, 0]);
    const subir = useTransform(p, [0, 1], [0, -200]);

    return (
        <section ref={ref} id="inicio" className="relative h-screen overflow-hidden bg-black">
            <motion.div style={{ scale: zoom, opacity: brilho }} className="absolute inset-0">
                <Image src="/img/alex-telles.jpg" alt="Alex Telles com a camisa do Botafogo" fill priority sizes="100vw" className="object-cover grayscale" />
                <div className="absolute inset-0 bg-black/40" />
            </motion.div>

            <motion.h1 style={{ y:subir }} className="absolute inset-x-0 top-[15%] flex justify-center text-[13vw] leading-none font-black text-white">
                {letras.map((letra, i) => (
                    <motion.span key={i} initial={{ y: -500, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", bounce: 0.4, delay: 0.5 + i * 0.08 }}>
                        {letra}
                    </motion.span>
                ))}
            </motion.h1>
        </section>
    );
}