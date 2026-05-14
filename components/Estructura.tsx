"use client";

import SectionWrapper from "./SectionWrapper";

const FRENTES = [
  {
    n: "01",
    title: "Estrategia de crecimiento",
    focus: "Negocio, adquisición y retención",
    question: "¿Cómo harías que Revolut se convierta en la app financiera preferida de estudiantes universitarios en México?",
  },
  {
    n: "02",
    title: "Producto e inteligencia artificial",
    focus: "Producto, experiencia de usuario e IA",
    question: "¿Qué funcionalidad debería construir Revolut para ser más útil para jóvenes mexicanos?",
  },
  {
    n: "03",
    title: "Activación digital en campus",
    focus: "Distribución, activación y medición",
    question: "¿Cómo lanzarías Revolut dentro de campus del Tec sin depender de un stand físico?",
  },
];

export default function Estructura() {
  return (
    <SectionWrapper id="estructura" className="bg-[#F7F7F7] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Estructura del reto
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 leading-tight max-w-2xl">
          Una pregunta, tres frentes de trabajo
        </h2>
        <p className="text-black/55 text-lg max-w-2xl mb-14 leading-relaxed">
          Cada equipo trabajará los tres frentes como un solo proyecto integral. La propuesta final debe conectarlos entre sí y construir una estrategia coherente y completa para Revolut.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {FRENTES.map(({ n, title, focus, question }) => (
            <div
              key={n}
              className="bg-white rounded-3xl p-8 border border-black/5 hover:border-[#0666EB]/20 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="text-[#0666EB] font-black text-5xl mb-4 leading-none">{n}</div>
              <h3 className="font-black text-black text-xl mb-2">{title}</h3>
              <p className="text-xs font-bold tracking-widest uppercase text-black/35 mb-5">{focus}</p>
              <p className="text-black/60 leading-relaxed text-sm italic mt-auto">"{question}"</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
