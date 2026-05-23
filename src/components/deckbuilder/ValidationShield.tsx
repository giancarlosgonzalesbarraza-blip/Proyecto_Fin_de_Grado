import { CheckCircle2, XCircle, Info } from 'lucide-react';

export const ValidationShield = ({ cards }: any) => {
  const totalCards = cards.reduce((acc: number, c: any) => acc + c.qty, 0);

  // Reglas: Exactamente 60 cartas
  const isComplete = totalCards === 20;
  const isOverLimit = totalCards > 20;

  return (
    <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-bold shadow-sm transition-colors ${isComplete
        ? 'bg-green-50 border-green-200 text-green-700'
        : isOverLimit
          ? 'bg-red-50 border-red-200 text-red-700'
          : 'bg-amber-50 border-amber-200 text-amber-700'
      }`}>
      {isComplete ? (
        <CheckCircle2 size={16} />
      ) : isOverLimit ? (
        <XCircle size={16} />
      ) : (
        <Info size={16} />
      )}

      <span>
        {isComplete
          ? 'MAZO VÁLIDO'
          : isOverLimit
            ? `EXCESO DE CARTAS (${totalCards}/60)`
            : `INCOMPLETO (${totalCards}/60)`
        }
      </span>
    </div>
  );
};