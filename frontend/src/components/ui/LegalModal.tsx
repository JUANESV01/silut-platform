import React from 'react';
import { Link } from 'react-router-dom';
import { Modal } from './Modal';

interface LegalModalProps {
  open: boolean;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ open, onClose }) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Términos, Condiciones y Privacidad · Centro Cultural Lucy Tejada"
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-4 text-sm leading-relaxed text-gray-600">
        <section>
          <h3 className="font-semibold text-brand-navy text-base mb-1">
            1. Responsable y Marco Normativo (Ley 1581 de 2012 · Decreto 921 de 2018)
          </h3>
          <p>
            La <strong>Alcaldía de Pereira — Secretaría de Cultura (Centro Cultural Lucy Tejada)</strong>,
            a través de <strong>SILUT</strong>, garantiza el tratamiento confidencial y exclusivo de
            los datos personales para la gestión académica, matrícula gratuita, asistencia,
            evaluación cualitativa y analítica cultural, conforme a la{' '}
            <strong>Ley Estatutaria 1581 de 2012</strong>, el Decreto 1377 de 2013, el Decreto 1074
            de 2015 y el <strong>Decreto Municipal 921 de 2018</strong>.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-brand-navy text-base mb-1">
            2. Políticas de Inscripción, Horarios y Permanencia
          </h3>
          <p>
            Los programas de la Escuela de Formación Cultural son gratuitos y con cupos limitados
            para residentes de Pereira. <strong>No está permitido matricularse en dos grupos con cruce
            de horarios</strong> en el mismo periodo; acumular 3 o más inasistencias consecutivas
            genera alerta de seguimiento. Consultas y solicitudes:{' '}
            <span className="font-mono text-gray-800">escueladeformacioncultural@pereira.gov.co</span>.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-brand-navy text-base mb-1">
            3. Menores de Edad, Uso del Portal y Habeas Data
          </h3>
          <p>
            El registro de menores de 18 años requiere autorización expresa de su representante
            legal o acudiente. Queda prohibida la comercialización de contenidos del portal sin
            autorización de la Alcaldía de Pereira. Puedes conocer, actualizar, rectificar o revocar
            tus datos en tu perfil, en el Centro Cultural Lucy Tejada (Carrera 10 # 16-60) o vía{' '}
            <span className="font-mono text-gray-800">contactenos@pereira.gov.co</span>.
          </p>
        </section>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/terminos"
            onClick={onClose}
            className="text-xs font-semibold text-brand-navy hover:text-brand-gold underline"
          >
            Ver documento completo de Términos y Condiciones →
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-brand-navy text-white text-sm font-semibold hover:bg-brand-navy-dark transition"
          >
            Entendido
          </button>
        </div>
      </div>
    </Modal>
  );
};
