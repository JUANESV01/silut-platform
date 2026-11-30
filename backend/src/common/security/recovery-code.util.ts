import { createHash, randomBytes } from 'crypto';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/**
 * Genera un código de recuperación personal legible sin caracteres ambiguos (0/O, 1/I).
 * Formato: SILUT-XXXX-XXXX-XXXX
 */
export function generarCodigoRecuperacion(): string {
  const bytes = randomBytes(12);
  let raw = '';
  for (let i = 0; i < 12; i++) {
    raw += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return `SILUT-${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
}

export function normalizarCodigoRecuperacion(codigo: string): string {
  return codigo.trim().toUpperCase().replace(/\s+/g, '');
}

export function hashCodigoRecuperacion(correo: string, codigo: string): string {
  const normEmail = correo.trim().toLowerCase();
  const normCode = normalizarCodigoRecuperacion(codigo);
  return createHash('sha256').update(`${normEmail}::${normCode}`).digest('hex');
}
