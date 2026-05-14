"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
  Image,
} from "@react-pdf/renderer";
import type { RegisterPayload } from "@/app/api/register/route";

const BLUE = "#0666EB";
const BLACK = "#000000";
const WHITE = "#FFFFFF";
const GRAY = "#888888";
const LIGHT = "#F5F5F5";

const styles = StyleSheet.create({
  page: { fontFamily: "Helvetica", backgroundColor: WHITE, padding: 0 },
  cover: {
    backgroundColor: BLACK,
    padding: 48,
    minHeight: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  coverBadge: {
    backgroundColor: BLUE,
    color: WHITE,
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 2,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 99,
    alignSelf: "flex-start",
    marginBottom: 32,
  },
  coverTitle: {
    color: WHITE,
    fontSize: 40,
    fontFamily: "Helvetica-Bold",
    lineHeight: 1.1,
    marginBottom: 16,
  },
  coverSubtitle: {
    color: GRAY,
    fontSize: 14,
    lineHeight: 1.5,
    maxWidth: 400,
  },
  coverTeamBox: {
    backgroundColor: "#111",
    borderRadius: 12,
    padding: 24,
    marginTop: 40,
  },
  coverTeamLabel: { color: BLUE, fontSize: 9, fontFamily: "Helvetica-Bold", letterSpacing: 2, marginBottom: 8 },
  coverTeamName: { color: WHITE, fontSize: 22, fontFamily: "Helvetica-Bold", marginBottom: 4 },
  coverTeamDate: { color: GRAY, fontSize: 11 },
  sectionPage: { padding: 48, backgroundColor: WHITE },
  sectionTitle: {
    fontSize: 24,
    fontFamily: "Helvetica-Bold",
    color: BLACK,
    marginBottom: 16,
    paddingBottom: 12,
    borderBottom: `2px solid ${BLUE}`,
  },
  body: { fontSize: 10, color: "#333", lineHeight: 1.7, marginBottom: 10 },
  bold: { fontFamily: "Helvetica-Bold" },
  subsection: { fontSize: 12, fontFamily: "Helvetica-Bold", color: BLACK, marginTop: 16, marginBottom: 6 },
  bullet: { fontSize: 10, color: "#333", lineHeight: 1.7, marginBottom: 4, paddingLeft: 12 },
  table: { marginTop: 12, marginBottom: 12 },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: BLACK,
    padding: 8,
    borderRadius: 4,
    marginBottom: 2,
  },
  tableHeaderCell: { color: WHITE, fontSize: 9, fontFamily: "Helvetica-Bold", flex: 1 },
  tableRow: { flexDirection: "row", padding: 8, borderBottom: `1px solid #eee` },
  tableCell: { fontSize: 9, color: "#333", flex: 1 },
  teamTable: { marginTop: 16 },
  teamRow: {
    flexDirection: "row",
    padding: 10,
    borderBottom: `1px solid #eee`,
    backgroundColor: LIGHT,
    marginBottom: 2,
    borderRadius: 4,
  },
  teamCell: { fontSize: 9, color: "#333", flex: 1 },
  teamCellBold: { fontSize: 9, fontFamily: "Helvetica-Bold", color: BLACK, flex: 1 },
  blueBar: {
    backgroundColor: BLUE,
    height: 4,
    marginBottom: 24,
    borderRadius: 2,
  },
  footer: {
    position: "absolute",
    bottom: 24,
    left: 48,
    right: 48,
    flexDirection: "row",
    justifyContent: "space-between",
    borderTop: `1px solid #eee`,
    paddingTop: 8,
  },
  footerText: { fontSize: 8, color: GRAY },
});

const FECHAS = [
  ["Viernes 15 de mayo", "Lanzamiento de la convocatoria y apertura del registro"],
  ["Viernes 22 de mayo", "Cierre de la convocatoria"],
  ["Semana del 25 al 29 de mayo", "Construcción de propuestas y primera mentoría con profesores"],
  ["Semana del 1 al 4 de junio", "Segunda mentoría con profesores y finalización de propuestas"],
  ["Viernes 5 de junio", "Final en campus: presentación de propuestas y selección de finalistas"],
  ["8 al 10 de junio", "Final en oficinas de Revolut México ante directivos y el CEO"],
];

const CRITERIOS = [
  ["Claridad del problema", "20%", "Qué tan bien el equipo identifica y delimita el problema y al usuario objetivo."],
  ["Calidad de la solución", "25%", "Qué tan clara, relevante y diferenciada es la propuesta."],
  ["Impacto potencial para Revolut", "25%", "Qué tanto podría ayudar la idea a crecer, mejorar producto o activar usuarios."],
  ["Viabilidad de ejecución", "15%", "Qué tan realista es ejecutar la propuesta con recursos razonables."],
  ["Calidad de la presentación", "15%", "Qué tan bien está estructurada, explicada y defendida la propuesta."],
];

function Footer({ page }: { page: string }) {
  return (
    <View style={styles.footer} fixed>
      <Text style={styles.footerText}>Reto Revolut × BeLAE · Convocatoria 2026</Text>
      <Text style={styles.footerText}>{page}</Text>
    </View>
  );
}

export function ConvocatoriaPDF({ team }: { team?: RegisterPayload }) {
  const now = new Date().toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Document title="Convocatoria Reto Revolut × BeLAE 2026">
      {/* ── PORTADA ── */}
      <Page size="A4" style={styles.page}>
        <View style={styles.cover}>
          <View>
            <Text style={styles.coverBadge}>CONVOCATORIA ABIERTA · 15–22 DE MAYO</Text>
            <Text style={styles.coverTitle}>{"Reto Revolut\n× BeLAE"}</Text>
            <Text style={styles.coverSubtitle}>
              ¿Cómo debería Revolut construir el futuro de los servicios financieros para jóvenes en México?
            </Text>

            {team && (
              <View style={styles.coverTeamBox}>
                <Text style={styles.coverTeamLabel}>EQUIPO REGISTRADO</Text>
                <Text style={styles.coverTeamName}>{team.teamName}</Text>
                <Text style={styles.coverTeamDate}>Registrado el {now} · {team.memberCount} integrantes</Text>
              </View>
            )}
          </View>
          <View>
            <Text style={{ color: "#444", fontSize: 9 }}>
              Organizado por BeLAE · Tecnológico de Monterrey CDMX · 2026
            </Text>
          </View>
        </View>
      </Page>

      {/* ── CONVOCATORIA ── */}
      <Page size="A4" style={styles.sectionPage}>
        <View style={styles.blueBar} />
        <Text style={styles.sectionTitle}>1. Convocatoria</Text>
        <Text style={styles.body}>
          Revolut invita a estudiantes del Tecnológico de Monterrey a participar en el Reto Revolut × BeLAE, una iniciativa para imaginar cómo deberían evolucionar los servicios financieros para la siguiente generación de usuarios en México.
        </Text>
        <Text style={styles.body}>
          Buscamos propuestas prácticas, claras y accionables. No buscamos ensayos teóricos. Queremos ideas que puedan explicarse con lógica de negocio, entendimiento del usuario y métricas concretas.
        </Text>

        <Text style={styles.subsection}>Briefing ejecutivo</Text>
        {[
          ["Empresa", "Revolut"],
          ["Industria", "Banca digital"],
          ["Modalidad", "Equipos de 3 a 5 estudiantes"],
          ["Entrega", "Presentación ejecutiva de máximo 8 minutos"],
          ["Duración", "3 semanas aprox."],
          ["Premio", "Pitch presencial en oficinas de Revolut México frente a directivos y el CEO"],
        ].map(([k, v]) => (
          <View key={k} style={styles.tableRow}>
            <Text style={[styles.tableCell, styles.bold]}>{k}</Text>
            <Text style={styles.tableCell}>{v}</Text>
          </View>
        ))}
        <Footer page="Página 1" />
      </Page>

      {/* ── SOBRE REVOLUT ── */}
      <Page size="A4" style={styles.sectionPage}>
        <View style={styles.blueBar} />
        <Text style={styles.sectionTitle}>2. Sobre Revolut</Text>
        <Text style={styles.body}>
          Revolut nació en Londres en 2015 y hoy es uno de los bancos digitales más grandes del mundo, con presencia en más de 40 países y más de 65 millones de clientes a nivel global.
        </Text>
        <Text style={styles.body}>
          En México, Revolut opera como Revolut Bank, S.A., Institución de Banca Múltiple, autorizada por la CNBV y con depósitos protegidos por el IPAB. Esto significa que Revolut no llega como una app más: llega como un banco regulado.
        </Text>
        <Text style={styles.subsection}>Lo que define a Revolut</Text>
        {[
          "Una sola app para gastar, ahorrar, invertir, enviar dinero al extranjero y operar en múltiples divisas.",
          "Tipo de cambio competitivo para transferencias internacionales.",
          "Una experiencia de producto diseñada con lógica de software: onboarding 100% digital, control total desde el teléfono.",
          "Un modelo que combina cuenta gratuita con planes premium (Plus, Premium, Metal, Ultra).",
        ].map((b, i) => (
          <Text key={i} style={styles.bullet}>• {b}</Text>
        ))}
        <Footer page="Página 2" />
      </Page>

      {/* ── ESTRUCTURA DEL RETO ── */}
      <Page size="A4" style={styles.sectionPage}>
        <View style={styles.blueBar} />
        <Text style={styles.sectionTitle}>3. Estructura del Reto</Text>
        <Text style={styles.body}>
          El reto se construye alrededor de una sola pregunta central y tres frentes de trabajo que cada equipo deberá abordar de manera integral.
        </Text>
        <View style={styles.tableHeader}>
          <Text style={[styles.tableHeaderCell, { flex: 0.5 }]}>Frente</Text>
          <Text style={styles.tableHeaderCell}>Enfoque</Text>
          <Text style={styles.tableHeaderCell}>Pregunta guía</Text>
        </View>
        {[
          ["1", "Estrategia de crecimiento", "¿Cómo harías que Revolut sea la app financiera preferida de estudiantes universitarios en México?"],
          ["2", "Producto e inteligencia artificial", "¿Qué funcionalidad debería construir Revolut para ser más útil para jóvenes mexicanos?"],
          ["3", "Activación digital en campus", "¿Cómo lanzarías Revolut dentro de campus del Tec sin depender de un stand físico?"],
        ].map(([n, e, p]) => (
          <View key={n} style={styles.tableRow}>
            <Text style={[styles.tableCell, { flex: 0.5 }]}>{n}</Text>
            <Text style={[styles.tableCell, styles.bold]}>{e}</Text>
            <Text style={styles.tableCell}>{p}</Text>
          </View>
        ))}

        <Text style={styles.subsection}>Criterios de evaluación</Text>
        <View style={styles.tableHeader}>
          <Text style={styles.tableHeaderCell}>Criterio</Text>
          <Text style={[styles.tableHeaderCell, { flex: 0.4 }]}>Peso</Text>
          <Text style={styles.tableHeaderCell}>Qué se evalúa</Text>
        </View>
        {CRITERIOS.map(([c, p, q]) => (
          <View key={c} style={styles.tableRow}>
            <Text style={[styles.tableCell, styles.bold]}>{c}</Text>
            <Text style={[styles.tableCell, { flex: 0.4, color: BLUE }]}>{p}</Text>
            <Text style={styles.tableCell}>{q}</Text>
          </View>
        ))}
        <Footer page="Página 3" />
      </Page>

      {/* ── FECHAS Y PREMIOS ── */}
      <Page size="A4" style={styles.sectionPage}>
        <View style={styles.blueBar} />
        <Text style={styles.sectionTitle}>4. Fechas Clave</Text>
        {FECHAS.map(([f, a]) => (
          <View key={f} style={styles.tableRow}>
            <Text style={[styles.tableCell, styles.bold, { flex: 0.8 }]}>{f}</Text>
            <Text style={styles.tableCell}>{a}</Text>
          </View>
        ))}

        <Text style={[styles.subsection, { marginTop: 24 }]}>5. Premios</Text>
        <Text style={[styles.body, styles.bold]}>Los tres equipos finalistas recibirán:</Text>
        <Text style={styles.bullet}>• Invitación a las oficinas de Revolut México para presentar su proyecto ante líderes senior.</Text>
        <Text style={[styles.body, styles.bold, { marginTop: 8 }]}>El equipo ganador recibirá además:</Text>
        <Text style={styles.bullet}>• Sesión de networking con el equipo de Revolut México.</Text>
        <Text style={styles.bullet}>• Carta de recomendación del CEO de Revolut México para todos los integrantes del equipo ganador.</Text>
        <Footer page="Página 4" />
      </Page>

      {/* ── DATOS DEL EQUIPO (solo si hay registro) ── */}
      {team && (
        <Page size="A4" style={styles.sectionPage}>
          <View style={styles.blueBar} />
          <Text style={styles.sectionTitle}>Datos del Equipo Registrado</Text>
          <Text style={[styles.body, { marginBottom: 16 }]}>
            Equipo: <Text style={styles.bold}>{team.teamName}</Text> · {team.memberCount} integrantes · Registrado el {now}
          </Text>

          <Text style={styles.subsection}>Contacto principal</Text>
          <View style={styles.teamRow}>
            <Text style={styles.teamCellBold}>{team.contactName}</Text>
            <Text style={styles.teamCell}>{team.contactEmail}</Text>
            <Text style={styles.teamCell}>{team.contactPhone}</Text>
          </View>

          <Text style={[styles.subsection, { marginTop: 16 }]}>Integrantes</Text>
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderCell}>Nombre</Text>
            <Text style={styles.tableHeaderCell}>Carrera</Text>
            <Text style={[styles.tableHeaderCell, { flex: 0.4 }]}>Sem.</Text>
            <Text style={styles.tableHeaderCell}>Correo</Text>
            <Text style={styles.tableHeaderCell}>RevTag</Text>
          </View>
          {team.members.map((m, i) => (
            <View key={i} style={styles.tableRow}>
              <Text style={[styles.tableCell, styles.bold]}>{m.nombre}</Text>
              <Text style={styles.tableCell}>{m.carrera}</Text>
              <Text style={[styles.tableCell, { flex: 0.4 }]}>{m.semestre}</Text>
              <Text style={styles.tableCell}>{m.correo}</Text>
              <Text style={[styles.tableCell, { color: BLUE }]}>{m.revtag}</Text>
            </View>
          ))}

          <View style={{ marginTop: 24, backgroundColor: "#f0f7ff", padding: 16, borderRadius: 8, borderLeft: `4px solid ${BLUE}` }}>
            <Text style={[styles.body, { color: "#333" }]}>
              ✓ Todos los integrantes son usuarios activos de Revolut y entienden los términos del reto.
            </Text>
          </View>
          <Footer page="Página 5" />
        </Page>
      )}
    </Document>
  );
}

export async function downloadPDF(team?: RegisterPayload) {
  const blob = await pdf(<ConvocatoriaPDF team={team} />).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = team
    ? `reto-revolut-belae-${team.teamName.toLowerCase().replace(/\s+/g, "-")}.pdf`
    : "convocatoria-reto-revolut-belae.pdf";
  a.click();
  URL.revokeObjectURL(url);
}
