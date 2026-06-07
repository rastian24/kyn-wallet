# Contrato: Componentes de UI del Home

**Feature**: `003-home-wallet`

Contratos de props y comportamiento observable de cada componente. Todos en `PascalCase`, sin librerías externas, usando el theme de Tailwind y `DesignTokens`. Cada componente tiene su test de render (TDD).

## KynCard — `components/ui/KynCard.tsx`

```text
interface KynCardProps {
  card: Card                       // de HomeService.getCard()
  variant?: KynCardVariant         // 'translucent' (sobre degradado) | 'solid' (tarjeta = degradado). default según uso
}
```
- Muestra `Brand`, `MaskedNumber`, `Holder`, `ExpiryDate`.
- `variant='translucent'`: fondo `white/16` + borde `white/35` (uso en `BrandPanel`).
- `variant='solid'`: fondo degradado de marca (uso en "Mi tarjeta" del Home).
- **Test**: renderiza número enmascarado (termina en "4827", contiene "••••"), titular "STEVEN LUNA" y vencimiento "12/29"; aplica clases distintas según `variant`.
- **Integración DRY**: `BrandPanel.tsx` se refactoriza para usar `<KynCard variant="translucent" />`; el test de `BrandPanel` verifica que sigue mostrando la tarjeta (no se rompe Login/Registro).

## Sidebar — `components/home/Sidebar.tsx`

```text
interface SidebarProps {
  items: NavigationItem[]          // de HomeNavigation
  userName: string                 // getDisplayName(currentUser)
  userEmail: string                // currentUser.Email
}
```
- Renderiza el logo "KynWallet", la lista de navegación (apartado activo resaltado) y, al pie, el bloque de perfil (nombre + correo) con la inicial.
- Apartados no activos enlazan a `/construction` (`next/link`); "Inicio" está activo.
- **Test**: muestra los 5 apartados; "Inicio" marcado activo; los demás tienen `href="/construction"`; muestra `userName` y `userEmail` del perfil.

## TopBar — `components/home/TopBar.tsx`

```text
interface TopBarProps {
  userName: string                 // saludo personalizado
}
```
- Muestra título "Inicio", saludo "Bienvenido de nuevo, {userName}", ícono de notificaciones (inerte) y avatar con inicial (`getInitial(userName)`).
- **Test**: muestra "Inicio" y el saludo con el nombre; el ícono de notificaciones no es un enlace/no navega.

## SummaryCards — `components/home/SummaryCards.tsx`

```text
interface SummaryCardsProps {
  summary: AccountSummary
}
```
- Renderiza 4 tarjetas: Saldo disponible (destacada con color de marca, "MXN — cuenta principal"), Ingresos del mes (+ y "vs mes anterior ↑{n}%"), Gastos del mes (- y "vs mes anterior ↑{n}%"), Movimientos ({n}, "Este mes").
- Importes formateados con `formatCurrency`; ingresos con `+`, gastos con `-`.
- **Test**: renderiza 4 tarjetas; la de saldo tiene el tratamiento destacado; ingresos muestran "+$4,250.00" y gastos "-$1,840.50" (formato MXN); contador 24.

## QuickActions — `components/home/QuickActions.tsx`

- Sin props (o recibe la lista de acciones como constante). Renderiza 4 accesos: Enviar (Transferir dinero), Recibir (Compartir QR), Recargar (Añadir saldo), Pagar (Servicios y más), cada uno con ícono, título y descripción.
- **Inertes**: no navegan ni ejecutan acción.
- **Test**: muestra las 4 acciones con su título y descripción; los elementos no son enlaces de navegación.

## RecentTransactions — `components/home/RecentTransactions.tsx`

```text
interface RecentTransactionsProps {
  transactions: Transaction[]
}
```
- Lista cada movimiento con nombre, categoría, etiqueta de fecha e importe con signo/color según `Type`.
- Encabezado con enlace "ver todo →" (**inerte**).
- **Test**: renderiza todos los movimientos en orden (más reciente primero); un ingreso muestra "+$250.00", un gasto "-$35.90"; existe el texto "ver todo" y no navega.

## MonthlySummary — `components/home/MonthlySummary.tsx`

```text
interface MonthlySummaryProps {
  categories: MonthlySummaryCategory[]
}
```
- Renderiza cada categoría (nombre, importe formateado) con una barra de progreso cuyo ancho refleja `Proportion`.
- **Test**: muestra las 3 categorías con sus importes; cada barra tiene un ancho proporcional (estilo derivado de `Proportion`).

## HomeDashboard — `components/home/HomeDashboard.tsx`

- Composición de la pantalla: obtiene datos de `HomeService` y la identidad de `AuthService.getCurrentUser()`, y dispone `Sidebar` + (`TopBar` + `SummaryCards` + `QuickActions` + `RecentTransactions`) + columna derecha (`KynCard` "Mi tarjeta" + `MonthlySummary`).
- Layout **solo escritorio** (sin breakpoints móviles dedicados).
- **Test** (en `app/home.test.tsx`): con sesión activa, renderiza las secciones clave (saludo, tarjetas de resumen, acciones rápidas, movimientos, "Mi tarjeta", "Resumen del mes").

## app/home/page.tsx

- Renderiza `<AuthGuard><HomeDashboard /></AuthGuard>`.
- **Test de integración** (`app/home.test.tsx`): no autenticado → redirige a `/` y no expone datos; autenticado → muestra el dashboard.
