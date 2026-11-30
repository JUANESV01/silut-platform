import {
  ConflictException,
  UnprocessableEntityException,
} from '@nestjs/common';
import {
  construirCadenaValidacionInscripcion,
  ContextoInscripcion,
} from './validadores.chain';

describe('Chain of Responsibility - Validadores de Inscripción (EST-02 / R13)', () => {
  const baseContext = (): ContextoInscripcion => ({
    estudiante: {
      id: 'est-1',
      fechaNacimiento: '2005-04-10',
      consentimientoDatos: true,
    } as any,
    grupo: {
      id: 'grp-1',
      nombre: 'Danza Inicial A',
      periodo: '2026-2',
      cupoMax: 20,
      activo: true,
      horarios: [{ diaSemana: 'Jueves', horaInicio: '17:00', horaFin: '19:00' }],
    } as any,
    programa: {
      id: 'prog-1',
      nombre: 'Danza',
      edadMinima: 7,
      edadMaxima: null,
      activo: true,
    } as any,
    inscritosActuales: 10,
    yaInscritoEnGrupo: false,
    horariosActivosEstudiante: [],
  });

  it('aprueba una inscripción válida con cupo y requisitos cumplidos', () => {
    const cadena = construirCadenaValidacionInscripcion();
    expect(() => cadena.validar(baseContext())).not.toThrow();
  });

  it('rechaza con 409 si el estudiante ya está inscrito en el grupo', () => {
    const cadena = construirCadenaValidacionInscripcion();
    const ctx = baseContext();
    ctx.yaInscritoEnGrupo = true;
    expect(() => cadena.validar(ctx)).toThrow(ConflictException);
  });

  it('rechaza con 409 si el horario se cruza con otro grupo activo del mismo periodo (ej. Jueves 16-18 vs 17-19)', () => {
    const cadena = construirCadenaValidacionInscripcion();
    const ctx = baseContext();
    ctx.horariosActivosEstudiante = [
      {
        grupoId: 'grp-2',
        grupoNombre: 'Teatro Juvenil',
        programaNombre: 'Teatro',
        periodo: '2026-2',
        diaSemana: 'Jueves',
        horaInicio: '16:00',
        horaFin: '18:00',
      },
    ];
    expect(() => cadena.validar(ctx)).toThrow(ConflictException);
  });

  it('rechaza cruce de horario ignorando tildes y mayúsculas (Miércoles vs Miercoles)', () => {
    const cadena = construirCadenaValidacionInscripcion();
    const ctx = baseContext();
    ctx.horariosGrupoObjetivo = [{ diaSemana: 'Miércoles', horaInicio: '15:00', horaFin: '17:00' }];
    ctx.horariosActivosEstudiante = [
      {
        grupoId: 'grp-3',
        grupoNombre: 'Coro Juvenil',
        programaNombre: 'Coros',
        periodo: '2026-2',
        diaSemana: 'miercoles',
        horaInicio: '16:30',
        horaFin: '18:30',
      },
    ];
    expect(() => cadena.validar(ctx)).toThrow(ConflictException);
  });

  it('permite clases consecutivas sin solapamiento (Jueves 15:00-17:00 y Jueves 17:00-19:00) o distinto periodo', () => {
    const cadena = construirCadenaValidacionInscripcion();
    const ctx = baseContext();
    ctx.horariosActivosEstudiante = [
      {
        grupoId: 'grp-4',
        grupoNombre: 'Cuerdas Pulsadas',
        programaNombre: 'Cuerdas Pulsadas',
        periodo: '2026-2',
        diaSemana: 'Jueves',
        horaInicio: '15:00',
        horaFin: '17:00',
      },
      {
        grupoId: 'grp-5',
        grupoNombre: 'Taller Anterior',
        programaNombre: 'Teatro',
        periodo: '2026-1',
        diaSemana: 'Jueves',
        horaInicio: '17:00',
        horaFin: '19:00',
      },
    ];
    expect(() => cadena.validar(ctx)).not.toThrow();
  });

  it('rechaza con 422 si el estudiante no tiene consentimiento Ley 1581', () => {
    const cadena = construirCadenaValidacionInscripcion();
    const ctx = baseContext();
    ctx.estudiante.consentimientoDatos = false;
    expect(() => cadena.validar(ctx)).toThrow(UnprocessableEntityException);
  });

  it('rechaza con 422 si no cumple la edad mínima del programa', () => {
    const cadena = construirCadenaValidacionInscripcion();
    const ctx = baseContext();
    ctx.estudiante.fechaNacimiento = '2023-01-01';
    ctx.programa.edadMinima = 10;
    expect(() => cadena.validar(ctx)).toThrow(UnprocessableEntityException);
  });

  it('rechaza con 409 cuando el grupo alcanzó su cupo máximo (evita sobreventa R13)', () => {
    const cadena = construirCadenaValidacionInscripcion();
    const ctx = baseContext();
    ctx.inscritosActuales = 20;
    ctx.grupo.cupoMax = 20;
    expect(() => cadena.validar(ctx)).toThrow(ConflictException);
  });
});
