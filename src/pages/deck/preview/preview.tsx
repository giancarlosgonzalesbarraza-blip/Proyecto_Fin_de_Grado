/* preview.tsx */
import React, { useState, useEffect } from 'react';
import { supabase } from '../../../lib/supabaseClient';
import './preview.css';

interface Card {
  id: string;
  name: string;
  image_url: string;
  type?: string;
  category?: string;
  stage?: string;
  retreat?: number;
  attacks?: any[];
  weaknesses?: any[];
  abilities?: any[];
  effect?: string;
}

interface PreviewProps {
  deckId: string;
  deckName: string;
  userId: string;
  // Añadimos estas dos props para que DeckBuilderHTML controle o comparta las funciones si es necesario
  deckCards: { card: Card, count: number }[];
  setDeckCards: React.Dispatch<React.SetStateAction<{ card: Card, count: number }[]>>;
}

export const Preview: React.FC<PreviewProps> = ({ deckId, deckName, userId, deckCards, setDeckCards }) => {
  const [localName, setLocalName] = useState(deckName);
  const [showExchange, setShowExchange] = useState(false);
  const [exchangeText, setExchangeText] = useState('');

  const MAX_TOTAL_CARDS = 20;
  const MAX_COPIES_PER_CARD = 2;
  const currentTotal = deckCards.reduce((sum, item) => sum + item.count, 0);

  useEffect(() => {
    if (showExchange) {
      if (deckCards.length === 0) {
        setExchangeText('');
        return;
      }

      const detailedList = deckCards.map((item, index) => {
        const c = item.card;
        let text = `${c.name} (ID: ${c.id}) x${item.count}\n`;
        if (c.type) text += `Type: ${c.type}\n`;
        if (c.category) text += `Category: ${c.category}\n`;
        if (c.stage) text += `Stage: ${c.stage}\n`;
        if (c.retreat !== undefined && c.retreat !== null) text += `Retreat Cost: ${c.retreat}\n`;

        if (c.abilities && c.abilities.length > 0) {
          c.abilities.forEach(a => { text += `Ability: ${a.name} (${a.effect})\n`; });
        }
        if (c.attacks && c.attacks.length > 0) {
          text += `Attacks:\n`;
          c.attacks.forEach(a => { text += `   - ${a.name}: ${a.damage || 0} dmg${a.effect ? ` (${a.effect})` : ''}\n`; });
        }
        if (c.weaknesses && c.weaknesses.length > 0) {
          const wText = c.weaknesses.map(w => `${w.type} ${w.value}`).join(', ');
          text += `Weakness: ${wText}\n`;
        }
        if (c.effect) text += `Effect: ${c.effect}\n`;

        const isLastCard = index === deckCards.length - 1;
        if (!isLastCard || currentTotal < MAX_TOTAL_CARDS) {
          text += `---\n`;
        }
        return text;
      }).join('\n');

      setExchangeText(detailedList);
    }
  }, [showExchange, deckCards, currentTotal]);

  useEffect(() => {
    let active = true;
    const fetchSavedDeck = async () => {
      if (!userId || !deckId) return;
      const { data, error } = await supabase
        .from('decks')
        .select('cards')
        .eq('id', deckId)
        .maybeSingle();

      if (active && !error && data?.cards) {
        setDeckCards(data.cards || []);
      }
    };
    fetchSavedDeck();
    return () => { active = false; };
  }, [deckId, userId, setDeckCards]);

  const addCard = (newCard: Card) => {
    if (currentTotal >= MAX_TOTAL_CARDS) return;
    setDeckCards(prev => {
      const existingIndex = prev.findIndex(item => item.card.id === newCard.id);
      if (existingIndex !== -1) {
        if (prev[existingIndex].count < MAX_COPIES_PER_CARD) {
          const updated = [...prev];
          updated[existingIndex] = { ...updated[existingIndex], count: updated[existingIndex].count + 1 };
          return updated;
        }
        return prev;
      }
      return [...prev, { card: newCard, count: 1 }];
    });
  };

  const removeCard = (cardId: string) => {
    setDeckCards(prev => {
      const existingIndex = prev.findIndex(item => item.card.id === cardId);
      if (existingIndex === -1) return prev;
      const updated = [...prev];
      if (updated[existingIndex].count > 1) {
        updated[existingIndex] = { ...updated[existingIndex], count: updated[existingIndex].count - 1 };
        return updated;
      }
      return updated.filter(item => item.card.id !== cardId);
    });
  };

  const handleImport = async () => {
    if (!exchangeText.trim()) {
      setDeckCards([]);
      setShowExchange(false);
      return;
    }
    const blocks = exchangeText.split('---');
    const processedDeck: { card: Card, count: number }[] = [];
    let tempTotal = 0;

    for (const block of blocks) {
      if (tempTotal >= MAX_TOTAL_CARDS) break;
      const match = block.match(/^(.+?)\s*\(ID:\s*(.+?)\)\s*x(\d+)/im);
      if (match) {
        const cardId = match[2].trim();
        const requestedCount = parseInt(match[3]);
        const remainingSpace = MAX_TOTAL_CARDS - tempTotal;
        const finalCount = Math.min(requestedCount, MAX_COPIES_PER_CARD, remainingSpace);

        if (finalCount > 0) {
          const { data, error } = await supabase
            .from('cards_library')
            .select('*')
            .eq('id', cardId)
            .maybeSingle();

          if (!error && data) {
            processedDeck.push({ card: data, count: finalCount });
            tempTotal += finalCount;
          }
        }
      }
    }
    setDeckCards(processedDeck);
    setShowExchange(false);
    alert(`Mazo actualizado con éxito (${tempTotal} cartas).`);
  };

  const handleExport = () => {
    if (deckCards.length === 0) return alert("El mazo está vacío");
    navigator.clipboard.writeText(exchangeText);
    alert("Texto del mazo copiado al portapapeles.");
  };

  const saveDeck = async () => {
    if (!userId || !deckId) return;
    const { error } = await supabase.from('decks').upsert({
      id: deckId,
      user_id: userId,
      name: localName,
      cards: deckCards,
      updated_at: new Date().toISOString()
    });
    if (error) alert("Error: " + error.message);
    else alert("¡Mazo guardado correctamente!");
  };

  return (
    <div className="preview-independent-container">
      <div className="preview-header-bar">
        <div className="header-info-editable">
          <input
            type="text"
            className="deck-name-input"
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
          />
          <span className={`preview-counter ${currentTotal === MAX_TOTAL_CARDS ? 'full' : ''}`}>
            {currentTotal} / {MAX_TOTAL_CARDS} Cards
          </span>
        </div>
        <div className="header-btns-group">
          <button className="preview-btn-exchange" onClick={() => setShowExchange(!showExchange)}>
            {showExchange ? 'Cerrar' : 'Importar / Exportar'}
          </button>
          <button className="preview-btn-save" onClick={saveDeck}>Guardar Mazo</button>
        </div>
      </div>

      {showExchange && (
        <div className="preview-exchange-panel">
          <textarea
            value={exchangeText}
            onChange={(e) => setExchangeText(e.target.value)}
            placeholder="Pega aquí tu lista..."
          />
          <div className="exchange-btns">
            <button className="import-confirm-btn" onClick={handleImport}>Sincronizar Cambios</button>
            <button className="export-copy-btn" onClick={handleExport}>Copiar Texto Detallado</button>
          </div>
        </div>
      )}

      <div className="preview-slots-grid">
        {deckCards.map((item) => (
          <div key={item.card.id} className="preview-slot-item is-active">
            <div className="preview-slot-content">
              <div className="preview-slot-left">
                <img src={item.card.image_url} className="preview-mini-img" alt={item.card.name} />
                <div className="preview-slot-qty-bar">
                  <span className="preview-card-qty">x{item.count}</span>
                </div>
              </div>
              <div className="preview-slot-controls">
                <button onClick={() => removeCard(item.card.id)}>-</button>
                <button
                  onClick={() => addCard(item.card)}
                  disabled={currentTotal >= MAX_TOTAL_CARDS || item.count >= MAX_COPIES_PER_CARD}
                >+</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};