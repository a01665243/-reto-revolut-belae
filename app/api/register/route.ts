import { Client } from "@notionhq/client";
import { NextResponse } from "next/server";

const notion = new Client({ auth: process.env.NOTION_API_KEY });

export interface TeamMember {
  nombre: string;
  carrera: string;
  semestre: number;
  correo: string;
  revtag: string;
}

export interface RegisterPayload {
  teamName: string;
  memberCount: number;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  members: TeamMember[];
}

function richText(content: string) {
  return { rich_text: [{ text: { content: content || "" } }] };
}

export async function POST(request: Request) {
  try {
    const data: RegisterPayload = await request.json();

    const { teamName, memberCount, contactName, contactPhone, contactEmail, members } = data;

    const m = (i: number): TeamMember =>
      members[i] || { nombre: "", carrera: "", semestre: 0, correo: "", revtag: "" };

    await notion.pages.create({
      parent: { database_id: process.env.NOTION_DATABASE_ID! },
      properties: {
        "Nombre del equipo": { title: [{ text: { content: teamName } }] },
        "Número de integrantes": { number: memberCount },
        "Contacto principal — Nombre": richText(contactName),
        "Contacto principal — Celular": { phone_number: contactPhone },
        "Contacto principal — Correo": { email: contactEmail },

        "Integrante 1 — Nombre":   richText(m(0).nombre),
        "Integrante 1 — Carrera":  richText(m(0).carrera),
        "Integrante 1 — Semestre": { number: m(0).semestre || 0 },
        "Integrante 1 — Correo":   { email: m(0).correo || "" },
        "Integrante 1 — RevTag":   richText(m(0).revtag),

        "Integrante 2 — Nombre":   richText(m(1).nombre),
        "Integrante 2 — Carrera":  richText(m(1).carrera),
        "Integrante 2 — Semestre": { number: m(1).semestre || 0 },
        "Integrante 2 — Correo":   { email: m(1).correo || "" },
        "Integrante 2 — RevTag":   richText(m(1).revtag),

        "Integrante 3 — Nombre":   richText(m(2).nombre),
        "Integrante 3 — Carrera":  richText(m(2).carrera),
        "Integrante 3 — Semestre": { number: m(2).semestre || 0 },
        "Integrante 3 — Correo":   { email: m(2).correo || "" },
        "Integrante 3 — RevTag":   richText(m(2).revtag),

        "Integrante 4 — Nombre":   richText(m(3).nombre),
        "Integrante 4 — Carrera":  richText(m(3).carrera),
        "Integrante 4 — Semestre": { number: m(3).semestre || 0 },
        "Integrante 4 — Correo":   { email: m(3).correo || "" },
        "Integrante 4 — RevTag":   richText(m(3).revtag),

        "Integrante 5 — Nombre":   richText(m(4).nombre),
        "Integrante 5 — Carrera":  richText(m(4).carrera),
        "Integrante 5 — Semestre": { number: m(4).semestre || 0 },
        "Integrante 5 — Correo":   { email: m(4).correo || "" },
        "Integrante 5 — RevTag":   richText(m(4).revtag),

        "Status": { select: { name: "Registrado" } },
      },
    });

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Notion register error:", error);
    const msg = error instanceof Error ? error.message : "Error desconocido";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
