"use client";

import SectionWrapper from "./SectionWrapper";

export default function PreguntaCentral() {
  return (
    <SectionWrapper className="bg-black py-28 md:py-40">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-8">
          La pregunta central
        </p>
        <h2
          className="font-black text-white leading-tight"
          style={{ fontSize: "clamp(1.8rem, 5.5vw, 4.2rem)" }}
        >
          "¿Cómo debería{" "}
          <span className="text-[#0666EB]">Revolut</span>{" "}
          construir el futuro de los servicios financieros para{" "}
          <span
            style={{
              borderBottom: "3px solid #0666EB",
              paddingBottom: "2px",
            }}
          >
            jóvenes en México
          </span>
          ?"
        </h2>
      </div>
    </SectionWrapper>
  );
}
