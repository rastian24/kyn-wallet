# Implementation Plan: Pantalla de Inicio (Home) de la Billetera Virtual

**Branch**: `003-home-wallet` | **Date**: 2026-06-07 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `specs/003-home-wallet/spec.md`

## Summary

Implementar la pantalla de **Inicio (Home)** de KynWallet: un panel (dashboard) de escritorio, accesible solo para usuarios autenticados, que muestra un resumen financiero (saldo, ingresos/gastos del mes, contador de movimientos), acciones rápidas, movimientos recientes, la tarjeta del usuario y un resumen del mes por categorías, con barra de navegación lateral.

Enfoque técnico: **mismo stack que el Registro (feature 002)** — Next.js 14.2.3 (App Router) + TypeScript 5 + Tailwind CSS 3.4, con pruebas en Vitest + Testing Library, **sin librerías externas**. La identidad mostrada (nombre/correo en encabezado y perfil) proviene del usuario en sesión (`AuthService`); las cifras, movimientos, tarjeta y resumen del mes son **datos mock fijos** servidos por un nuevo `HomeService` (tras la abstracción `IHomeService`). El Home se protege con un `AuthGuard` reutilizable (cliente) que redirige a Login si no hay sesión. Se reutiliza el sistema de diseño (`DesignTokens`, Tailwind theme) y se extrae un componente `KynCard` (DRY) a partir del mockup de tarjeta ya presente en `BrandPanel`.

## Technical Context

**Language/Version**: TypeScript 5 / Next.js 14.2.3 (App Router)
**Primary Dependencies**: React 18, Next.js 14, Tailwind CSS 3.4 (base del proyecto; sin librerías de UI externas). Formato de moneda con `Intl.NumberFormat` (API nativa del runtime, no es dependencia externa).
**Storage**: En memoria — datos financieros **mock fijos** en `HomeService`; identidad desde la sesión en memoria de `AuthService` (`currentUser`).
**Testing**: Vitest 1.6 + @testing-library/react + jsdom (ya configurado en `vitest.config.ts`)
**Target Platform**: Web — **solo escritorio** (fiel al diseño; sin adaptación a pantallas estrechas en esta versión)
**Project Type**: web-application (Next.js App Router)
**Performance Goals**: Home percibido y legible en < 5 s tras login (SC-001); datos mock disponibles de forma inmediata (sin latencia de red simulada en la lectura del dashboard)
**Constraints**: Sin librerías de UI externas; `PascalCase` para componentes y estructuras; número de tarjeta **enmascarado** (solo últimos 4 dígitos); Home es **ruta protegida**; layout **solo escritorio**; reutilización máxima del código de Login/Registro (DRY)
**Scale/Scope**: Una pantalla (Home) en `/home` + un guard reutilizable. ~8 componentes nuevos, 1 servicio nuevo (`HomeService`), nuevos tipos y utilidades de formato, 1 refactor menor (extracción de `KynCard` desde `BrandPanel`) y 1 ajuste de integración (redirección de Login a `/home`).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **TDD**: Estrategia de pruebas definida antes de implementar (Vitest). Se escriben primero tests de `HomeService`, utilidades de formato (`Format`), `AuthGuard`, `AuthService.getCurrentUser` y de render de cada componente del Home, además de actualizar el test de redirección de Login.
- [x] **SOLID**: Componentes con responsabilidad única (Sidebar, TopBar, SummaryCards, QuickActions, RecentTransactions, MonthlySummary, KynCard); el Home depende de la abstracción `IHomeService` (Inversión de Dependencias); `AuthGuard` aislado y reutilizable (Open/Closed para futuras rutas protegidas).
- [x] **Clean Architecture**: `app/` enrutamiento, `components/` UI, `lib/` lógica (services/types/utils/constants). Dependencias hacia adentro (UI → servicios/utilidades → tipos/constantes).
- [x] **DRY & YAGNI**: Reutiliza `DesignTokens`, el theme de Tailwind, `AuthService` y la pantalla `/construction`. Se extrae `KynCard` para no duplicar el mockup de tarjeta (presente en `BrandPanel`). No se agrega nada fuera de los requisitos del Home (acciones rápidas, "ver todo" y notificaciones quedan inertes por decisión de la spec).
- [x] **Naming**: `PascalCase` para componentes (`Sidebar`, `TopBar`, `SummaryCards`, `KynCard`, `AuthGuard`) y estructuras (`AccountSummary`, `Transaction`, `MonthlySummaryCategory`, `NavigationItem`, `HomeService`).
- [x] **Dependencies**: Solo Next.js/React/Tailwind como base (misma justificación que Login/Registro, ver Complexity Tracking). `Intl.NumberFormat` es API nativa, no librería externa. Sin librerías de UI/estado/fechas de terceros.
- [x] **Security**: El Home es ruta protegida vía `AuthGuard` (redirige a Login si no hay sesión; falla cerrado tras recarga). Número de tarjeta siempre enmascarado. Sin credenciales reales. Limitación de prototipo (guard en cliente, sesión en memoria) documentada en Complexity Tracking.

## Project Structure

### Documentation (this feature)

```text
specs/003-home-wallet/
├── plan.md              # Este archivo
├── research.md          # Salida Fase 0
├── data-model.md        # Salida Fase 1
├── quickstart.md        # Salida Fase 1
├── checklists/
│   └── requirements.md  # Checklist de calidad del spec
├── contracts/
│   ├── home-service.md   # Contrato del servicio de datos del Home (UI ↔ lógica)
│   ├── auth-guard.md     # Contrato del guard de ruta protegida
│   └── components.md     # Contratos de props de los componentes del Home
└── spec.md              # Spec de entrada
```

### Source Code (repository root)

```text
app/
├── layout.tsx                  # (existente) layout raíz
├── page.tsx                    # (existente) Login en "/"
├── home/
│   └── page.tsx                # NUEVO — pantalla de Inicio en "/home" (compone AuthGuard + dashboard)
├── home.test.tsx               # NUEVO — test de integración del Home (auth + secciones)
├── register/
│   └── page.tsx                # (existente)
└── construction/
    └── page.tsx                # (existente) destino de los apartados aún no construidos

components/
├── BrandPanel.tsx              # MODIFICADO — consume <KynCard variant="translucent" /> (DRY)
├── AuthGuard.tsx               # NUEVO — guard cliente para rutas protegidas
├── AuthGuard.test.tsx          # NUEVO
├── home/
│   ├── Sidebar.tsx             # NUEVO — navegación lateral + bloque de perfil (identidad de sesión)
│   ├── Sidebar.test.tsx        # NUEVO
│   ├── TopBar.tsx              # NUEVO — título "Inicio", saludo personalizado, notificaciones, avatar
│   ├── TopBar.test.tsx         # NUEVO
│   ├── SummaryCards.tsx        # NUEVO — 4 tarjetas de resumen (saldo destacado)
│   ├── SummaryCards.test.tsx   # NUEVO
│   ├── QuickActions.tsx        # NUEVO — 4 acciones rápidas (inertes)
│   ├── QuickActions.test.tsx   # NUEVO
│   ├── RecentTransactions.tsx  # NUEVO — lista de movimientos + "ver todo" (inerte)
│   ├── RecentTransactions.test.tsx # NUEVO
│   ├── MonthlySummary.tsx      # NUEVO — categorías con barra de progreso
│   ├── MonthlySummary.test.tsx # NUEVO
│   └── HomeDashboard.tsx       # NUEVO — composición de las secciones del Home
└── ui/
    ├── Input.tsx               # (existente)
    ├── Button.tsx              # (existente)
    ├── PasswordInput.tsx       # (existente)
    ├── KynCard.tsx             # NUEVO — mockup de tarjeta reutilizable (variant translucent|solid)
    └── KynCard.test.tsx        # NUEVO

lib/
├── types/
│   ├── Auth.ts                 # (existente) reutilizado
│   └── Home.ts                 # NUEVO — AccountSummary, Transaction, Card, MonthlySummaryCategory, NavigationItem
├── utils/
│   ├── Validation.ts           # (existente) reutilizado
│   ├── Format.ts               # NUEVO — formatCurrency, formatSignedAmount, getDisplayName, getInitial, maskCardNumber
│   └── Format.test.ts          # NUEVO
├── services/
│   ├── AuthService.ts          # MODIFICADO — añade getCurrentUser()
│   ├── AuthService.test.ts     # MODIFICADO — cubre getCurrentUser()
│   ├── UserStore.ts            # (existente) reutilizado
│   ├── HomeService.ts          # NUEVO — IHomeService: getAccountSummary/getRecentTransactions/getCard/getMonthlySummary (mock fijo)
│   └── HomeService.test.ts     # NUEVO
└── constants/
    ├── DesignTokens.ts         # (existente) reutilizado
    └── HomeNavigation.ts       # NUEVO — definición de los NavigationItem del menú lateral

components/LoginForm.tsx        # MODIFICADO — redirige a "/home" tras login exitoso
app/login.test.tsx             # MODIFICADO — asserta redirección a "/home"
```

**Structure Decision**: Se mantiene la estructura Next.js App Router ya establecida por Login/Registro (`app/`, `components/`, `lib/`). La nueva ruta `/home` aloja el dashboard; sus secciones se agrupan en `components/home/` para cohesión. La lógica de datos se concentra en `lib/services/HomeService.ts` (tras `IHomeService`), el formateo en `lib/utils/Format.ts` y los tipos en `lib/types/Home.ts`. El `AuthGuard` se ubica como componente reutilizable de nivel superior (`components/AuthGuard.tsx`) para que cualquier ruta protegida futura pueda envolverse con él. El mockup de tarjeta se extrae a `components/ui/KynCard.tsx` y se reutiliza tanto en `BrandPanel` (variante translúcida) como en la sección "Mi tarjeta" del Home (variante sólida con degradado), eliminando duplicación.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Uso de Next.js / React / Tailwind (librerías externas) | Directiva explícita del usuario ("mismo stack que el registro"); es la base del proyecto ya inicializado y de Login/Registro. | Construir un framework SSR y un motor de CSS propios está fuera de alcance y contradice la directiva del usuario. |
| Protección de ruta en cliente (`AuthGuard`) con sesión en memoria | Prototipo de UI sin backend ni cookies/JWT; coherente con el `AuthService` existente (`currentUser` en memoria). Cumple "rechazar acceso no autorizado" fallando cerrado (al recargar no hay sesión → redirige a Login). | Middleware de Next con sesión real (cookies/JWT) requeriría backend y librerías de sesión/cripto externas, fuera de alcance del prototipo. Se documenta la limitación: la protección es a nivel de UI, no de servidor. |
| Datos financieros mock fijos en `HomeService` | Decisión registrada en la spec (clarificación): el Home muestra datos de muestra fijos; no hay datos reales ni backend. | Integrar un origen de datos real exigiría backend/API y librerías externas, fuera de alcance. |

## Phase 0 — Research

Ver [research.md](research.md). Sin marcadores NEEDS CLARIFICATION pendientes: el stack está fijado por el proyecto (igual que Registro) y las ambigüedades funcionales fueron resueltas en `/speckit-clarify` (origen de datos mixto, destinos inertes/`/construction`, alcance solo escritorio).

## Phase 1 — Design & Contracts

- Modelo de datos: [data-model.md](data-model.md)
- Contratos: [contracts/home-service.md](contracts/home-service.md), [contracts/auth-guard.md](contracts/auth-guard.md), [contracts/components.md](contracts/components.md)
- Guía de validación ejecutable: [quickstart.md](quickstart.md)

## Post-Design Constitution Re-check

Tras el diseño de Fase 1, todas las casillas de la Constitution Check siguen satisfechas: el diseño reutiliza componentes y tokens (DRY), separa capas (Clean Architecture), depende de abstracciones (`IHomeService`, `IAuthService`), define pruebas primero (TDD), respeta `PascalCase` y protege la ruta del Home (Security). No hay nuevas violaciones más allá de las ya justificadas en Complexity Tracking.
