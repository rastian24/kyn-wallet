# Phase 0 — Research: Pantalla de Inicio (Home)

**Feature**: `003-home-wallet` | **Date**: 2026-06-07

No quedan marcadores `NEEDS CLARIFICATION`. El stack está fijado por el proyecto (mismo que Registro) y las ambigüedades funcionales se resolvieron en `/speckit-clarify`. Se documentan a continuación las decisiones técnicas.

## D1 — Stack tecnológico

- **Decisión**: Reutilizar el stack del Registro: Next.js 14.2.3 (App Router) + TypeScript 5 + Tailwind CSS 3.4, pruebas con Vitest 1.6 + @testing-library/react + jsdom. Sin librerías externas.
- **Rationale**: Directiva explícita del usuario ("mismo stack que el registro"); es la base ya instalada (ver `package.json`). Garantiza coherencia con Login/Registro.
- **Alternativas consideradas**: Otro framework/CSS — rechazado por contradecir la directiva y duplicar infraestructura.

## D2 — Protección de la ruta `/home`

- **Decisión**: Componente cliente `AuthGuard` que, al montar, consulta `AuthService.isAuthenticated()`; si no hay sesión, redirige a `/` (Login) y no renderiza contenido. El Home se envuelve con `AuthGuard`.
- **Rationale**: Es un prototipo sin backend; `AuthService` ya mantiene la sesión en memoria (`currentUser`). El patrón de redirección con `useRouter` ya se usa en Login. Falla cerrado: tras recargar la página la sesión en memoria se pierde, por lo que el acceso directo a `/home` sin login redirige a Login (cumple "rechazar acceso no autorizado").
- **Alternativas consideradas**: Middleware de Next con cookies/JWT — rechazado: requiere backend y librerías de sesión/cripto externas, fuera de alcance. Guard duplicado por página — rechazado por DRY (se centraliza en `AuthGuard`).

## D3 — Origen de la identidad y nombre a mostrar

- **Decisión**: Exponer `AuthService.getCurrentUser(): User | null`. El nombre a mostrar se calcula con `getDisplayName(user)`: usa `FullName` si existe; en su defecto, deriva un nombre legible del local-part del correo (p. ej. `diego@kynwallet.mx` → "Diego"). El avatar usa `getInitial(name)` (primera letra en mayúscula).
- **Rationale**: La clarificación fija que la identidad proviene del usuario en sesión (FR-004a). El usuario sembrado en `UserStore` no tiene `FullName`, por lo que se requiere un fallback determinista y testeable. Esto explica que el diseño muestre "Diego" (identidad) y "STEVEN LUNA" (titular de tarjeta, dato mock fijo) sin contradicción.
- **Alternativas consideradas**: Sembrar un `FullName` fijo "Diego" en el store — rechazado por acoplar datos de muestra a la sesión y no generalizar a otros usuarios. Mostrar el correo crudo como saludo — rechazado por UX.

## D4 — Origen de los datos financieros

- **Decisión**: `HomeService` (tras `IHomeService`) provee datos **mock fijos**: `getAccountSummary()`, `getRecentTransactions()`, `getCard()`, `getMonthlySummary()`. Valores iguales para toda sesión, alineados con el diseño de referencia.
- **Rationale**: Clarificación de la spec: cifras, movimientos, tarjeta y resumen del mes son datos de muestra fijos; no hay backend.
- **Alternativas consideradas**: Generación aleatoria — rechazada por no ser determinista (rompe tests y fidelidad visual). Origen real — fuera de alcance.

## D5 — Formato de moneda y signos

- **Decisión**: `formatCurrency(amount)` con `Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' })`; `formatSignedAmount(amount, type)` antepone `+`/`-` y permite al componente aplicar color (verde ingreso / rojo o neutro gasto). El signo y color se derivan del campo `Type` del movimiento, no del valor numérico crudo.
- **Rationale**: `Intl` es API nativa del runtime (no librería externa). Centralizar el formato evita duplicación (DRY) y hace los importes testeables.
- **Alternativas consideradas**: Formateo manual con concatenación de strings — rechazado por frágil (separadores de miles, decimales). Librería de formato (p. ej. dinero/decimal) — prohibida por constitución.

## D6 — Reutilización del mockup de tarjeta (`KynCard`)

- **Decisión**: Extraer el mockup de tarjeta hoy embebido en `BrandPanel` a `components/ui/KynCard.tsx`, parametrizado por `variant` (`translucent` para el panel de marca sobre degradado; `solid` para la sección "Mi tarjeta" del Home, donde la propia tarjeta es el degradado). Los datos de la tarjeta provienen de `HomeService.getCard()` (número enmascarado, titular, vencimiento). `BrandPanel` pasa a consumir `<KynCard variant="translucent" />`.
- **Rationale**: DRY — evita duplicar la maqueta de la tarjeta. La extracción se protege con un test de render de `KynCard` y de `BrandPanel` para no alterar Login/Registro.
- **Alternativas consideradas**: Duplicar el markup de la tarjeta en el Home — rechazado por violar DRY. No refactorizar `BrandPanel` — rechazado: dejaría dos definiciones del mismo mockup.

## D7 — Integración: destino tras login

- **Decisión**: Cambiar la redirección de Login exitoso de `/construction` a `/home` (`components/LoginForm.tsx`), actualizando `app/login.test.tsx`. El Registro mantiene su destino `/construction` (honra la spec 002).
- **Rationale**: FR-001 define el Home como destino principal tras iniciar sesión; es la vía natural para alcanzar `/home`.
- **Alternativas consideradas**: Dejar Login → `/construction` y acceder al Home solo por URL — rechazado: el Home quedaría inalcanzable por el flujo normal. Redirigir también el Registro a `/home` — rechazado para no contradecir la spec 002.

## D8 — Layout (solo escritorio)

- **Decisión**: Construir el layout fiel al diseño de escritorio: barra lateral fija a la izquierda + área de contenido (encabezado, tarjetas de resumen, acciones rápidas, movimientos recientes) + columna derecha ("Mi tarjeta", "Resumen del mes"). Sin breakpoints móviles dedicados.
- **Rationale**: Clarificación: alcance solo escritorio; el único diseño disponible es desktop.
- **Alternativas consideradas**: Responsive completo (drawer móvil) — fuera de alcance por decisión de la spec.

## D9 — Comportamiento de elementos sin destino

- **Decisión**: Apartados de navegación lateral (Historial, Tarjetas, Pagos, Perfil) enlazan a `/construction` (vía `next/link`). Acciones rápidas, enlace "ver todo" e ícono de notificaciones se renderizan pero son **inertes** (sin handler de navegación).
- **Rationale**: Clarificación de la spec (FR-015 / FR-015a).
- **Alternativas consideradas**: Hacer todo inerte o todo enlazado — rechazado por no respetar la decisión mixta registrada.

## D10 — Tokens y verificación con Figma

- **Decisión**: Reutilizar `DesignTokens` y el theme de Tailwind ya existentes (brand `#ff6b3d`, neutrales, radios 12px, Inter). Los valores exactos del Home (espaciados, sombras, tonos de verde/rojo de los importes) se aproximan desde la imagen de referencia y **deberían reverificarse contra Figma** cuando se restablezca el acceso al MCP.
- **Rationale**: Coherencia visual con Login/Registro; el MCP de Figma no estuvo accesible (límite de cuota).
- **Alternativas consideradas**: Definir nuevos tokens ad hoc — rechazado por DRY/coherencia.
