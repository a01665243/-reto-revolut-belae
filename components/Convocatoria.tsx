"use client";

import SectionWrapper from "./SectionWrapper";
import { ArrowRight } from "lucide-react";

export default function Convocatoria() {
  return (
    <SectionWrapper className="bg-[#F7F7F7] py-24">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Convocatoria
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-black mb-10 leading-tight">
          La invitación
        </h2>

        <div className="space-y-5 text-black/70 text-lg leading-relaxed">
          <p>
            Revolut invita a estudiantes del Tecnológico de Monterrey a participar en el{" "}
            <strong className="text-black">Reto Revolut × BeLAE</strong>, una iniciativa para imaginar cómo deberían evolucionar los servicios financieros para la siguiente generación de usuarios en México.
          </p>
          <p>
            Buscamos propuestas <strong className="text-black">prácticas, claras y accionables</strong>. No buscamos ensayos teóricos. Queremos ideas que puedan explicarse con lógica de negocio, entendimiento del usuario y métricas concretas.
          </p>
        </div>

        <div className="mt-12">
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
