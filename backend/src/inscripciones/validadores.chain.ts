import {
  ConflictException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { Estudiante, Grupo, Programa } from '../database/entities';
import { calcularEdad } from '../estudiantes/estudiantes.service';

export interface HorarioBloque {
  diaSemana: string;
  horaInicio: string;
  horaFin: string;
}

export interface HorarioActivoEstudiante extends HorarioBloque {
  grupoId: string;
  grupoNombre: string;
  programaNombre: string;
  periodo: string;
}

export interface ContextoInscripcion {
  estudiante: Estudiante;
  grupo: Grupo;
  programa: Programa;
  inscritosActuales: number;
  yaInscritoEnGrupo: boolean;
  horariosGrupoObjetivo?: HorarioBloque[];
  horariosActivosEstudiante?: HorarioActivoEstudiante[];
}

export function normalizarDiaSemana(dia: string): string {
  return dia
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function horaAMinutos(hhmm: string): number {
  const [h = '0', m = '0'] = hhmm.trim().split(':');
  return Number(h) * 60 + Number(m);
}

export function detectarCruceHorario(
  horariosObjetivo: HorarioBloque[],
  horariosActivos: HorarioActivoEstudiante[],
  periodoObjetivo?: string,
): { objetivo: HorarioBloque; existente: HorarioActivoEstudiante } | null {
  for (const hObj of horariosObjetivo) {
    const diaObj = normalizarDiaSemana(hObj.diaSemana);
    const iniObj = horaAMinutos(hObj.horaInicio);
    const finObj = horaAMinutos(hObj.horaFin);

    for (const hAct of horariosActivos) {
      if (periodoObjetivo && hAct.periodo && hAct.periodo !== periodoObjetivo) {
        continue;
      }
      if (normalizarDiaSemana(hAct.diaSemana) !== diaObj) {
        continue;
      }
      const iniAct = horaAMinutos(hAct.horaInicio);
      const finAct = horaAMinutos(hAct.horaFin);

      // Solapamiento estricto: [14:00-16:00] y [16:00-18:00] NO chocan; [16:00-18:00] y [17:00-19:00] SÍ chocan.
      if (iniObj < finAct && iniAct < finObj) {
        return { objetivo: hObj, existente: hAct };
      }
    }
  }
  return null;
}

/**
 * Patrón Chain of Responsibility (Entrega 2, Figura 5 y Sec. 5.1).
 * Encadena validaciones independientes para inscripciones:
 *   ValidadorDuplicado -> ValidadorCruceHorario -> ValidadorRequisitos -> ValidadorCupo.
 */
export abstract class ValidadorInscripcion {
  protected siguiente: ValidadorInscripcion | null = null;

  enlazar(siguiente: ValidadorInscripcion): ValidadorInscripcion {
    this.siguiente = siguiente;
    return siguiente;
  }

  validar(ctx: ContextoInscripcion): void {
    this.ejecutarValidacion(ctx);
    if (this.siguiente) {
      this.siguiente.validar(ctx);
    }
  }

  protected abstract ejecutarValidacion(ctx: ContextoInscripcion): void;
}

export class ValidadorDuplicado extends ValidadorInscripcion {
  protected ejecutarValidacion(ctx: ContextoInscripcion): void {
    if (ctx.yaInscritoEnGrupo) {
      throw new ConflictException(
        'El estudiante ya se encuentra matriculado en este grupo.',
      );
    }
  }
}

export class ValidadorCruceHorario extends ValidadorInscripcion {
  protected ejecutarValidacion(ctx: ContextoInscripcion): void {
    const objetivos = ctx.horariosGrupoObjetivo || ctx.grupo?.horarios || [];
    const activos = ctx.horariosActivosEstudiante || [];
    if (objetivos.length === 0 || activos.length === 0) return;

    const cruce = detectarCruceHorario(objetivos, activos, ctx.grupo?.periodo);
    if (cruce) {
      throw new ConflictException(
        `Cruce de horario detectado: "${ctx.grupo.nombre}" (${cruce.objetivo.diaSemana} ${cruce.objetivo.horaInicio}-${cruce.objetivo.horaFin}) se superpone con tu matrícula activa en "${cruce.existente.programaNombre} — ${cruce.existente.grupoNombre}" (${cruce.existente.diaSemana} ${cruce.existente.horaInicio}-${cruce.existente.horaFin}). Según las políticas de la Escuela de Formación Cultural del Centro Cultural Lucy Tejada, no es posible cursar dos clases con horarios superpuestos; cancela primero la otra matrícula o solicita autorización a coordinación (escueladeformacioncultural@pereira.gov.co).`,
      );
    }
  }
}

export class ValidadorRequisitos extends ValidadorInscripcion {
  protected ejecutarValidacion(ctx: ContextoInscripcion): void {
    if (!ctx.programa.activo || !ctx.grupo.activo) {
      throw new UnprocessableEntityException(
        'El programa o grupo seleccionado no se encuentra abierto para matrícula.',
      );
    }

    if (!ctx.estudiante.consentimientoDatos) {
      throw new UnprocessableEntityException(
        'El estudiante debe contar con consentimiento de tratamiento de datos personales (Ley 1581).',
      );
    }

    const edad = calcularEdad(ctx.estudiante.fechaNacimiento);
    if (ctx.programa.edadMinima && edad < ctx.programa.edadMinima) {
      throw new UnprocessableEntityException(
        `El programa "${ctx.programa.nombre}" requiere una edad mínima de ${ctx.programa.edadMinima} años (edad actual: ${edad}).`,
      );
    }
    if (ctx.programa.edadMaxima && edad > ctx.programa.edadMaxima) {
      throw new UnprocessableEntityException(
        `El programa "${ctx.programa.nombre}" admite hasta ${ctx.programa.edadMaxima} años (edad actual: ${edad}).`,
      );
    }
  }
}

export class ValidadorCupo extends ValidadorInscripcion {
  protected ejecutarValidacion(ctx: ContextoInscripcion): void {
    if (ctx.inscritosActuales >= ctx.grupo.cupoMax) {
      throw new ConflictException(
        `No hay cupos disponibles en el grupo "${ctx.grupo.nombre}" (${ctx.inscritosActuales}/${ctx.grupo.cupoMax}).`,
      );
    }
  }
}

export function construirCadenaValidacionInscripcion(): ValidadorInscripcion {
  const duplicado = new ValidadorDuplicado();
  const cruceHorario = new ValidadorCruceHorario();
  const requisitos = new ValidadorRequisitos();
  const cupo = new ValidadorCupo();
  duplicado.enlazar(cruceHorario).enlazar(requisitos).enlazar(cupo);
  return duplicado;
}
