import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  Educador,
  Evaluacion,
  Grupo,
  IndicadorEvaluacion,
  Inscripcion,
} from '../database/entities';
import { EvaluacionService } from './evaluacion.service';
import { EvaluacionController } from './evaluacion.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Evaluacion,
      Grupo,
      Inscripcion,
      IndicadorEvaluacion,
      Educador,
    ]),
  ],
  providers: [EvaluacionService],
  controllers: [EvaluacionController],
  exports: [EvaluacionService],
})
export class EvaluacionModule {}
