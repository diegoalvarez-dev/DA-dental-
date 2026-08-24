# DA | Dental

Plataforma web de gestión para consultorios odontológicos.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- Supabase (base de datos PostgreSQL, autenticación y almacenamiento) — se conecta en la Semana 1, día 2
- Prisma como ORM

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Estructura

```
src/
  app/            Rutas y páginas (App Router)
  components/ui/  Componentes base de shadcn/ui
  lib/            Utilidades (cn, helpers)
  hooks/          Hooks personalizados
```

## Estado del proyecto

Ver el documento de Análisis y Diseño para el alcance completo y el
cronograma de desarrollo (ocho semanas, de lunes a viernes, desde el
24 de agosto de 2026).

- [x] Semana 1 – Día 1: configuración del entorno (Next.js, TypeScript,
      Tailwind CSS, shadcn/ui, repositorio Git).
