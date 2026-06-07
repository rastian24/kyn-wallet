import { User } from '../types/Auth';
import { TransactionType } from '../types/Home';

const currencyFormatter = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formatea un importe como moneda MXN (es-MX), p. ej. 1922.9 -> "$1,922.90".
 */
export const formatCurrency = (amount: number): string =>
  currencyFormatter.format(amount);

/**
 * Antepone el signo según el tipo de movimiento: ingreso "+", gasto "-".
 * El monto se trata en valor absoluto.
 */
export const formatSignedAmount = (
  amount: number,
  type: TransactionType,
): string => {
  const sign = type === 'Income' ? '+' : '-';
  return `${sign}${formatCurrency(Math.abs(amount))}`;
};

/**
 * Nombre a mostrar para la sesión actual: usa FullName si existe; en su
 * defecto deriva un nombre legible del local-part del correo.
 * Ej: "diego@kynwallet.mx" -> "Diego".
 */
export const getDisplayName = (user: User | null): string => {
  if (!user) {
    return '';
  }

  if (user.FullName && user.FullName.trim().length > 0) {
    return user.FullName.trim();
  }

  const localPart = user.Email.split('@')[0] ?? '';
  const firstToken = localPart.split(/[._-]/)[0] ?? localPart;

  if (firstToken.length === 0) {
    return '';
  }

  return firstToken.charAt(0).toUpperCase() + firstToken.slice(1);
};

/**
 * Inicial en mayúscula para el avatar. Devuelve '?' si no hay nombre.
 */
export const getInitial = (name: string): string => {
  const trimmed = name.trim();
  return trimmed.length > 0 ? trimmed.charAt(0).toUpperCase() : '?';
};

/**
 * Enmascara un número de tarjeta dejando solo los últimos 4 dígitos visibles,
 * en grupos de 4: "5294110011224827" -> "5294 •••• •••• 4827".
 * Si la entrada ya viene enmascarada o es corta, se devuelve tal cual.
 */
export const maskCardNumber = (rawNumber: string): string => {
  const digits = rawNumber.replace(/\D/g, '');

  if (digits.length < 8) {
    return rawNumber;
  }

  const first4 = digits.slice(0, 4);
  const last4 = digits.slice(-4);
  return `${first4} •••• •••• ${last4}`;
};
