"use client";

import Image from "next/image";
import SectionWrapper from "./SectionWrapper";
import { ExternalLink } from "lucide-react";

export default function QuienOrganiza() {
  return (
    <SectionWrapper className="bg-[#060606] py-24 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Image
          src="/logos/logo-belae.png"
          alt="BeLAE"
          width={120}
          height={48}
          className="h-14 w-auto mx-auto mb-8 object-contain"
        />
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Quién organiza
        </p>
        <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
          Organizado por BeLAE
        </h2>
        <p className="text-white/55 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          Sociedad de Alumnos de la Licenciatura en Estrategia y Transformación de Negocios. Nuestra misión es ser el puente entre líderes y su potencial de impacto. Organizamos eventos y programas que conectan a la comunidad con oportunidades para crecer y tener impacto real. Con más de 7 años de antigüedad en el Tecnológico de Monterrey, Ciudad de México, somos un referente en la comunidad académica colaborando con empresas de renombre, directivos y alumnos destacados.
        </p>
        <a
          href="https://www.instagram.com/belae_ccm?igsh=dmw4c3h1eDNkdWF5"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-bold text-base hover:border-white hover:bg-white/6 hover:scale-105 transition-all duration-200"
        >
          <ExternalLink size={18} strokeWidth={1.8} />
          Síguenos en Instagram
        </a>
      </div>
    </SectionWrapper>
  );
}
