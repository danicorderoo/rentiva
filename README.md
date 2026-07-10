# Rentiva — plataforma de garantías de renta (demo de portafolio)

Rentiva es una plataforma SaaS ficticia para inmobiliarias y asesores independientes que gestiona el ciclo completo de una garantía de renta (póliza jurídica): captura de prospectos, propietarios, fiadores y obligados solidarios; cotización; investigación y aprobación; emisión de póliza y firma de contrato; comisiones y colaboración en equipo con roles.

> **Este proyecto es un demo de portafolio.** Todos los datos, personas, marcas y aseguradoras que aparecen en la app son ficticios. La app funciona **100 % sin backend**: todas las operaciones GraphQL se resuelven contra mocks en el cliente con una "base de datos" en memoria persistida en `localStorage`.

## Stack

- **Remix v2** (Vite) + **TypeScript** estricto
- **Apollo Client** (GraphQL) — en modo demo, un `ApolloLink` propio resuelve ~120 operaciones contra fixtures (`app/mocks/`)
- **Zustand** (estado), **HeroUI** + **Tailwind CSS** (UI, atomic design), **chart.js** (dashboards), **react-hook-form**, **jspdf** (expedientes PDF)
- Login demo con selector de rol (6 roles: propietario, gerente, asesor, asesor particular, administrador, ejecutivo)

## Correr en local

```bash
npm install
npm run dev
```

Abre http://localhost:5173, pulsa **"Entrar como demo"**, elige un rol y explora. No se necesita ninguna variable de entorno (ver `.env.example`).

Otros comandos: `npm run build` · `npm run start` · `npm run typecheck` · `npm run lint`

## Qué mirar

- **Dashboard por rol** — estadísticas y gráficas distintas según el rol elegido.
- **Wizard de nueva operación** — flujo multi-paso propietario → propiedad → póliza, con mutations encadenadas contra la demo DB.
- **Captura de prospecto + link público** — genera un enlace tokenizado que un tercero puede llenar sin sesión; lo enviado se refleja en la operación.
- **Calculadora / cotizador** — motor de pricing real (matemática pura, sin red).
- **Flujo de aseguradora** — rating → cotización → emisión con estados que avanzan.
- **Reiniciar datos demo** — restaura la base de datos ficticia al estado inicial.
