'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthService } from '../lib/services/AuthService';

interface AuthGuardProps {
  children: React.ReactNode;
  redirectTo?: string;
}

/**
 * Guard cliente para rutas protegidas. Renderiza los hijos solo si hay sesión;
 * en caso contrario redirige al Login. Falla cerrado: tras recargar la página
 * (sesión en memoria perdida) redirige.
 */
const AuthGuard: React.FC<AuthGuardProps> = ({ children, redirectTo = '/' }) => {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (AuthService.isAuthenticated()) {
      setAllowed(true);
    } else {
      router.replace(redirectTo);
    }
  }, [router, redirectTo]);

  if (!allowed) {
    return null;
  }

  return <>{children}</>;
};

export default AuthGuard;
