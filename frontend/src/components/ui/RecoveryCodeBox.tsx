import React, { useState } from 'react';
import { Check, Copy, Download, KeyRound } from 'lucide-react';

interface RecoveryCodeBoxProps {
  codigo: string;
  correo?: string;
  titulo?: string;
  descripcion?: string;
}

export const RecoveryCodeBox: React.FC<RecoveryCodeBoxProps> = ({
  codigo,
  correo,
  titulo = 'Código de Recuperación Personal',
  descripcion = 'Guarda este código en un lugar seguro. Te permite restablecer tu contraseña sin necesidad de correo electrónico y se renueva automáticamente cada vez que lo usas.',
}) => {
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(codigo);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      // Fallback silencioso si el navegador restringe el portapapeles
    }
  };

  const descargar = () => {
    const fecha = new Date().toLocaleString('es-CO');
    const contenido = [
      'SILUT — Centro Cultural Lucy Tejada (Pereira)',
      '==============================================',
      'CÓDIGO DE RECUPERACIÓN PERSONAL',
      '',
      ...(correo ? [`Cuenta: ${correo}`] : []),
      `Código: ${codigo}`,
      `Emitido: ${fecha}`,
      '',
      'IMPORTANTE:',
      '- Guarda este archivo en un lugar privado y seguro.',
      '- Úsalo en /recuperar-clave si olvidas tu contraseña.',
      '- Cada uso genera automáticamente un código nuevo.',
    ].join('\n');

    const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `silut-codigo-recuperacion${correo ? `-${correo.split('@')[0]}` : ''}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-xl border border-amber-200 bg-brand-gold-soft/70 p-4 space-y-3">
      <div className="flex items-start gap-2.5">
        <KeyRound className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-gray-900">{titulo}</p>
          <p className="text-[11px] text-gray-600 leading-relaxed">{descripcion}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 bg-white border border-gray-200 rounded-lg px-3.5 py-2.5">
        <code className="font-mono text-sm font-bold tracking-wider text-brand-navy select-all">
          {codigo}
        </code>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={copiar}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-gray-200 bg-gray-50 hover:bg-gray-100 text-[11px] font-medium text-gray-700 transition-colors"
            title="Copiar código"
          >
            {copiado ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Copiado
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copiar
              </>
            )}
          </button>
          <button
            type="button"
            onClick={descargar}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-brand-navy/20 bg-brand-navy-soft hover:bg-brand-navy/10 text-[11px] font-medium text-brand-navy transition-colors"
            title="Descargar archivo .txt"
          >
            <Download className="w-3.5 h-3.5" /> .txt
          </button>
        </div>
      </div>
    </div>
  );
};
