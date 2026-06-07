---
description: "Task list for Pantalla de Inicio (Home) de la Billetera Virtual"
---

# Tasks: Pantalla de Inicio (Home) de la Billetera Virtual

**Input**: Design documents from `specs/003-home-wallet/`
**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/)

**Tests**: INCLUIDOS y obligatorios — la Constitución del proyecto impone TDD (escribir las pruebas antes de la implementación, ciclo Rojo-Verde-Refactor).

**Organización**: Tareas agrupadas por historia de usuario para implementación y prueba independientes. Stack: Next.js 14.2.3 (App Router) + TypeScript 5 + Tailwind 3.4 + Vitest. Sin librerías externas.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Puede ejecutarse en paralelo (archivos distintos, sin dependencias pendientes)
- **[Story]**: Historia de usuario a la que pertenece (US1, US2, US3)
- Las rutas son relativas a la raíz del repositorio

## Path Conventions

Proyecto Next.js App Router: `app/` (rutas), `components/` (UI), `lib/` (services/types/utils/constants). Tests junto al código (`*.test.ts(x)`), ejecutados con Vitest.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar la estructura para los componentes del Home sin añadir dependencias.

- [X] T001 Crear la carpeta `components/home/` para los componentes de sección del Home (según [plan.md](plan.md))
- [X] T002 [P] Verificar que no se añaden dependencias externas en `package.json` y que `tailwind.config.ts` + `lib/constants/DesignTokens.ts` cubren los tokens necesarios (brand `#ff6b3d`, neutrales, radios, Inter)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Tipos, utilidades, servicios, guard de ruta y "chrome" del Home (Sidebar + TopBar + shell del dashboard + ruta `/home`). Necesarios para renderizar cualquier sección.

**⚠️ CRITICAL**: Ninguna historia de usuario puede comenzar hasta completar esta fase.

### Tests (TDD — escribir primero y verificar que FALLAN)

- [X] T003 [P] Test de `HomeService` (datos mock fijos, orden de movimientos, tarjeta enmascarada) en `lib/services/HomeService.test.ts` (ver [contracts/home-service.md](contracts/home-service.md))
- [X] T004 [P] Test de utilidades de formato (`formatCurrency`, `formatSignedAmount`, `getDisplayName`, `getInitial`, `maskCardNumber`) en `lib/utils/Format.test.ts`
- [X] T005 [P] Extender test de `AuthService` para `getCurrentUser()` (null sin sesión; usuario tras login) en `lib/services/AuthService.test.ts`
- [X] T006 [P] Test de `AuthGuard` (autenticado renderiza hijos; no autenticado redirige a `/`) en `components/AuthGuard.test.tsx` (ver [contracts/auth-guard.md](contracts/auth-guard.md))
- [X] T007 [P] Test de `Sidebar` (5 apartados, "Inicio" activo, demás con `href="/construction"`, muestra nombre/correo de sesión) en `components/home/Sidebar.test.tsx`
- [X] T008 [P] Test de `TopBar` (título "Inicio", saludo con nombre de sesión, avatar con inicial, notificaciones inertes) en `components/home/TopBar.test.tsx`

### Implementación

- [X] T009 [P] Crear tipos del Home (`AccountSummary`, `Transaction`, `TransactionType`, `Card`, `MonthlySummaryCategory`, `NavigationItem`, `KynCardVariant`) en `lib/types/Home.ts` (ver [data-model.md](data-model.md))
- [X] T010 [P] Implementar utilidades de formato con `Intl.NumberFormat('es-MX', { currency: 'MXN' })` en `lib/utils/Format.ts`
- [X] T011 [P] Definir la constante de navegación lateral (`NavigationItem[]`: Inicio→/home activo; Historial/Tarjetas/Pagos/Perfil→/construction) en `lib/constants/HomeNavigation.ts`
- [X] T012 Añadir `getCurrentUser(): User | null` a `IAuthService` y su implementación en `lib/services/AuthService.ts`
- [X] T013 Implementar `HomeService` (tras `IHomeService`) con datos mock fijos del diseño en `lib/services/HomeService.ts` (depende de T009)
- [X] T014 Implementar `AuthGuard` (client component; usa `AuthService.isAuthenticated()` + `useRouter().replace`) en `components/AuthGuard.tsx`
- [X] T015 Implementar `Sidebar` (logo, navegación con activo, bloque de perfil con `getDisplayName`/`getInitial`) en `components/home/Sidebar.tsx` (depende de T009, T010, T011)
- [X] T016 Implementar `TopBar` (título, saludo personalizado, notificaciones inertes, avatar) en `components/home/TopBar.tsx` (depende de T010)
- [X] T017 Implementar el shell `HomeDashboard` (layout solo escritorio: Sidebar + TopBar + slots para secciones; obtiene datos de `HomeService` e identidad de `AuthService.getCurrentUser()`) en `components/home/HomeDashboard.tsx` (depende de T012, T013, T015, T016)
- [X] T018 Crear la ruta protegida `app/home/page.tsx` que renderiza `<AuthGuard><HomeDashboard /></AuthGuard>` (depende de T014, T017)

**Checkpoint**: El Home carga en `/home` para usuarios autenticados (chrome visible) y redirige a Login si no hay sesión. Listo para añadir secciones por historia.

---

## Phase 3: User Story 1 - Visión General de las Finanzas (Priority: P1) 🎯 MVP

**Goal**: Mostrar el resumen financiero (4 tarjetas: Saldo disponible destacado, Ingresos, Gastos, Movimientos) en el Home tras iniciar sesión.

**Independent Test**: Iniciar sesión y verificar en `/home` el saludo personalizado y las 4 tarjetas de resumen con importes formateados (MXN) y signos correctos; el acceso sin sesión redirige a Login.

### Tests (TDD — escribir primero y verificar que FALLAN)

- [X] T019 [P] [US1] Test de `SummaryCards` (4 tarjetas; saldo destacado; "+$4,250.00", "-$1,840.50"; contador 24; "vs mes anterior") en `components/home/SummaryCards.test.tsx`
- [X] T020 [P] [US1] Test de integración del Home (no autenticado → redirige a `/`; autenticado → muestra saludo y tarjetas de resumen) en `app/home.test.tsx`

### Implementación

- [X] T021 [US1] Implementar `SummaryCards` (4 tarjetas desde `AccountSummary`, saldo con color de marca, importes con `formatCurrency`/`formatSignedAmount`) en `components/home/SummaryCards.tsx` (depende de T009, T010)
- [X] T022 [US1] Integrar `SummaryCards` en el slot correspondiente de `components/home/HomeDashboard.tsx` (depende de T017, T021)
- [X] T023 [US1] Cambiar la redirección de login exitoso de `/construction` a `/home` en `components/LoginForm.tsx`
- [X] T024 [US1] Actualizar la aserción de redirección a `/home` en `app/login.test.tsx`

**Checkpoint**: MVP funcional — flujo Login → `/home` con resumen financiero visible y ruta protegida.

---

## Phase 4: User Story 2 - Consultar Movimientos Recientes (Priority: P2)

**Goal**: Mostrar la lista de movimientos recientes con nombre, categoría, fecha e importe (signo/color por tipo) y el enlace "ver todo" (inerte).

**Independent Test**: En `/home`, verificar la sección "Movimientos recientes" con los 5 movimientos ordenados del más reciente al más antiguo, signos/colores correctos y el enlace "ver todo" presente e inerte.

### Tests (TDD — escribir primero y verificar que FALLAN)

- [X] T025 [P] [US2] Test de `RecentTransactions` (lista ordenada reciente→antiguo; ingreso "+$250.00", gasto "-$35.90"; "ver todo" presente e inerte) en `components/home/RecentTransactions.test.tsx`

### Implementación

- [X] T026 [US2] Implementar `RecentTransactions` (render de `Transaction[]` con signo/color por `Type`, encabezado con "ver todo →" inerte) en `components/home/RecentTransactions.tsx` (depende de T009, T010)
- [X] T027 [US2] Integrar `RecentTransactions` en el slot correspondiente de `components/home/HomeDashboard.tsx` (depende de T017, T026)
- [X] T028 [US2] Extender `app/home.test.tsx` con aserciones de movimientos recientes (orden y signos)

**Checkpoint**: US1 + US2 funcionan de forma independiente en el Home.

---

## Phase 5: User Story 3 - Tarjeta, Resumen del Mes y Acciones Rápidas (Priority: P3)

**Goal**: Mostrar "Mi tarjeta" (KynCard reutilizable, enmascarada), "Resumen del mes" (categorías con barras) y "Acciones rápidas" (inertes).

**Independent Test**: En `/home`, verificar la tarjeta enmascarada (`5294 •••• •••• 4827`, STEVEN LUNA, 12/29), el desglose por categorías con barras proporcionales y las 4 acciones rápidas con título/descripción (inertes); Login/Registro siguen mostrando su tarjeta tras el refactor.

### Tests (TDD — escribir primero y verificar que FALLAN)

- [X] T029 [P] [US3] Test de `KynCard` (número enmascarado termina en "4827" y contiene "••••"; titular y vencimiento; clases por `variant`) en `components/ui/KynCard.test.tsx`
- [X] T030 [P] [US3] Test de render de `BrandPanel` (sigue mostrando la tarjeta tras consumir `KynCard`) en `components/BrandPanel.test.tsx`
- [X] T031 [P] [US3] Test de `QuickActions` (4 acciones con título y descripción; inertes, no navegan) en `components/home/QuickActions.test.tsx`
- [X] T032 [P] [US3] Test de `MonthlySummary` (3 categorías con importes; ancho de barra proporcional a `Proportion`) en `components/home/MonthlySummary.test.tsx`

### Implementación

- [X] T033 [US3] Implementar `KynCard` reutilizable (variant `translucent`|`solid`; datos desde `Card`) en `components/ui/KynCard.tsx` (depende de T009)
- [X] T034 [US3] Refactorizar `components/BrandPanel.tsx` para consumir `<KynCard variant="translucent" />` (DRY, sin romper Login/Registro) (depende de T033)
- [X] T035 [P] [US3] Implementar `QuickActions` (Enviar/Recibir/Recargar/Pagar con ícono, título, descripción; inertes) en `components/home/QuickActions.tsx`
- [X] T036 [P] [US3] Implementar `MonthlySummary` (categorías con barra de progreso por `Proportion`) en `components/home/MonthlySummary.tsx` (depende de T009, T010)
- [X] T037 [US3] Integrar `QuickActions`, `KynCard` ("Mi tarjeta" variant `solid`) y `MonthlySummary` en `components/home/HomeDashboard.tsx` (depende de T017, T033, T035, T036)
- [X] T038 [US3] Extender `app/home.test.tsx` con aserciones de tarjeta enmascarada, resumen del mes y acciones rápidas

**Checkpoint**: Todas las historias funcionan; el Home está completo según el diseño.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Validación final, fidelidad visual y limpieza.

- [X] T039 [P] Ejecutar los escenarios de [quickstart.md](quickstart.md) en el navegador (ruta protegida, resumen, movimientos, tarjeta, navegación a `/construction`)
- [ ] T040 [P] Revisión de fidelidad visual contra `specs/03 · Home — Desktop.png` (colores de marca, Inter, espaciados) y reverificación de tokens con Figma cuando se restablezca el MCP
- [ ] T041 Ejecutar `npm run lint` y limpiar código (imports, nombres `PascalCase`, eliminar duplicación residual)
- [X] T042 Ejecutar `npm test` y confirmar toda la suite en verde

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: sin dependencias.
- **Foundational (Phase 2)**: depende de Setup. **BLOQUEA** todas las historias.
- **User Stories (Phase 3–5)**: dependen de Foundational. En prioridad P1 → P2 → P3.
- **Polish (Phase 6)**: depende de las historias deseadas completas.

### User Story Dependencies

- **US1 (P1)**: tras Foundational. Sin dependencia de otras historias.
- **US2 (P2)**: tras Foundational. Independiente de US1.
- **US3 (P3)**: tras Foundational. Independiente; incluye refactor `KynCard`/`BrandPanel` (autocontenido).

### Within Each User Story

- Tests primero (deben FALLAR) → implementación de componentes → integración en `HomeDashboard.tsx`.
- Nota: las tareas que editan `components/home/HomeDashboard.tsx` (T022, T027, T037) tocan el mismo archivo → **no son [P] entre sí**; ejecútense en orden de fase.

### Parallel Opportunities

- Setup: T002 [P].
- Foundational tests: T003–T008 [P] (archivos distintos).
- Foundational impl: T009, T010, T011 [P]; luego T012/T013 y T015/T016 según dependencias.
- US3 tests: T029–T032 [P]; impl T035 y T036 [P].
- Una vez completada Foundational, US1/US2/US3 pueden repartirse entre desarrolladores (cuidando los puntos de integración en `HomeDashboard.tsx`).

---

## Parallel Example: Foundational

```bash
# Tests de la fase Foundational (en paralelo):
Task: "Test de HomeService en lib/services/HomeService.test.ts"
Task: "Test de Format en lib/utils/Format.test.ts"
Task: "Test de AuthService.getCurrentUser en lib/services/AuthService.test.ts"
Task: "Test de AuthGuard en components/AuthGuard.test.tsx"
Task: "Test de Sidebar en components/home/Sidebar.test.tsx"
Task: "Test de TopBar en components/home/TopBar.test.tsx"

# Implementación base independiente (en paralelo):
Task: "Tipos del Home en lib/types/Home.ts"
Task: "Utilidades de formato en lib/utils/Format.ts"
Task: "Navegación lateral en lib/constants/HomeNavigation.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Completar Phase 1 (Setup) y Phase 2 (Foundational — crítico, bloquea todo).
2. Completar Phase 3 (US1): resumen financiero + flujo Login → `/home`.
3. **DETENERSE Y VALIDAR**: probar US1 de forma independiente (ruta protegida + tarjetas de resumen).
4. Demo del MVP.

### Incremental Delivery

1. Setup + Foundational → base lista (Home navegable y protegido).
2. US1 → resumen financiero (MVP) → validar/demo.
3. US2 → movimientos recientes → validar/demo.
4. US3 → tarjeta + resumen del mes + acciones rápidas → validar/demo.
5. Polish → fidelidad visual y suite en verde.

---

## Notes

- [P] = archivos distintos, sin dependencias pendientes.
- TDD obligatorio (Constitución): cada test debe FALLAR antes de implementar.
- `Intl.NumberFormat` es API nativa (no librería externa).
- La protección de ruta es a nivel de UI (prototipo, sesión en memoria); falla cerrado tras recarga.
- Confirmar `PascalCase` en componentes y estructuras.
- Commit tras cada tarea o grupo lógico; detenerse en los checkpoints para validar cada historia.
