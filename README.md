# Meeting Notes AI

Base inicial de monorepo para una extensión de Chrome enfocada primero en Google Meet y un backend en NestJS.

## Estructura

```txt
apps/
  api/         Backend base con NestJS
  extension/   Chrome Extension MV3 con React + TypeScript + Rspack
packages/
  shared/      Tipos, DTOs, constantes y utilidades compartidas
  eslint-config/
  tsconfig/
```

## Requisitos

- Node.js 22+
- pnpm 10+

## Scripts raíz

- `pnpm dev:api`
- `pnpm dev:extension`
- `pnpm build`
- `pnpm lint`
- `pnpm typecheck`

## Flujo recomendado

1. Instalar dependencias con `pnpm install`.
2. Levantar la API con `pnpm dev:api`.
3. Construir la extensión con `pnpm dev:extension`.
4. Cargar `apps/extension/dist` desde `chrome://extensions` usando modo developer y `Load unpacked`.

## Estado actual

- `apps/api` tiene bootstrap base, módulos placeholder y healthcheck en `/api/health`.
- `apps/extension` tiene manifest MV3, background worker, content scripts placeholder y tres superficies UI: `popup`, `sidepanel` y `options`.
- `packages/shared` exporta tipos y contratos iniciales para reuniones, resúmenes y configuración de agentes.

## Siguiente paso natural

Pasar de estructura a features pequeñas: detección de Google Meet, persistencia en `chrome.storage`, comunicación entre content script y sidepanel, y resúmenes mock.
