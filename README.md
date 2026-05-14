# Reto Revolut × BeLAE — Landing Page

Landing page oficial del Reto Revolut × BeLAE, organizado por BeLAE en colaboración con Revolut Bank México.

## Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS** para estilos
- **Framer Motion** para animaciones
- **React Hook Form + Zod** para validaciones del wizard
- **@react-pdf/renderer** para generación de PDF dinámico
- **@notionhq/client** para guardar registros en Notion

## Setup local

### 1. Instalar dependencias

```bash
npm install
```

### 2. Variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto con:

```env
NOTION_API_KEY=tu_notion_api_key
NOTION_DATABASE_ID=tu_notion_database_id
```

Las credenciales de Notion ya están configuradas en `.env.local` para el entorno del proyecto.

### 3. Correr en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### 4. PDF estático

Coloca el archivo `convocatoria-reto-revolut-belae.pdf` en `/public/` para que el botón "Descargar convocatoria PDF" del Hero funcione con el documento oficial de BeLAE.

## Base de datos de Notion

La base de datos debe tener exactamente estas propiedades:

| Propiedad | Tipo |
|-----------|------|
| Nombre del equipo | Title |
| Número de integrantes | Number |
| Contacto principal — Nombre | Rich text |
| Contacto principal — Celular | Phone |
| Contacto principal — Correo | Email |
| Integrante 1 — Nombre | Rich text |
| Integrante 1 — Carrera | Rich text |
| Integrante 1 — Semestre | Number |
| Integrante 1 — Correo | Email |
| Integrante 1 — RevTag | Rich text |
| *(igual para Integrantes 2–5)* | |
| Status | Select (Registrado, Mentoría 1, Mentoría 2, Finalista, Ganador) |

## Deploy en Vercel

1. Conecta el repositorio en [vercel.com](https://vercel.com)
2. Agrega las variables de entorno en el panel de Vercel:
   - `NOTION_API_KEY`
   - `NOTION_DATABASE_ID`
3. Deploy automático en cada push a `main`

## Estructura del proyecto

```
reto-revolut/
├── app/
│   ├── layout.tsx          — Layout raíz con fuente Manrope
│   ├── page.tsx            — Página principal (ensambla todos los componentes)
│   ├── globals.css         — Variables CSS y reset
│   └── api/register/       — Endpoint POST → Notion
├── components/
│   ├── Header.tsx          — Header fijo con nav + CTA
│   ├── Hero.tsx            — Hero a pantalla completa con partículas
│   ├── Briefing.tsx        — 6 cards con datos del reto
│   ├── PreguntaCentral.tsx — Pregunta principal gigante
│   ├── Convocatoria.tsx    — Texto de la convocatoria
│   ├── SobreRevolut.tsx    — Sobre Revolut + 4 features
│   ├── ComoParticipar.tsx  — Timeline de 5 pasos + RevTag callout
│   ├── LoBuscamos.tsx      — 5 puntos del perfil ganador
│   ├── Estructura.tsx      — 3 frentes en cards
│   ├── TresFrentes.tsx     — Detalle de cada frente con bullets
│   ├── Restricciones.tsx   — Accordion de restricciones
│   ├── QueNecesitamos.tsx  — Bloques de la presentación ejecutiva
│   ├── Criterios.tsx       — Tabla de criterios con barras de progreso
│   ├── Premios.tsx         — Cards de premio finalistas vs ganador
│   ├── ReglasBásicas.tsx   — Reglas en checkmarks
│   ├── Fechas.tsx          — Timeline de fechas clave
│   ├── AntesDeEnviar.tsx   — 3 preguntas de control
│   ├── Wizard.tsx          — Formulario multi-paso con animaciones
│   ├── QuienOrganiza.tsx   — Sección BeLAE
│   └── Footer.tsx          — Footer con logos y links
├── lib/
│   └── pdf.tsx             — Generador de PDF dinámico con react-pdf
├── public/
│   └── logos/              — logo-revolut.png, logo-belae.png
├── .env.local              — Variables de entorno (NO subir a git)
├── .env.example            — Plantilla de variables de entorno
└── README.md
```
