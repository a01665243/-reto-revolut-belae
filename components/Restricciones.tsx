"use client";

import { useState } from "react";
import SectionWrapper from "./SectionWrapper";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ITEMS = [
  {
    title: "Geografía",
    desc: "La propuesta debe estar enfocada en México.",
  },
  {
    title: "Marca",
    desc: "La propuesta debe estar alineada a la identidad de Revolut, respetando lo que la marca transmite y comunica. El tono, la estética y la narrativa deben sentirse coherentes con cómo Revolut se presenta hoy ante sus usuarios: clara, moderna, confiable y enfocada en simplificar la vida financiera.",
  },
  {
    title: "Regulación",
    desc: "Revolut es un banco regulado por la CNBV. Todas las propuestas deben ser legales y operar dentro del marco regulatorio mexicano, sin sugerir prácticas, productos o promesas que estén fuera de lo que un banco autorizado puede ofrecer.",
  },
  {
    title: "Originalidad",
    desc: "La propuesta debe ser desarrollada por los integrantes del equipo.",
  },
  {
    title: "Estrategia integral",
    desc: "La propuesta debe ser integral, viable y factible, y debe dar solución a los tres frentes mencionados, conjuntándolos entre sí para construir una estrategia completa que responda al reto en su totalidad.",
  },
  {
    title: "Medición",
    desc: "Cualquier propuesta debe poder medirse. Si no se puede medir, no se puede defender.",
  },
];

function AccordionItem({ title, desc, isOpen, onToggle }: {
  title: string; desc: string; isOpen: boolean; onToggle: () => void;
}) {
  return (
    <div className="border border-black/8 rounded-2xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-[#F0F6FF] transition-colors duration-200"
      >
        <span className="font-bold text-black text-base">{title}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={18} strokeWidth={2} className="text-black/40" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 pb-5 pt-2 bg-white border-t border-black/5">
              <p className="text-black/60 leading-relaxed">{desc}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Restricciones() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <SectionWrapper className="bg-[#F7F7F7] py-24">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Restricciones y consideraciones
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-black mb-4 leading-tight">
          Diseña dentro de lo posible
        </h2>
        <p className="text-black/55 mb-12 leading-relaxed">
          Una buena propuesta opera dentro de límites reales. Estas restricciones acercan el ejercicio a la realidad de la empresa.
        </p>

        <div className="space-y-3">
          {ITEMS.map((item, i) => (
            <AccordionItem
              key={item.title}
              {...item}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
