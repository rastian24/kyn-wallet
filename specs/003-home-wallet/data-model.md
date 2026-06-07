# Phase 1 — Data Model: Pantalla de Inicio (Home)

**Feature**: `003-home-wallet` | **Date**: 2026-06-07

Tipos en `lib/types/Home.ts` (salvo `User`, ya en `lib/types/Auth.ts`). Todos los nombres en `PascalCase`. Los datos son mock fijos (ver `HomeService`), salvo la identidad, que proviene de la sesión.

## Enumeraciones / Uniones

```text
TransactionType = 'Income' | 'Expense'
NavigationKey   = 'Inicio' | 'Historial' | 'Tarjetas' | 'Pagos' | 'Perfil'
KynCardVariant  = 'translucent' | 'solid'
```

## AccountSummary

Panorama financiero del periodo mostrado en las tarjetas de resumen.

| Campo | Tipo | Notas |
|-------|------|-------|
| `AvailableBalance` | number | Saldo disponible (p. ej. 1922.90) |
| `Currency` | string | Código de moneda (p. ej. "MXN") |
| `AccountLabel` | string | Etiqueta de la cuenta (p. ej. "cuenta principal") |
| `MonthlyIncome` | number | Ingresos del mes (p. ej. 4250.00) |
| `MonthlyExpenses` | number | Gastos del mes (p. ej. 1840.50) |
| `IncomeChangePercent` | number | Variación vs mes anterior de ingresos (p. ej. 12) |
| `ExpenseChangePercent` | number | Variación vs mes anterior de gastos (p. ej. 5) |
| `TransactionsCount` | number | Nº de movimientos del periodo (p. ej. 24) |
| `Period` | string | Periodo (p. ej. "Este mes") |

**Reglas**: importes ≥ 0 en el mock fijo (los estados de saldo cero/negativo están fuera de alcance, ver spec). Los porcentajes se muestran junto a "vs mes anterior".

## Transaction

Movimiento reciente listado en "Movimientos recientes".

| Campo | Tipo | Notas |
|-------|------|-------|
| `Id` | string | Identificador estable (clave de render) |
| `Name` | string | Contraparte/concepto (p. ej. "María González", "Netflix") |
| `Category` | string | Categoría legible (p. ej. "Transferencia", "Suscripción", "Depósito") |
| `DateTimeLabel` | string | Etiqueta de fecha/hora ya formateada (p. ej. "Hoy 14:23", "Ayer 18:42", "29 May") |
| `Amount` | number | Monto absoluto (p. ej. 250.00) |
| `Type` | TransactionType | Determina signo (`+`/`-`) y tratamiento visual (ingreso/gasto) |
| `SortOrder` | number | Orden cronológico para ordenar de más reciente a más antiguo |

**Reglas**: la lista se presenta ordenada de más reciente a más antiguo (`SortOrder` desc). El signo y color se derivan de `Type`, no del valor. Datos de muestra del diseño: María González (+250.00, Transferencia, Hoy 14:23), Netflix (-35.90, Suscripción, Hoy 09:15), Recarga BBVA (+500.00, Depósito, Ayer 18:42), Spotify (-19.90, Suscripción, Ayer 08:00), Carlos Méndez (+1200.00, Transferencia, 29 May).

## Card

Tarjeta mostrada en "Mi tarjeta" y en el `BrandPanel`.

| Campo | Tipo | Notas |
|-------|------|-------|
| `Brand` | string | "Kyn Card" |
| `MaskedNumber` | string | Número **enmascarado**, solo últimos 4 visibles (p. ej. "5294 •••• •••• 4827") |
| `Holder` | string | Titular (dato mock: "STEVEN LUNA") |
| `ExpiryDate` | string | Vencimiento (p. ej. "12/29") |

**Reglas (seguridad)**: nunca se almacena ni muestra el número completo; solo los últimos 4 dígitos son visibles. Si en el futuro se recibiera un número completo, `maskCardNumber()` (en `Format`) produce la representación enmascarada.

## MonthlySummaryCategory

Categoría del desglose "Resumen del mes".

| Campo | Tipo | Notas |
|-------|------|-------|
| `CategoryName` | string | "Suscripciones", "Transferencias", "Recargas" |
| `Amount` | number | Importe de la categoría (p. ej. 55.80, 1450.00, 500.00) |
| `Proportion` | number | Valor 0–1 (o 0–100) para el ancho de la barra de progreso, relativo al total |

**Reglas**: `Proportion` se calcula respecto al mayor importe (o al total) de las categorías para dibujar la barra. Datos de muestra: Suscripciones 55.80, Transferencias 1450.00, Recargas 500.00.

## NavigationItem

Elemento del menú lateral (`lib/constants/HomeNavigation.ts`).

| Campo | Tipo | Notas |
|-------|------|-------|
| `Key` | NavigationKey | Identificador del apartado |
| `Label` | string | Texto visible (p. ej. "Inicio") |
| `Href` | string | "/home" para Inicio (activo); "/construction" para los demás |
| `IsActive` | boolean | `true` solo para "Inicio" en esta pantalla |

**Reglas**: en el Home, "Inicio" es el único activo; el resto enlaza a `/construction` (FR-015).

## User (existente, reutilizado)

`lib/types/Auth.ts` ya define `User { Email: string; Password: string; FullName?: string }`. La identidad del Home (nombre/correo del encabezado y perfil) se obtiene de `AuthService.getCurrentUser()` y se transforma con `getDisplayName`/`getInitial`.

## Relaciones

- `AccountSummary`, `Transaction[]`, `Card`, `MonthlySummaryCategory[]` son provistos por `HomeService` (mock fijo) — sin relaciones de identidad entre sí.
- `User` (sesión) es independiente de los datos financieros mock (decisión "mixto" de la clarificación).
- `NavigationItem[]` es estático (constante de configuración de UI).
