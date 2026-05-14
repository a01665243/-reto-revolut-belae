"use client";

import SectionWrapper from "./SectionWrapper";
import { ArrowRight, Info } from "lucide-react";

const STEPS = [
  {
    n: "01",
    title: "Hazte usuario de Revolut",
    desc: 'Descarga la app, regístrate y obtén $300 MXN de bienvenida usando el QR o link oficial. Al finalizar el onboarding, la app te asigna tu RevTag.',
  },
  {
    n: "02",
    title: "Forma tu equipo",
    desc: "Reúne a un grupo de 3 a 5 estudiantes. Todos deben ser usuarios activos de Revolut.",
  },
  {
    n: "03",
    title: "Regístrate en la convocatoria",
    desc: "Completa el formulario de registro con los datos de todos los integrantes.",
  },
  {
    n: "04",
    title: "Incluye el RevTag de cada integrante",
    desc: "Al registrarte, incluye el RevTag de todos. Es el identificador único de cada usuario dentro de Revolut.",
  },
  {
    n: "05",
    title: "Prepara y entrega tu propuesta",
    desc: "Construye una presentación ejecutiva de máximo 8 minutos y entrégala antes del 5 de junio.",
  },
];

export default function ComoParticipar() {
  return (
    <SectionWrapper className="bg-[#F7F7F7] py-24">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Cómo participar
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-black mb-14 leading-tight">
          Cinco pasos para entrar al reto
        </h2>

        <div className="space-y-0">
          {STEPS.map(({ n, title, desc }, i) => (
            <div
              key={n}
              className="flex gap-6 pb-10 relative"
            >
              {/* Line */}
              {i < STEPS.length - 1 && (
                <div className="absolute left-5 top-10 bottom-0 w-px bg-black/10" />
              )}
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-black flex items-center justify-center z-10">
                <span className="text-white text-xs font-black">{n}</span>
              </div>
              <div className="pt-1.5">
                <h3 className="font-bold text-black text-lg mb-1">{title}</h3>
                <p className="text-black/55 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* RevTag callout */}
        <div className="mt-2 p-6 rounded-2xl border-2 border-[#0666EB]/30 bg-[#0666EB]/5">
          <div className="flex items-start gap-3">
            <Info size={18} className="text-[#0666EB] flex-shrink-0 mt-0.5" strokeWidth={2} />
            <div>
              <p className="font-bold text-black mb-2">Sobre el RevTag</p>
              <p className="text-black/65 text-sm leading-relaxed">
                El RevTag es el identificador único de cada usuario dentro de Revolut. Para tenerlo, descarga la app, completa el registro y la verificación de identidad (KYC) con tu INE. Al finalizar el onboarding la app te asigna tu RevTag personal, que vive dentro de tu perfil. Todos los integrantes del equipo deberán ser usuarios activos de Revolut y compartir su RevTag al momento de registrarse.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <a
            href="#registro"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-black text-white font-bold text-base hover:bg-[#0666EB] hover:scale-105 transition-all duration-200"
          >
            Registrar mi equipo
            <ArrowRight size={16} strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
