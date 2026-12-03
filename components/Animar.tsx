"use client";

import { motion, type TargetAndTransition } from "motion/react";

type Props = { children: React.ReactNode; de: TargetAndTransition; atraso?: number };

const normal = { opacity: 1, x: 0, y: 0, scale: 1, rotateY: 0, clipPath: "inset(0% 0% 0% 0%)" };

export default function Animar({ children, de, atraso = 0 }: Props) {
    return (
        <motion.div initial="fora" whileInView="dentro" viewport={{ once: true, amount: 0.3 }}>
            <motion.div variants={{ fora: de, dentro: normal }} transition={{ duration: 0.9, delay: atraso }}>
                {children}
            </motion.div>
        </motion.div>
    );
}