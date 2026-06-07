# Quickstart — Validación de la Pantalla de Inicio (Home)

**Feature**: `003-home-wallet` | **Date**: 2026-06-07

Guía para ejecutar y validar la pantalla de Inicio de extremo a extremo. No contiene código de implementación (eso vive en `tasks.md` y la fase de implementación).

## Prerrequisitos

- Node.js instalado y dependencias del proyecto (`npm install` si fuese necesario).
- Estar en la rama `003-home-wallet`.

## Comandos

```bash
# Pruebas (Vitest)
npm test

# Solo los tests de esta feature (ejemplos)
npm test -- HomeService Format AuthGuard
npm test -- home.test
npm test -- KynCard Sidebar SummaryCards RecentTransactions MonthlySummary TopBar

# App en desarrollo
npm run dev
# Abrir http://localhost:3000
```

## Escenarios de validación (manual, en el navegador)

### 1. Ruta protegida (SC-003 / FR-001)

1. Sin haber iniciado sesión, navegar directamente a `http://localhost:3000/home`.
2. **Esperado**: redirección a `/` (Login); no se muestra ninguna información financiera.

### 2. Acceso autenticado y resumen financiero (US1 / FR-004, FR-005, FR-006, FR-007)

1. En `/`, iniciar sesión con `tucorreo@ejemplo.com` / `password123`.
2. **Esperado**: redirección a `/home`.
3. Verificar el encabezado: título "Inicio" y saludo "Bienvenido de nuevo, {nombre}" (el nombre deriva de la sesión; con el usuario sembrado se deriva del correo).
4. Verificar las 4 tarjetas de resumen: **Saldo disponible** $1,922.90 (destacada, "MXN — cuenta principal"), **Ingresos del mes** +$4,250.00 (vs mes anterior ↑12%), **Gastos del mes** -$1,840.50 (vs mes anterior ↑5%), **Movimientos** 24 (Este mes).

### 3. Movimientos recientes (US2 / FR-009, FR-010)

1. En la sección "Movimientos recientes", verificar la lista ordenada del más reciente al más antiguo: María González (+$250.00), Netflix (-$35.90), Recarga BBVA (+$500.00), Spotify (-$19.90), Carlos Méndez (+$1,200.00).
2. Verificar signo/color: ingresos en positivo, gastos en negativo.
3. Verificar que existe el enlace "ver todo →" y que es **inerte** (no navega).

### 4. Tarjeta, resumen del mes y acciones rápidas (US3 / FR-008, FR-011, FR-012)

1. "Mi tarjeta": tarjeta "Kyn Card" con número **enmascarado** `5294 •••• •••• 4827`, titular "STEVEN LUNA", vencimiento "12/29".
2. "Resumen del mes": Suscripciones $55.80, Transferencias $1,450.00, Recargas $500.00, cada una con barra de progreso proporcional.
3. "Acciones rápidas": Enviar, Recibir, Recargar, Pagar (con título y descripción); **inertes**.

### 5. Navegación lateral (FR-002, FR-003, FR-015)

1. Verificar los apartados: Inicio (activo), Historial, Tarjetas, Pagos, Perfil.
2. Hacer clic en Historial/Tarjetas/Pagos/Perfil → **Esperado**: navega a `/construction`.
3. Verificar el bloque de perfil al pie (nombre y correo del usuario en sesión).

### 6. Coherencia visual (US3 / SC-004)

1. Comparar con `specs/03 · Home — Desktop.png`: color de marca `#ff6b3d`, tipografía Inter, radios y neutrales coherentes con Login/Registro.

## Criterios de aceptación cubiertos

- SC-001 (resumen visible < 5 s), SC-002 (todas las secciones presentes), SC-003 (acceso no autenticado redirige), SC-004 (≥95% fidelidad visual), SC-005 (formato/signo de importes), SC-006 (tarjeta siempre enmascarada).

## Notas

- La protección de ruta es a nivel de UI (prototipo, sesión en memoria); tras recargar la página la sesión se pierde y `/home` redirige a Login (comportamiento esperado).
- Los tokens exactos deberían reverificarse contra Figma cuando se restablezca el acceso al MCP.
