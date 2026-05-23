import { useState } from 'react';
import { supabase } from '../../../lib/supabaseClient'; // Ruta verificada

interface AIDeck {
    name: string;
    winrate: string;
    icons: string[];
    cards: string[]; // Lista de las 20 cartas del mazo
}

export const useIAMeta = () => {
    const [loading, setLoading] = useState(false);
    const [decks, setDecks] = useState<AIDeck[]>([]);
    const [selectedAIDeck, setSelectedAIDeck] = useState<AIDeck | null>(null);

    // Función para limpiar todo el estado de la IA
    const clearDecks = () => {
        setDecks([]);
        setSelectedAIDeck(null);
    };

    const getMetaDecks = async (cardName: string) => {
        if (!cardName) return;

        setLoading(true);
        // Limpiamos antes de empezar la nueva búsqueda
        setDecks([]);
        setSelectedAIDeck(null);

        try {
            const { data, error } = await supabase.functions.invoke('pokemon-meta-analyzer', {
                body: { cardName }
            });

            if (error) throw error;

            const formattedData = typeof data === 'string' ? JSON.parse(data) : data;

            // Validamos que lo que llegue sea un array
            setDecks(Array.isArray(formattedData) ? formattedData : []);

        } catch (err) {
            console.error("Error en la petición de IA:", err);
            setDecks([]);
        } finally {
            setLoading(false);
        }
    };

    // El return debe ir al final de useIAMeta, no dentro de getMetaDecks
    return {
        getMetaDecks,
        decks,
        loading,
        selectedAIDeck,
        setSelectedAIDeck,
        clearDecks
    };
};