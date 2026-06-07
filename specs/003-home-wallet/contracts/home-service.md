# Contrato: HomeService (UI ↔ lógica de datos del Home)

**Feature**: `003-home-wallet` | **Ubicación**: `lib/services/HomeService.ts`

El Home depende de la abstracción `IHomeService` (Inversión de Dependencias). En esta versión la implementación devuelve **datos mock fijos** (síncronos, deterministas), alineados con el diseño de referencia.

## Interfaz

```text
interface IHomeService {
  getAccountSummary(): AccountSummary
  getRecentTransactions(): Transaction[]   // ordenados de más reciente a más antiguo
  getCard(): Card
  getMonthlySummary(): MonthlySummaryCategory[]
}
```

Tipos definidos en [../data-model.md](../data-model.md) (`AccountSummary`, `Transaction`, `Card`, `MonthlySummaryCategory`).

## Garantías de comportamiento

| Método | Garantía |
|--------|----------|
| `getAccountSummary()` | Devuelve siempre el mismo objeto de resumen (saldo, ingresos/gastos, contador, periodo) coherente con el diseño. |
| `getRecentTransactions()` | Devuelve la lista de movimientos **ordenada de más reciente a más antiguo**; cada ítem tiene `Id` único y `Type` ∈ {Income, Expense}. |
| `getCard()` | Devuelve la tarjeta con `MaskedNumber` **siempre enmascarado** (solo últimos 4 visibles); nunca el número completo. |
| `getMonthlySummary()` | Devuelve las categorías con `Proportion` calculada (0–1) para las barras de progreso. |

## Casos de prueba (TDD — `HomeService.test.ts`)

1. `getAccountSummary()` retorna los campos esperados con los valores de muestra (saldo 1922.90, MXN, ingresos 4250.00, gastos 1840.50, 24 movimientos, "Este mes").
2. `getRecentTransactions()` retorna 5 movimientos, todos con `Id` único.
3. `getRecentTransactions()` está ordenado de más reciente a más antiguo (`SortOrder` descendente).
4. Cada movimiento tiene `Type` válido y `Amount` ≥ 0.
5. `getCard().MaskedNumber` no contiene 16 dígitos consecutivos visibles (está enmascarado) y termina en "4827".
6. `getMonthlySummary()` retorna 3 categorías con `Proportion` en el rango [0, 1] y la categoría de mayor importe con la mayor proporción.

## Contrato relacionado: AuthService (modificación)

```text
interface IAuthService {
  login(credentials: AuthCredentials): Promise<boolean>   // (existente)
  isAuthenticated(): boolean                                // (existente)
  getCurrentUser(): User | null                            // NUEVO
}
```

- `getCurrentUser()` devuelve el usuario en sesión tras un login exitoso, o `null` si no hay sesión.
- Casos de prueba (`AuthService.test.ts`): tras `login` válido, `getCurrentUser()` ≠ null y coincide con el correo usado; sin login, `getCurrentUser()` === null.
