import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { SilutLogo } from '../components/ui/SilutLogo';

const SECCIONES = [
  { id: 'objeto', titulo: '1. Objeto, alcance y gratuidad' },
  { id: 'inscripcion', titulo: '2. Políticas de inscripción y horarios' },
  { id: 'propiedad', titulo: '3. Uso del portal y propiedad intelectual' },
  { id: 'datos', titulo: '4. Protección de datos (Ley 1581)' },
  { id: 'menores', titulo: '5. Menores de edad y acudientes' },
  { id: 'seguridad', titulo: '6. Seguridad de la información' },
  { id: 'derechos', titulo: '7. Derechos del titular y canales' },
];

export const TerminosCondicionesPage: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Índice lateral pegajoso en escritorio */}
      <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 px-2">
          Contenido
        </p>
        <nav aria-label="Índice de términos y condiciones" className="space-y-1">
          {SECCIONES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="block px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-600 hover:text-brand-navy hover:bg-white transition-colors"
            >
              {s.titulo}
            </a>
          ))}
        </nav>
      </aside>

      {/* Documento legal basado en las directrices oficiales de la Alcaldía de Pereira y el Centro Cultural Lucy Tejada */}
      <article className="lg:col-span-9 silut-card p-7 sm:p-10 space-y-8 text-sm text-gray-600 leading-relaxed">
        <header className="space-y-4 border-b border-gray-100 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SilutLogo variant="full" size="sm" />
            <span className="text-xs text-gray-400">
              Decreto Municipal 921 de 2018 · Ley 1581 de 2012
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Términos y Condiciones de Uso y Política de Tratamiento de Datos Personales
          </h1>
          <p>
            Condiciones de uso, reglamento de inscripción y política de privacidad aplicables a{' '}
            <strong className="text-gray-900">SILUT (Sistema de Información Lucy Tejada)</strong>,
            al servicio de la <strong className="text-gray-900">Escuela de Formación Cultural</strong>{' '}
            del <strong className="text-gray-900">Centro Cultural Lucy Tejada</strong> —{' '}
            <strong className="text-gray-900">Secretaría de Cultura de la Alcaldía de Pereira</strong>.
          </p>
        </header>

        <section id="objeto" className="space-y-2.5 scroll-mt-24">
          <h2 className="text-base font-semibold text-gray-900">
            1. Objeto, alcance institucional y gratuidad
          </h2>
          <p>
            SILUT centraliza la inscripción ciudadana, consulta académica, control de asistencia,
            evaluación estrictamente cualitativa y analítica institucional para las siete líneas
            artísticas de la Escuela de Formación Cultural: <strong>Danza</strong>,{' '}
            <strong>Teatro</strong>, <strong>Cuerdas Pulsadas</strong>,{' '}
            <strong>Cuerdas Sinfónicas</strong>, <strong>Banda Músico Marcial</strong>,{' '}
            <strong>Coros</strong> y <strong>Laboratorio de Artes Visuales</strong>.
          </p>
          <p>
            Todos los procesos formativos y trámites de inscripción en el Centro Cultural Lucy
            Tejada son <strong>100 % gratuitos</strong>. La plataforma no solicita ni procesa pagos,
            cuotas ni cobros en línea.
          </p>
        </section>

        <section id="inscripcion" className="space-y-2.5 scroll-mt-24">
          <h2 className="text-base font-semibold text-gray-900">
            2. Políticas de inscripción, cupos, horarios y permanencia (Centro Cultural Lucy Tejada)
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Cobertura territorial y edades:</strong> los programas están dirigidos
              prioritariamente a residentes del municipio de Pereira (zona urbana, comunas y
              corregimientos), respetando la edad mínima establecida por cada disciplina artística.
            </li>
            <li>
              <strong>No cruce de horarios (obligatorio):</strong> ningún estudiante puede
              matricularse simultáneamente en dos grupos cuyos horarios se superpongan en el mismo
              día y franja horaria dentro del mismo periodo académico. El sistema bloquea
              automáticamente cualquier cruce de horario; para cambios o solicitudes especiales debe
              contactarse a la coordinación en{' '}
              <span className="font-mono text-gray-800">
                escueladeformacioncultural@pereira.gov.co
              </span>
              .
            </li>
            <li>
              <strong>Cupos limitados y democratización del acceso:</strong> conforme a los
              lineamientos de la Secretaría de Cultura de Pereira, los cupos son limitados para
              garantizar mayor cobertura ciudadana. Cuando un grupo alcanza su aforo máximo, no se
              admiten sobrecupos y el aspirante podrá optar por otro grupo disponible o esperar
              apertura de convocatoria.
            </li>
            <li>
              <strong>Asistencia, permanencia y evaluación cualitativa:</strong> los beneficiarios
              asumen el compromiso de asistencia puntual y respeto a las directrices de los
              formadores. Acumular <strong>tres (3) o más inasistencias consecutivas</strong>{' '}
              injustificadas genera alerta temprana de seguimiento y posible liberación del cupo. El
              progreso artístico se valora únicamente mediante conceptos cualitativos (Inicial, En
              Proceso, Destacado, Sobresaliente).
            </li>
          </ul>
        </section>

        <section id="propiedad" className="space-y-2.5 scroll-mt-24">
          <h2 className="text-base font-semibold text-gray-900">
            3. Condiciones de uso del portal, propiedad intelectual y responsabilidad
          </h2>
          <p>
            Conforme a las <strong>Políticas de Privacidad y Condiciones de Uso de la Alcaldía de Pereira</strong>:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Licencia de uso individual:</strong> los contenidos, datos y servicios de la
              plataforma se ponen a disposición de la ciudadanía bajo una licencia de uso final
              individual, estrictamente con fines informativos, educativos y de gestión cultural.
            </li>
            <li>
              <strong>Prohibición de comercialización:</strong> queda expresamente prohibida la
              comercialización, usufructo o explotación económica de los accesos, bases de datos o
              contenidos sin autorización previa y escrita de la Alcaldía de Pereira.
            </li>
            <li>
              <strong>Reproducción con citación de fuente:</strong> se autoriza la reproducción de
              información pública siempre que se respete su integridad, no se altere su sentido
              original y se cite expresamente a la Alcaldía de Pereira — Centro Cultural Lucy Tejada
              como fuente.
            </li>
            <li>
              <strong>Limitación de responsabilidad y enlaces externos:</strong> la administración
              municipal aplica controles de calidad sobre la información publicada, pero no asume
              responsabilidad por el uso indebido de terceros ni por contenidos o políticas de
              sitios web externos enlazados desde la plataforma.
            </li>
          </ul>
        </section>

        <section id="datos" className="space-y-2.5 scroll-mt-24">
          <h2 className="text-base font-semibold text-gray-900">
            4. Política de Tratamiento de Datos Personales (Ley Estatutaria 1581 de 2012)
          </h2>
          <p>
            En cumplimiento del artículo 15 de la Constitución Política de Colombia, la{' '}
            <strong>Ley Estatutaria 1581 de 2012</strong>, el <strong>Decreto 1377 de 2013</strong>,
            el <strong>Decreto 1074 de 2015</strong> y el{' '}
            <strong>Decreto Municipal 921 del 13 de diciembre de 2018</strong> (por el cual la
            Alcaldía de Pereira adopta su Modelo de Seguridad y Privacidad de la Información y
            Manual de Políticas), la entidad actúa como responsable del tratamiento de los datos
            personales recolectados en SILUT.
          </p>
          <p>
            El tratamiento se rige por los principios de <strong>legalidad, libertad, veracidad,
            transparencia, acceso y circulación restringida, seguridad y confidencialidad</strong>,
            con finalidades exclusivamente misionales: gestionar inscripciones y seguimiento
            académico, comunicar novedades operativas, elaborar estadísticas e indicadores
            territoriales para políticas públicas culturales y atender requerimientos de entes de
            control y auditorías institucionales.
          </p>
        </section>

        <section id="menores" className="space-y-2.5 scroll-mt-24">
          <h2 className="text-base font-semibold text-gray-900">
            5. Protección reforzada para niños, niñas y adolescentes
          </h2>
          <p>
            En concordancia con el artículo 7 de la Ley 1581 de 2012, cuando el estudiante sea menor
            de dieciocho (18) años, el registro exige de manera obligatoria la identificación,
            teléfono de contacto y autorización expresa de su <strong>madre, padre, acudiente o
            representante legal</strong>, garantizando siempre el interés superior del menor y sus
            derechos fundamentales.
          </p>
        </section>

        <section id="seguridad" className="space-y-2.5 scroll-mt-24">
          <h2 className="text-base font-semibold text-gray-900">
            6. Seguridad de la información, credenciales y trazabilidad
          </h2>
          <p>
            Alineado con el Modelo de Seguridad y Privacidad de la Información (Decreto 921 de
            2018), SILUT cifra todas las contraseñas con hash criptográfico <code>bcrypt</code>,
            protege el tráfico mediante HTTPS/TLS, genera un{' '}
            <strong>Código de Recuperación Personal</strong> almacenado únicamente como huella{' '}
            <code>SHA-256</code> (rotado tras cada uso), ofrece verificación en dos pasos{' '}
            <strong>2FA (TOTP)</strong> y mantiene pistas de auditoría con redacción automática de
            contraseñas y tokens.
          </p>
        </section>

        <section id="derechos" className="space-y-3 scroll-mt-24">
          <h2 className="text-base font-semibold text-gray-900">
            7. Derechos del titular (Habeas Data) y canales oficiales de atención
          </h2>
          <p>
            Los titulares (o representantes legales de menores) pueden ejercer en cualquier momento
            sus derechos de <strong>conocer, actualizar, rectificar y suprimir</strong> sus datos
            personales, así como revocar la autorización cuando no exista un deber legal o
            contractual de conservación, a través de su perfil en SILUT o por los canales oficiales:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="rounded-xl bg-gray-50 border border-gray-200/80 p-4 text-xs space-y-1">
              <p className="font-semibold text-gray-900">
                Centro Cultural Lucy Tejada · Secretaría de Cultura
              </p>
              <p>Dirección: Carrera 10 # 16-60, Pereira, Risaralda</p>
              <p>
                Escuela de Formación:{' '}
                <span className="font-mono text-brand-navy">
                  escueladeformacioncultural@pereira.gov.co
                </span>
              </p>
              <p>
                Secretaría:{' '}
                <span className="font-mono text-brand-navy">secretariacultura@pereira.gov.co</span>
              </p>
            </div>
            <div className="rounded-xl bg-gray-50 border border-gray-200/80 p-4 text-xs space-y-1">
              <p className="font-semibold text-gray-900">
                Alcaldía de Pereira · Atención al Ciudadano y Habeas Data
              </p>
              <p>Sede Principal: Carrera 7 # 18-55, Pereira, Risaralda</p>
              <p>Conmutador: (+57) 606 324 8000</p>
              <p>
                PQRSDF / Datos:{' '}
                <span className="font-mono text-brand-navy">contactenos@pereira.gov.co</span>
              </p>
              <p>
                Notificaciones judiciales:{' '}
                <span className="font-mono text-brand-navy">
                  notificaciones_judicialesalcaldia@pereira.gov.co
                </span>
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 pt-1">
            Fuente oficial de referencia:{' '}
            <a
              href="https://www.pereira.gov.co/publicaciones/38/politicas-de-privacidad-y-condiciones-de-uso/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-brand-navy hover:underline"
            >
              Portal Oficial Alcaldía de Pereira — Políticas de Privacidad y Condiciones de Uso
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </section>

        <footer className="pt-6 border-t border-gray-100 flex items-center justify-between gap-4">
          <Link to="/" className="text-xs font-medium text-gray-500 hover:text-gray-900">
            ← Volver a la oferta formativa
          </Link>
          <Link to="/registro" className="silut-btn-primary h-9 text-xs">
            Ir al registro
          </Link>
        </footer>
      </article>
    </div>
  );
};
