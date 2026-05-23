/*import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { X, Search } from 'lucide-react';

export default function CreateTradeModal({ isOpen, onClose, onTradeCreated }: any) {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [lookingFor, setLookingFor] = useState("");

  const searchCards = async (term: string) => {
    setSearch(term);
    if (term.length < 3) return;

    const { data } = await supabase
      .from('cards_library')
      .select('*')
      .ilike('name', `%${term}%`)
      .limit(5);

    setResults(data || []);
  };

  const handleSubmit = async () => {
    if (!selectedCard) return;

    const { error } = await supabase.from('trades').insert([
      {
        owner_name: "TuUsuario", // Aquí iría el nombre del login
        offering_card_id: selectedCard.id,
        looking_for_text: lookingFor
      }
    ]);

    if (!error) {
      alert("¡Trade publicado!");
      onTradeCreated();
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white text-black p-6 rounded-2xl w-full max-w-md border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex justify-between mb-4">
          <h2 className="font-black italic text-2xl uppercase">Publicar Oferta</h2>
          <button onClick={onClose}><X /></button>
        </div>

        <label className="block font-bold mb-1 uppercase text-xs">¿Qué carta ofreces?</label>
        <div className="relative mb-4">
          <input 
            className="w-full border-2 border-black p-2 rounded-lg"
            placeholder="Escribe nombre (ej: Pikachu)..."
            value={search}
            onChange={(e) => searchCards(e.target.value)}
          />
          {results.length > 0 && !selectedCard && (
            <div className="absolute w-full bg-white border-2 border-black mt-1 rounded-lg shadow-xl z-50">
              {results.map(card => (
                <div 
                  key={card.id}
                  onClick={() => { setSelectedCard(card); setResults([]); }}
                  className="p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2 border-b last:border-0"
                >
                  <img src={card.image_url} className="w-8" />
                  <span className="font-bold text-sm">{card.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {selectedCard && (
          <div className="flex items-center gap-4 bg-gray-100 p-2 rounded-lg mb-4 border-2 border-black">
            <img src={selectedCard.image_url} className="w-16" />
            <div>
              <p className="font-black italic uppercase leading-none">{selectedCard.name}</p>
              <button onClick={() => setSelectedCard(null)} className="text-red-500 text-xs underline">Cambiar</button>
            </div>
          </div>
        )}

        <label className="block font-bold mb-1 uppercase text-xs">¿Qué buscas a cambio?</label>
        <textarea 
          className="w-full border-2 border-black p-2 rounded-lg mb-4 h-24"
          placeholder="Ej: Busco a Mewtwo inmersivo o sobres de evento..."
          value={lookingFor}
          onChange={(e) => setLookingFor(e.target.value)}
        />

        <button 
          onClick={handleSubmit}
          disabled={!selectedCard}
          className="w-full bg-blue-600 text-white font-black py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-1"
        >
          PUBLICAR EN EL MERCADO
        </button>
      </div>
    </div>
  );
}
  */