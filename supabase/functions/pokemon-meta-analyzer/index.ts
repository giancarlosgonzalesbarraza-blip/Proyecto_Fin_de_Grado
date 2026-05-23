import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  try {
    const { cardName } = await req.json()
    if (!cardName || cardName.trim() === "") throw new Error("CARD_NAME_REQUIRED")

    const groqApiKey = Deno.env.get('GROQ_API_KEY')
    if (!groqApiKey) throw new Error("GROQ_API_KEY_MISSING")

    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? ''
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    const supabase = createClient(supabaseUrl, supabaseAnonKey)

    // 1. Extraemos todo el pool de cartas de tu base de datos real
    const { data: allCards, error: dbError } = await supabase
      .from('cards_library')
      .select('id, name, type, category, stage, retreat, attacks, weaknesses, effect')

    if (dbError) throw new Error(`DB_ERROR: ${dbError.message}`)
    if (!allCards || allCards.length === 0) throw new Error("DATABASE_EMPTY")

    // 2. Motor RAG local en memoria enfocado en sinergias e items esenciales
    const searchTarget = cardName.toLowerCase().trim()
    const targetCardInDb = allCards.find(c => c.name.toLowerCase().includes(searchTarget))
    const targetType = targetCardInDb?.type || ""

    const matchedCards = allCards
      .map(card => {
        let score = 0
        const currentName = card.name.toLowerCase()
        const currentType = (card.type || "").toLowerCase()

        if (currentName.includes(searchTarget)) score += 100 
        if (card.category === "Supporter" || card.category === "Item") score += 35 
        if (targetType && currentType === targetType.toLowerCase()) score += 25 

        return { ...card, score }
      })
      .filter(card => card.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 50)

    // 3. Serializamos la lista limpia para que Groq entienda las propiedades de cada carta
    const contextCardsList = matchedCards.map(c => 
      `- ID: "${c.id}" | Nombre: "${c.name}" | Tipo: "${c.type || 'N/A'}" | Categoría: "${c.category}" | Stage: "${c.stage || 'N/A'}" | Retreat Cost: ${c.retreat || 0} | Efecto: "${c.effect || 'N/A'}" | Ataques: ${JSON.stringify(c.attacks)}`
    ).join('\n')

    // --- CONSULTA A GROQ ---
    const API_URL = "https://api.groq.com/openai/v1/chat/completions"
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${groqApiKey}`
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        response_format: { type: "json_object" }, 
        temperature: 0.1, 
        messages: [
          {
            role: "system",
            content: `Eres el motor de IA de un Deckbuilder profesional de Pokémon TCG Pocket. Tu trabajo es armar propuestas de mazos estructurando la información en un formato JSON profundamente limpio y mapeable.`
          },
          {
            role: "user",
            content: `CARTA BASE PRINCIPAL: ${cardName}

POOL DE CARTAS DISPONIBLES EN MI BASE DE DATOS:
${contextCardsList}

REGLAS DE CONSTRUCCIÓN DEL MAZO:
1. Diseña exactamente 3 mazos competitivos distintos alrededor de la carta base.
2. Cada mazo debe sumar EXACTAMENTE un total de 20 cartas (contabilizando la propiedad "quantity" de cada elemento).
3. El valor de "quantity" por carta puede ser máximo 2. Está terminantemente prohibido usar x3 o x4.
4. Usa única y exclusivamente las cartas y los IDs exactos de la lista proveída. No inventes datos.

FORMATO DE RESPUESTA:
Devuelve un objeto JSON estructurado exactamente así (conserva la estructura interna de las cartas para mi componente react):
{
  "decks": [
    {
      "name": "Nombre Temático del Mazo",
      "winrate": "XX%",
      "icons": ["p1"],
      "cards": [
        {
          "id": "ID_DE_LA_CARTA",
          "name": "Nombre Exacto",
          "type": "Tipo o null",
          "category": "Categoría",
          "stage": "Stage o null",
          "retreat": 2,
          "quantity": 2,
          "attacks": [],
          "weaknesses": [],
          "effect": "Texto del efecto o null"
        }
      ]
    }
  ]
}`
          }
        ]
      })
    })

    const data = await response.json()
    if (!response.ok) throw new Error(`GROQ_ERROR: ${data.error?.message}`)

    const rawJsonText = data.choices[0].message.content.trim()
    const jsonParsed = JSON.parse(rawJsonText)
    const finalArray = jsonParsed.decks || jsonParsed

    return new Response(JSON.stringify(finalArray), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })

  } catch (error) {
    console.error("Error en Edge Function:", error.message)
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})