import { supabase } from '../lib/supabaseClient';

export const syncAllPocketCards = async () => {
  try {
    console.log("Consultando series de TCG Pocket...");
    
    // 1. Obtenemos la lista de todos los sets de la serie Pocket (tcgp)
    const seriesRes = await fetch('https://api.tcgdex.net/v2/en/series/tcgp');
    const seriesData = await seriesRes.json();
    const sets = seriesData.sets; // Esto traerá A1, A1a, A2, B1, B2...

    console.log(`Sets encontrados: ${sets.length}. Iniciando descarga masiva...`);

    for (const setInfo of sets) {
      console.log(`Importando set: ${setInfo.name} (${setInfo.id})...`);
      
      // 2. Pedimos las cartas de ese set específico
      const cardRes = await fetch(`https://api.tcgdex.net/v2/en/sets/${setInfo.id}`);
      const cardData = await cardRes.json();

      // 3. Formateamos
      const formattedCards = cardData.cards.map((card: any) => ({
        id: card.id,
        name: card.name,
        image_url: `${card.image}/high.png`,
        local_set: setInfo.id, // Guardamos a qué set pertenece (A1, B2, etc.)
        type: card.category || "Pokémon" // Intentamos captar si es Trainer o Pokémon
      }));

      // 4. Guardamos en Supabase
      const { error } = await supabase
        .from('cards_library')
        .upsert(formattedCards);

      if (error) console.error(`Error en set ${setInfo.id}:`, error);
    }

    alert("¡Base de datos sincronizada hasta el set B2!");
  } catch (err) {
    console.error("Error global de sincronización:", err);
  }
};