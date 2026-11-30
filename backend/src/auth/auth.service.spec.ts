import { HttpException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { AuthService } from './auth.service';
import { STRONG_PASSWORD_REGEX } from './auth.dto';
import { RoleName } from '../common/enums';

describe('AuthService (Seguridad / ABAS 4 S2 / Bloqueo por fuerza bruta)', () => {
  const mockRepo = () => ({
    findOne: jest.fn(),
    find: jest.fn(),
    save: jest.fn((x) => Promise.resolve(x)),
    create: jest.fn((x) => x),
  });

  let service: AuthService;
  let usuarioRepo: any;
  let eventEmitter: any;

  beforeEach(() => {
    usuarioRepo = mockRepo();
    eventEmitter = { emit: jest.fn() };
    const jwtService: any = {
      signAsync: jest.fn().mockResolvedValue('jwt-mock-token'),
      verifyAsync: jest.fn(),
      decode: jest.fn(),
    };
    const configService: any = { get: jest.fn().mockReturnValue('secret') };
    const cacheService: any = {
      get: jest.fn().mockResolvedValue(null),
      set: jest.fn().mockResolvedValue(undefined),
      del: jest.fn().mockResolvedValue(undefined),
    };

    service = new AuthService(
      usuarioRepo,
      mockRepo() as any,
      mockRepo() as any,
      mockRepo() as any,
      jwtService,
      configService,
      eventEmitter,
      cacheService,
    );
  });

  it('valida política de contraseñas robustas', () => {
    expect(STRONG_PASSWORD_REGEX.test('Admin2026*')).toBe(true);
    expect(STRONG_PASSWORD_REGEX.test('debil123')).toBe(false);
    expect(STRONG_PASSWORD_REGEX.test('Ab1*')).toBe(false);
  });

  it('bloquea la cuenta temporalmente tras 5 intentos fallidos (ABAS 4)', async () => {
    const hash = await bcrypt.hash('ClaveCorrecta2026*', 8);
    const usuario = {
      id: 'u-1',
      correo: 'admin@lucytejada.pereira.gov.co',
      hashClave: hash,
      activo: true,
      intentosFallidos: 4,
      bloqueadoHasta: null,
      mfaActivo: false,
      roles: [{ nombre: RoleName.ADMINISTRADOR }],
    };
    usuarioRepo.findOne.mockResolvedValue(usuario);

    await expect(
      service.login({ correo: usuario.correo, clave: 'Incorrecta!' }, '127.0.0.1'),
    ).rejects.toThrow(UnauthorizedException);

    expect(usuario.intentosFallidos).toBe(5);
    expect(usuario.bloqueadoHasta).not.toBeNull();

    // Siguiente intento debe devolver 429 TOO_MANY_REQUESTS
    await expect(
      service.login({ correo: usuario.correo, clave: 'ClaveCorrecta2026*' }, '127.0.0.1'),
    ).rejects.toThrow(HttpException);
  });

  it('solicita código MFA cuando el usuario tiene 2FA activo', async () => {
    const hash = await bcrypt.hash('Admin2026*', 8);
    usuarioRepo.findOne.mockResolvedValue({
      id: 'u-2',
      correo: 'admin@lucytejada.pereira.gov.co',
      hashClave: hash,
      activo: true,
      intentosFallidos: 0,
      bloqueadoHasta: null,
      mfaActivo: true,
      mfaSecreto: 'JBSWY3DPEHPK3PXP',
      roles: [{ nombre: RoleName.ADMINISTRADOR }],
    });

    const res = await service.login(
      { correo: 'admin@lucytejada.pereira.gov.co', clave: 'Admin2026*' },
      '127.0.0.1',
    );
    expect(res.mfaRequired).toBe(true);
  });

  it('permite restablecer contraseña con código de recuperación personal guardado (sin correo) y rota el código', async () => {
    const { hashCodigoRecuperacion } = require('../common/security/recovery-code.util');
    const codigoInicial = 'SILUT-JUAN-2026-REC1';
    const usuario = {
      id: 'u-rec',
      correo: 'juan.villegas@lucytejada.pereira.gov.co',
      hashClave: 'old-hash',
      activo: true,
      debeCambiarClave: true,
      intentosFallidos: 3,
      bloqueadoHasta: new Date(Date.now() + 60000),
      resetTokenIntentos: 0,
      codigoRecuperacionHash: hashCodigoRecuperacion(
        'juan.villegas@lucytejada.pereira.gov.co',
        codigoInicial,
      ),
    };
    usuarioRepo.findOne.mockResolvedValue(usuario);

    const resetRes: any = await service.restablecerClave(
      {
        correo: usuario.correo,
        codigo: codigoInicial,
        claveNueva: 'NuevaSegura2026*',
      },
      '127.0.0.1',
    );
    expect(resetRes.message).toContain('restablecida');
    expect(resetRes.nuevoCodigoRecuperacion).toMatch(/^SILUT-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
    expect(resetRes.nuevoCodigoRecuperacion).not.toBe(codigoInicial);
    expect(usuario.intentosFallidos).toBe(0);
    expect(usuario.bloqueadoHasta).toBeNull();
  });
});
