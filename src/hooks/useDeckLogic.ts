import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

// Definimos la estructura de la carta para evitar el 'any'
interface Card {
  id: string;
  name: string;
  category: string;
  quantity: number; // Usaremos quantity de forma consistente
  image_url?: string;
}

export function useDeckLogic(userId: string | undefined) {
  const [deckCards, setDeckCards] = useState<Card[]>([]);
  const [deckName, setDeckName] = useState('Nuevo Mazo');

  const addCard = (card: any) => {
    setDeckCards(prev => {
      const existing = prev.find(c => c.id === card.id);
      // Calculamos el total usando 'quantity'
      const totalCards = prev.reduce((acc, c) => acc + c.quantity, 0);

      // REGLA: Máximo 20 cartas
      if (totalCards >= 20) {
        console.warn("Límite de 20 cartas alcanzado");
        return prev;
      }

      if (existing) {
        // REGLA: Máximo 2 copias (excepto Energy)
        if (existing.quantity < 2 || card.category === 'Energy') {
          return prev.map(c => 
            c.id === card.id ? { ...c, quantity: c.quantity + 1 } : c
          );
        }
        return prev;
      }

      // Añadimos la carta nueva con quantity 1
      return [...prev, { ...card, quantity: 1 }];
    });
  };

  const removeCard = (cardId: string) => {
    setDeckCards(prev => prev.map(c => 
      c.id === cardId ? { ...c, quantity: c.quantity - 1 } : c
    ).filter(c => c.quantity > 0));
  };

  const deleteFromDeck = (cardId: string) => {
    setDeckCards(prev => prev.filter(c => c.id !== cardId));
  };

  const saveDeck = async () => {
    if (!userId) {
      alert("Debes estar logueado para guardar el mazo");
      return;
    }

    try {
      const { error } = await supabase
        .from('decks')
        .insert([{ 
          user_id: userId, 
          name: deckName, 
          cards: deckCards // Supabase guardará el JSON del array
        }]);
      
      if (error) throw error;
      alert("¡Mazo guardado con éxito!");
    } catch (error: any) {
      alert("Error al guardar: " + error.message);
    }
  };

  return { 
    deckCards, 
    deckName, 
    setDeckName, 
    addCard, 
    removeCard, 
    deleteFromDeck, 
    saveDeck 
  };
}
/*Averiguar aun como poner 20 cartas maximo por mazo, y 2 copias maximo por carta, pero eso se puede controlar desde el componente que use este hook, 
no es necesario ponerlo aqui.    

         /\_/\
    ____/ o o \
  /~____  =-= /
 (______)__m_m)  ...  X
    */