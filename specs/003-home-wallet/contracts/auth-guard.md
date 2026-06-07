# Contrato: AuthGuard (protección de ruta en cliente)

**Feature**: `003-home-wallet` | **Ubicación**: `components/AuthGuard.tsx`

Componente cliente reutilizable que protege rutas autenticadas. Envuelve el contenido protegido y decide si renderizarlo o redirigir al Login.

## Props

```text
interface AuthGuardProps {
  children: React.ReactNode
  redirectTo?: string   // default: '/'
}
```

## Comportamiento

| Estado | Resultado |
|--------|-----------|
| `AuthService.isAuthenticated()` === true | Renderiza `children`. |
| `AuthService.isAuthenticated()` === false | NO renderiza `children`; invoca `router.replace(redirectTo)` (Login). |

- La verificación ocurre en el cliente al montar (`useEffect`) para evitar mismatch de hidratación; mientras se resuelve, no se expone información protegida (render nulo o vacío).
- Falla cerrado: si no hay sesión (p. ej. tras recargar la página, donde la sesión en memoria se pierde), redirige a Login.

## Casos de prueba (TDD — `AuthGuard.test.tsx`)

1. **Autenticado**: con `AuthService.isAuthenticated` mockeado a `true`, renderiza el contenido hijo.
2. **No autenticado**: con `isAuthenticated` mockeado a `false`, NO muestra el contenido hijo e invoca `router.replace('/')` (se mockea `next/navigation` como en `login.test.tsx`).
3. **redirectTo personalizado**: respeta el destino indicado en props.

## Integración

- El Home (`app/home/page.tsx`) renderiza `<AuthGuard><HomeDashboard /></AuthGuard>`.
- Cumple la restricción de seguridad de la spec (FR-001 / SC-003): el acceso no autenticado al Home no expone información financiera y redirige a Login.
