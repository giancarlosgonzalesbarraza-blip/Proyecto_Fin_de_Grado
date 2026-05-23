import { Plus, Minus, Trash2 } from 'lucide-react';

export const CardSlot = ({ card, onAdd, onRemove, onDelete }: any) => (
  <div className="flex items-center justify-between p-2 border-b bg-gray-50 hover:bg-gray-100 transition-colors">
    <div className="flex items-center gap-3">
      <span className="font-black text-blue-600 w-6">{card.qty}x</span>
      <div className="flex flex-col">
        <span className="text-sm font-bold uppercase truncate w-32">{card.name}</span>
        <span className="text-[10px] text-gray-400">{card.category}</span>
      </div>
    </div>
    <div className="flex gap-1">
      <button onClick={() => onAdd(card)} className="p-1 hover:bg-blue-200 rounded"><Plus size={14} /></button>
      <button onClick={() => onRemove(card.id)} className="p-1 hover:bg-orange-200 rounded"><Minus size={14} /></button>
      <button onClick={() => onDelete(card.id)} className="p-1 hover:bg-red-200 text-red-500 rounded"><Trash2 size={14} /></button>
    </div>
  </div>
);