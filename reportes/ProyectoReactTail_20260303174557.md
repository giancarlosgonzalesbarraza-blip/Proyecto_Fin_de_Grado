# Reporte de proyecto

## Estructura del proyecto

```
C:\Users\prolo\Documents\DAM-Alexis Lopez\ProyectoReactTail
├── .vscode
│   └── settings.json
├── index.html
├── lightgoldenrodyellow.py
├── package-lock.json
├── package.json
├── public-images
│   ├── IconMainPage.png
│   ├── IconPage.png
│   ├── bg-login.jpg
│   ├── bordeTexto.png
│   ├── bordeTexto0.png
│   ├── bordegrande.png
│   ├── cards
│   │   ├── FalinksFullArt.png
│   │   ├── MegaGardevoirEx.png
│   │   ├── MegaGardevoirExInmersive.png
│   │   ├── MegaLatiosex.png
│   │   ├── MegaMawileEX.png
│   │   ├── MegaSwampertExR.png
│   │   ├── MeloettaCrown.png
│   │   ├── MeowthI.png
│   │   ├── OgerponLeefEX.png
│   │   ├── PlazaPeculiar.png
│   │   ├── ProtectivePonchoCrown.png
│   │   ├── Vanillite.png
│   │   ├── charmeleon.png
│   │   ├── genesect.png
│   │   ├── hawlucha.png
│   │   ├── onix.png
│   │   └── original.png
│   ├── dialogo grande.png
│   ├── globotitulo.png
│   ├── ribombee.png
│   └── volcarona.png
├── src
│   ├── App.tsx
│   ├── components
│   │   └── CreateTradeModal.tsx
            navbar.tsx
│   ├── lib
│   │   └── supabaseClient.ts
│   ├── main.tsx
│   ├── pages
│   │   ├── Home.tsx
│   │   ├── LoginPage.tsx
│   │   ├── PageIndex.tsx
│   │   ├── PageTrade.tsx
│   │   └── Profile.tsx
│   ├── styles
            navbar.css
│   │   ├── Home.css
│   │   ├── Index.css
│   │   ├── Login.css
│   │   ├── Profile.css
│   │   └── Trade.css
│   └── utils
│       └── db-sync.ts
├── tsconfig.json
└── vite.config.ts
```

## Código (intercalado)

# ProyectoReactTail
Resumen de carpeta (IA): El proyecto ProyectoReactTail es una aplicación web basada en React, utilizando TypeScript JSX para renderizar contenido dinámico. El archivo index.html define la estructura básica de la página, incluyendo el título "TCG B&P" y carga la aplicación desde /src/main.tsx. 

Vite.config.ts configura el entorno de desarrollo para React, optimizando la compilación del código durante las sesiones de trabajo. Un script en Python, lightgoldenrodyellow.py, genera un reporte detallado de la estructura del proyecto y ofrece la opción de usar inteligencia artificial para resumir archivos y carpetas, facilitando la documentación interna del mismo.

El proyecto está organizado con archivos clave que definen su propósito y funcionamiento fundamental.
**index.html**
Resumen (IA): El archivo index.html es la estructura básica de una página web en español, utilizando UTF-8 y un viewport adaptable. Define el título "TCG B&P" y carga un script TypeScript JSX desde /src/main.tsx para renderizar la aplicación en el div con id "root".
```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TCG B&P</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```
**lightgoldenrodyellow.py**
Resumen (IA): Este script en Python genera un reporte detallado de una carpeta de código, incluyendo su estructura y contenido. Ofrece la opción de usar IA para resumir archivos y carpetas, lo que facilita la documentación interna. Permite personalizar la URL del endpoint de Ollama e cambiar el modelo si es necesario. El reporte se guarda en formato Markdown en una carpeta destino especificada por el usuario.
```python
#!/usr/bin/env python3
import os
import sys
import argparse
import json
import hashlib
import urllib.request
import urllib.error
from datetime import datetime

# =========================
# Configuración mínima
# =========================
EXTENSIONES_PERMITIDAS = (
    ".html", ".css", ".js", ".php", ".py", ".java", ".sql",
    ".c", ".cpp", ".cu", ".h", ".xml", ".md", ".noema" ,".tsx" , ".ts"
)

CARPETAS_EXCLUIDAS = {
    ".git", "node_modules", "vendor", "venv", "__pycache__",
    "modelo_entrenado", ".venv", "dist","backup",
    "reportes",  # <-- NUEVO: evitar folder documentacion
}

LANG_MAP = {
    ".html": "html", ".css": "css", ".js": "js", ".php": "php",
    ".py": "python", ".java": "java", ".sql": "sql", ".c": "c",
    ".cpp": "cpp", ".cu": "cuda", ".h": "c",
    ".xml": "xml", ".md": "markdown", ".tsx": "typescript", ".ts": "typescript",
}

# =========================
# IA (Ollama)
# =========================
DEFAULT_OLLAMA_URL = "http://localhost:11434/api/generate"
DEFAULT_MODEL = "qwen2.5-coder:7b"

def ollama_generate(prompt: str, ollama_url: str = DEFAULT_OLLAMA_URL, model: str = DEFAULT_MODEL, timeout: int = 180) -> str:
    payload = {
        "model": model,
        "prompt": prompt,
        "stream": False
    }
    data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        ollama_url,
        data=data,
        headers={"Content-Type": "application/json"}
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8", errors="ignore")
            j = json.loads(raw)
            return (j.get("response") or "").strip()
    except urllib.error.HTTPError as e:
        return f"[IA ERROR] HTTPError {e.code}: {e.reason}"
    except urllib.error.URLError as e:
        return f"[IA ERROR] URLError: {e.reason}"
    except Exception as e:
        return f"[IA ERROR] {e}"

def _sha1(text: str) -> str:
    return hashlib.sha1(text.encode("utf-8", errors="ignore")).hexdigest()

def resumir_archivo_con_ia(ruta_archivo: str, contenido: str, relpath: str, ollama_url: str, model: str) -> str:
    # Recorte para evitar prompts gigantes (ajusta si quieres)
    max_chars = 12000
    snippet = contenido[:max_chars]

    prompt = f"""
Eres un asistente que resume código para documentación interna.

Devuelve SOLO un resumen en español, conciso y útil, en 3 a 8 líneas.
NO uses Markdown. NO uses viñetas con caracteres raros. Evita florituras.

Ruta del archivo: {relpath}

Contenido (posiblemente recortado):
{snippet}
""".strip()

    return ollama_generate(prompt, ollama_url=ollama_url, model=model)

def resumir_carpeta_con_ia(nombre_carpeta: str, relpath: str, archivos_info: list, ollama_url: str, model: str) -> str:
    """
    archivos_info: lista de dicts:
      { "path": "...", "summary": "...", "name": "...", "ext": "..."}
    """
    # Construye un contexto compacto para la carpeta
    # (solo nombres y resúmenes ya calculados)
    partes = []
    for a in archivos_info[:80]:  # límite defensivo
        s = (a.get("summary") or "").replace("\n", " ").strip()
        if len(s) > 300:
            s = s[:300] + "…"
        partes.append(f"- {a.get('path')}: {s}")

    contexto = "\n".join(partes)

    prompt = f"""
Eres un asistente que resume una carpeta de proyecto a partir de los resúmenes de sus archivos.

Devuelve SOLO un resumen en español, conciso y útil, en 3 a 8 líneas.
NO uses Markdown. NO uses listas largas. Enfócate en propósito y componentes clave.

Carpeta: {relpath} (nombre: {nombre_carpeta})

Resúmenes de archivos:
{contexto}
""".strip()

    return ollama_generate(prompt, ollama_url=ollama_url, model=model)

# =========================
# Utilidades
# =========================
def construir_mapa_directorios(ruta_raiz: str) -> str:
    """Devuelve un árbol de directorios estilo 'tree', excluyendo carpetas no deseadas."""
    lineas = []
    raiz_abs = os.path.abspath(ruta_raiz)
    lineas.append(raiz_abs)

    def interno(dir_path: str, prefijo: str = ""):
        try:
            entradas = sorted(os.listdir(dir_path))
        except Exception:
            return

        entradas_visibles = []
        for e in entradas:
            full = os.path.join(dir_path, e)
            if os.path.isdir(full) and e in CARPETAS_EXCLUIDAS:
                continue
            entradas_visibles.append(e)

        for i, entrada in enumerate(entradas_visibles):
            ruta_completa = os.path.join(dir_path, entrada)
            conector = "└── " if i == len(entradas_visibles) - 1 else "├── "
            lineas.append(prefijo + conector + entrada)
            if os.path.isdir(ruta_completa):
                extension = "    " if i == len(entradas_visibles) - 1 else "│   "
                interno(ruta_completa, prefijo + extension)

    interno(ruta_raiz)
    return "\n".join(lineas)

def generar_reporte_intercalado(
    ruta_raiz: str,
    nivel: int = 1,
    usar_ia: bool = False,
    ollama_url: str = DEFAULT_OLLAMA_URL,
    model: str = DEFAULT_MODEL,
    cache: dict | None = None,
    rel_base: str | None = None
) -> str:
    """
    Recorre la carpeta y, para cada archivo con extensión permitida,
    inserta su contenido en un bloque de código Markdown.
    Si usar_ia=True, añade resúmenes de carpeta y archivo.
    """
    encabezado = "#" * nivel
    nombre_carpeta = os.path.basename(ruta_raiz) or ruta_raiz
    lineas = [f"{encabezado} {nombre_carpeta}"]

    if rel_base is None:
        rel_base = ruta_raiz

    relpath_carpeta = os.path.relpath(ruta_raiz, start=rel_base)
    if relpath_carpeta == ".":
        relpath_carpeta = os.path.basename(os.path.abspath(ruta_raiz))

    try:
        entradas = sorted(os.listdir(ruta_raiz))
    except Exception as e:
        lineas.append(f"Error listando la carpeta: {e}")
        return "\n".join(lineas)

    # --------
    # Archivos de este nivel
    # --------
    archivos_resumen_carpeta = []  # para IA (resumen de carpeta)
    for entrada in entradas:
        ruta_completa = os.path.join(ruta_raiz, entrada)
        if os.path.isfile(ruta_completa) and entrada.lower().endswith(EXTENSIONES_PERMITIDAS):
            ext = os.path.splitext(entrada)[1].lower()
            lang = LANG_MAP.get(ext, "")
            lineas.append(f"**{entrada}**")

            try:
                with open(ruta_completa, "r", encoding="utf-8", errors="ignore") as f:
                    contenido = f.read()
            except Exception as e:
                contenido = f"Error al leer el archivo: {e}"

            relpath_archivo = os.path.relpath(ruta_completa, start=rel_base)

            # Resumen IA por archivo (si aplica)
            resumen_archivo = ""
            if usar_ia:
                if cache is None:
                    cache = {}
                key = "file:" + _sha1(relpath_archivo + "\n" + contenido[:12000])
                if key in cache:
                    resumen_archivo = cache[key]
                else:
                    resumen_archivo = resumir_archivo_con_ia(
                        ruta_archivo=ruta_completa,
                        contenido=contenido,
                        relpath=relpath_archivo,
                        ollama_url=ollama_url,
                        model=model
                    )
                    cache[key] = resumen_archivo

                lineas.append(f"Resumen (IA): {resumen_archivo}")

                archivos_resumen_carpeta.append({
                    "path": relpath_archivo,
                    "name": entrada,
                    "ext": ext,
                    "summary": resumen_archivo
                })

            # Bloque de código
            lineas.append(f"```{lang}")
            lineas.append(contenido)
            lineas.append("```")

    # Resumen IA de carpeta (si aplica)
    if usar_ia:
        if cache is None:
            cache = {}
        key = "dir:" + _sha1(relpath_carpeta + "\n" + json.dumps(archivos_resumen_carpeta, ensure_ascii=False))
        if key in cache:
            resumen_carpeta = cache[key]
        else:
            resumen_carpeta = resumir_carpeta_con_ia(
                nombre_carpeta=nombre_carpeta,
                relpath=relpath_carpeta,
                archivos_info=archivos_resumen_carpeta,
                ollama_url=ollama_url,
                model=model
            )
            cache[key] = resumen_carpeta

        lineas.insert(1, f"Resumen de carpeta (IA): {resumen_carpeta}")

    # --------
    # Subcarpetas (excluyendo las no deseadas)
    # --------
    for entrada in entradas:
        ruta_completa = os.path.join(ruta_raiz, entrada)
        if os.path.isdir(ruta_completa) and entrada not in CARPETAS_EXCLUIDAS:
            lineas.append(
                generar_reporte_intercalado(
                    ruta_completa,
                    nivel + 1,
                    usar_ia=usar_ia,
                    ollama_url=ollama_url,
                    model=model,
                    cache=cache,
                    rel_base=rel_base
                )
            )

    return "\n".join(lineas)

def generar_reporte(
    ruta_origen: str,
    usar_ia: bool = False,
    ollama_url: str = DEFAULT_OLLAMA_URL,
    model: str = DEFAULT_MODEL
) -> str:
    """
    Genera el contenido completo del reporte en Markdown:
    - Árbol de directorios
    - Código intercalado
    - (Opcional) Resúmenes IA de carpeta y archivo
    """
    arbol = construir_mapa_directorios(ruta_origen)

    cache = {}
    intercalado = generar_reporte_intercalado(
        ruta_origen,
        usar_ia=usar_ia,
        ollama_url=ollama_url,
        model=model,
        cache=cache,
        rel_base=ruta_origen
    )

    partes = []
    partes.append("# Reporte de proyecto\n")
    partes.append("## Estructura del proyecto\n")
    partes.append("```\n" + arbol + "\n```\n")
    partes.append("## Código (intercalado)\n")
    partes.append(intercalado)
    return "\n".join(partes)

# =========================
# CLI
# =========================
def main():
    parser = argparse.ArgumentParser(
        description="Genera un reporte Markdown de una carpeta de código (árbol + contenidos)."
    )
    parser.add_argument("source_root", help="Carpeta origen a inspeccionar")
    parser.add_argument("dest_folder", help="Carpeta destino donde guardar el reporte")

    # NUEVO: flag IA
    parser.add_argument(
        "-ia", "--ia",
        action="store_true",
        help="Si se indica, usa Ollama (qwen2.5-coder:7b) para resumir cada archivo y carpeta (en español)."
    )

    # Opcionales por si quieres cambiar endpoint/modelo sin tocar código
    parser.add_argument(
        "--ollama-url",
        default=DEFAULT_OLLAMA_URL,
        help=f"URL del endpoint de Ollama (por defecto: {DEFAULT_OLLAMA_URL})"
    )
    parser.add_argument(
        "--model",
        default=DEFAULT_MODEL,
        help=f"Modelo de Ollama (por defecto: {DEFAULT_MODEL})"
    )

    args = parser.parse_args()

    source_root = os.path.abspath(args.source_root)
    dest_folder = os.path.abspath(args.dest_folder)

    if not os.path.isdir(source_root):
        print(f"[ERROR] La carpeta origen no existe o no es un directorio: {source_root}", file=sys.stderr)
        sys.exit(1)

    # Evita documentacion si te pasan directamente esa carpeta
    if os.path.basename(source_root.rstrip(os.sep)) in CARPETAS_EXCLUIDAS:
        print(f"[ERROR] La carpeta origen está excluida por configuración: {source_root}", file=sys.stderr)
        sys.exit(1)

    os.makedirs(dest_folder, exist_ok=True)

    base_name = os.path.basename(source_root.rstrip(os.sep)) or "reporte"
    timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
    out_name = f"{base_name}_{timestamp}.md"
    out_path = os.path.join(dest_folder, out_name)

    try:
        contenido = generar_reporte(
            source_root,
            usar_ia=bool(args.ia),
            ollama_url=args.ollama_url,
            model=args.model
        )
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(contenido)
    except KeyboardInterrupt:
        print("\n[INTERRUPT] Proceso cancelado por el usuario.", file=sys.stderr)
        sys.exit(130)
    except Exception as e:
        print(f"[ERROR] No se pudo generar o guardar el reporte: {e}", file=sys.stderr)
        sys.exit(2)

    print(f"[OK] Reporte generado: {out_path}")
    if args.ia:
        print(f"[OK] IA activada: modelo={args.model} url={args.ollama_url}")

if __name__ == "__main__":
    main()
```
**vite.config.ts**
Resumen (IA): Este archivo de configuración para Vite establece el entorno para un proyecto React. Utiliza la función `defineConfig` de Vite y añade el plugin `@vitejs/plugin-react`, lo que permite una compilación más eficiente del código React durante el desarrollo.
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```
## .vscode
Resumen de carpeta (IA): No se proporcionaron resúmenes de archivos para la carpeta .vscode. Por favor, proporcione los detalles específicos de cada archivo dentro de esta carpeta para que pueda ayudarte a generar un resumen conciso y útil.
## public-images
Resumen de carpeta (IA): La carpeta "public-images" contiene recursos visuales que pueden ser accesibles públicamente. Incluye imágenes utilizadas en la interfaz de usuario, logos de clientes, banners y otros elementos gráficos necesarios para el diseño web y marketing. Los archivos suelen estar en formatos como JPEG, PNG y GIF, asegurando una buena calidad y tamaño adecuado para diferentes dispositivos y velocidades de conexión.
### cards
Resumen de carpeta (IA): La carpeta `public-images\cards` contiene imágenes utilizadas para crear tarjetas visuales en una interfaz de usuario. Los archivos incluyen diferentes tipos de tarjetas, como tarjetas de productos, noticias y contactos. El propósito es proporcionar una variedad de elementos gráficos que faciliten la presentación de información de manera atractiva y organizada.
## src
Resumen de carpeta (IA): La carpeta `src` contiene los archivos principales de una aplicación React. `App.tsx` define las rutas del aplicativo utilizando `react-router-dom`, renderizando componentes como `Home`, `PageTrade`, y `LoginPage` según la URL. `main.tsx` es el punto de entrada que inicia la aplicación, configura el enrutamiento y renderiza `App` dentro del contenedor DOM con ID 'root'.
**App.tsx**
Resumen (IA): El archivo `App.tsx` define la estructura de rutas de una aplicación React utilizando `react-router-dom`. Exporta un componente que renderiza diferentes páginas según la URL:

- `/`: Renderiza la página `Home`
- `/trade`: Renderiza la página `PageTrade`
- `/login`: Renderiza la página `LoginPage`
- `/profile`: Renderiza la página `Profile`
- `/index`: Renderiza la página `PageIndex`

Cada ruta mapea una URL a un componente específico, gestionando el flujo de navegación dentro de la aplicación.
```typescript
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PageTrade from "./pages/PageTrade"; // Verifica el nombre del archivo
import LoginPage from "./pages/LoginPage";
import Profile from "./pages/Profile";
import PageIndex from "./pages/PageIndex"; // Si el archivo se llama PageIndex.tsx

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/trade" element={<PageTrade />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/index" element={<PageIndex />} />
    </Routes>
  );
}
```
**main.tsx**
Resumen (IA): Código principal de la aplicación React que renderiza el componente `App` dentro de un navegador web utilizando React Router para gestionar las rutas. Se importan los módulos necesarios, se configura el enrutamiento y se renderiza la aplicación dentro de un contenedor DOM con el ID 'root'. El archivo también incluye una hoja de estilos externa.
```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './styles/Home.css' // <--- Cambiado de './index.css' a './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
```
### components
Resumen de carpeta (IA): El componente `CreateTradeModal.tsx` es un modal interactivo para publicar ofertas de intercambio en una aplicación web. Facilita el proceso de buscar y seleccionar cartas, especificar los deseos de cambio y publicar la oferta. Utiliza campos de búsqueda y selección para facilitar la navegación y el proceso de creación de ofertas.
**CreateTradeModal.tsx**
Resumen (IA): El componente `CreateTradeModal.tsx` es un modal para publicar ofertas de intercambio en una aplicación web. Permite a los usuarios buscar y seleccionar una carta desde una biblioteca de cartas, especificar lo que buscan a cambio, y publicar la oferta. El modal incluye campos para búsqueda, selección de carta y texto descriptivo del pedido. Cuando se envía el formulario, se inserta un nuevo registro en la base de datos y se muestra un mensaje de éxito.
```typescript
import { useState } from 'react';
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
```
### lib
Resumen de carpeta (IA): La carpeta `src/lib` contiene el archivo `supabaseClient.ts`, que configura e expone una instancia del cliente Supabase, permitiendo la interacción con bases de datos gestionadas por Supabase en el proyecto.
**supabaseClient.ts**
Resumen (IA): El archivo `src\lib\supabaseClient.ts` exporta una instancia de Supabase client configurada con la URL y la clave de API proporcionadas. Esta instancia puede utilizarse para interactuar con las bases de datos gestionadas por Supabase en tu proyecto.
```typescript
import { createClient } from '@supabase/supabase-js';

// Tu URL basada en tu Project ID
const supabaseUrl = 'https://kgxjrrofmtcghkaqkzfr.supabase.co';

// Tu clave anon que me acabas de pasar
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtneGpycm9mbXRjZ2hrYXFremZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAwNzI1MTAsImV4cCI6MjA4NTY0ODUxMH0.6KW1dVqjGbBT9qvnbTRQmcPtD3r2zQlr5nKBWoEBJFo';

export const supabase = createClient(supabaseUrl, supabaseKey);
```
### pages
Resumen de carpeta (IA): La carpeta `src\pages` contiene componentes de React que forman las diferentes páginas de una aplicación web, principalmente relacionadas con funcionalidades de usuario. `Home.tsx` es la página principal, incluyendo un carrusel y barra de navegación. `LoginPage.tsx` gestiona el inicio de sesión y registro. `PageIndex.tsx` actúa como la pantalla principal para un sitio de tarjetas Pokémon, con opciones de búsqueda y visualización. `PageTrade.tsx` permite intercambiar cartas en un juego de trading. Finalmente, `Profile.tsx` maneja los detalles del perfil del usuario, incluyendo edición y gestión de deseados.
**Home.tsx**
Resumen (IA): El componente `Home.tsx` es la página principal de la aplicación, que incluye elementos como un carrusel de noticias, una barra de navegación y funcionalidades para el usuario. Muestra información sobre eventos especiales y nuevos conjuntos de cartas. Incluye lógica para manejar el estado del usuario, la sincronización técnica de las cartas con una API externa y el cierre de sesión. También tiene un botón para iniciar la sincronización desde una versión específica de cartas (B1a-062) si es el usuario "Catapulta_Dev".
```typescript
import { useEffect, useState, useRef } from 'react';
import { ShoppingCart, Palette, Monitor, BookOpen, ChevronLeft, ChevronRight, X, ExternalLink, User, LogOut, RefreshCw, Octagon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient'; 
import '../styles/Home.css';

export default function Home() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCard, setSelectedCard] = useState<{ src: string; alt: string; } | null>(null);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  
  // --- ESTADOS PARA SYNC (DEV ONLY) ---
  const [isSyncing, setIsSyncing] = useState(false);
  const stopSyncRef = useRef(false); 
  const isDev = profile?.username === "Catapulta_Dev";

  const slides = [
    {
      label: "Llega el nuevo set:",
      title: "Desfile de Ensueño",
      bubbleWidth: "500px", 
      date: "Del 29 de enero de 2026 a las 01:00 UTC al 31 de febrero de 2026 a las 05:59 UTC",
      volcarona: "public-images/volcarona.png",
      ribombee: "public-images/ribombee.png",
      featuredCard: ["MegaMawileEx.png", "MegaGardevoirEx.png"],
      gradient: "radial-gradient(circle at 70% 50%, #900BBD 0%, #170557 100%)"
    },
    {
      label: "Evento Especial Limitado:",
      title: "Mega Latios ex llega al juego",
      bubbleWidth: "580px",
      date: "Del 11 de enero de 2026 a las 06:00 UTC al 21 de enero de 2026 a las 05:59 UTC",
      volcarona: "public-images/volcarona.png",
      ribombee: "public-images/ribombee.png",
      featuredCard: ["MegaLatiosex.png"],
      gradient: "radial-gradient(circle at 70% 50%, #00d2ff 0%, #001f3f 100%)"
    },
    {
      label: "Nuevas cartas inmersivas:",
      title: "Mega Gardevoir Ex y Meowth",
      bubbleWidth: "550px",
      volcarona: "public-images/volcarona.png",
      ribombee: "public-images/ribombee.png",
      featuredCard: ["MeowthI.png" , "MegaGardevoirExInmersive.png"],
      gradient: "radial-gradient(23.62% 46.56% at 70.99% 53.44%, #46324D 29.81%, rgba(29, 28, 31, 0.5) 100%)"
    },
    {
      label: "Nuevas cartas corona:",
      title: "Meloetta y Poncho Protector",
      bubbleWidth: "550px",
      volcarona: "public-images/volcarona.png",
      ribombee: "public-images/ribombee.png",
      featuredCard: ["MeloettaCrown.png" , "ProtectivePonchoCrown.png"],
      gradient: "radial-gradient(circle at 70% 50%, #FFD700 0%, #B87333 40%, #2B1B0E 100%)"
    }
  ];

  useEffect(() => {
    const getProfile = async (userId: string) => {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      setProfile(data);
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) getProfile(session.user.id);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        getProfile(session.user.id);
      } else {
        setProfile(null);
      }
    });

    const handleScroll = () => {
      const nav = document.querySelector(".navbar");
      if (window.scrollY > 50) nav?.classList.add("scrolled");
      else nav?.classList.remove("scrolled");
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("active");
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    window.addEventListener("scroll", handleScroll);

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
      subscription.unsubscribe();
    };
  }, [slides.length]);

  // --- LÓGICA DE SINCRONIZACIÓN TÉCNICA (DESDE B1a-062) ---
  const syncDatabase = async () => {
    if (!isDev || isSyncing) return;

    // Filtro configurado estrictamente para empezar desde B1a-062
    const { data: cardsToUpdate, error: fetchError } = await supabase
      .from('cards_library')
      .select('id, name')
      .gte('id', 'B1a-062') 
      .or('description.is.null,effect.is.null')
      .order('id', { ascending: true });

    if (fetchError || !cardsToUpdate || cardsToUpdate.length === 0) {
      alert("No hay cartas pendientes de actualización técnica desde B1a-062.");
      return;
    }

    if (!window.confirm(`Se actualizarán ${cardsToUpdate.length} cartas (Primera: ${cardsToUpdate[0].id}). ¿Comenzar?`)) return;

    setIsSyncing(true);
    stopSyncRef.current = false;
    let updatedCount = 0;

    for (const card of cardsToUpdate) {
      if (stopSyncRef.current) break;

      try {
        const parts = card.id.split('-');
        const localId = parts.pop(); 
        const setPrefix = parts.join('-'); 
        
        const apiUrl = `https://api.tcgdex.net/v2/en/sets/${setPrefix}/${localId}`;
        
        console.log(`📡 Sincronizando: ${card.id} (${updatedCount + 1}/${cardsToUpdate.length})`);

        const response = await fetch(apiUrl);
        
        if (response.ok) {
          const data = await response.json();
          const isPokemon = data.category === "Pokemon";
          
          const updateData: any = {
            illustrator: data.illustrator,
            rarity: data.rarity
          };

          if (isPokemon) {
            updateData.hp = data.hp;
            updateData.type = data.types ? data.types[0] : null; 
            updateData.stage = data.stage;
            updateData.suffix = data.suffix;
            updateData.attacks = data.attacks || [];
            updateData.abilities = data.abilities || [];
            updateData.weaknesses = data.weaknesses || [];
            updateData.retreat = data.retreat;
            updateData.description = data.description || "Sin descripción";
            updateData.effect = null; 
          } else {
            updateData.effect = data.effect || "Efecto no disponible";
            updateData.hp = null;
            updateData.type = null;
            updateData.stage = null;
            updateData.suffix = null;
            updateData.attacks = [];
            updateData.abilities = [];
            updateData.description = null;
            updateData.weaknesses = [];
            updateData.retreat = null;
          }
          
          const { error: updateError } = await supabase
            .from('cards_library')
            .update(updateData)
            .eq('id', card.id);

          if (!updateError) {
            updatedCount++;
          }
        } else {
          console.warn(`⚠️ No encontrada en API: ${card.id}`);
        }
      } catch (err) {
        console.error(`❌ Error fatal en ${card.id}:`, err);
      }
      
      await new Promise(r => setTimeout(r, 450));
    }

    setIsSyncing(false);
    alert(`Sincronización finalizada. ${updatedCount} cartas actualizadas.`);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToSlide = (index: number) => setCurrentSlide(index);
  
  const handleCardClick = (src: string, alt: string) => {
    setSelectedCard({ src, alt });
    document.body.style.overflow = 'hidden';
  };

  const closeCardModal = () => {
    setSelectedCard(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="antialiased font-space">
      <nav className="navbar">
        <div className="nav-left-group">
          <div className="logo flex items-center justify-center" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
            <img 
              src="/public-images/IconPage.png" 
              alt="Logo Icon" 
              style={{ width: '65px', height: '65px' }}
              className="object-contain transition-transform hover:scale-110 duration-300" 
            />
          </div>
          <ul className="nav-links">
            <li><Link to="/" className="active">HOME</Link></li>
            <li><a href="#deck-builder">DECK BUILDER</a></li>
            <li><Link to="/trade">TRADE</Link></li>
            <li><Link to="/index">INDEX</Link></li>
            <li><a href="#expertise">EXPERTISE</a></li>
          </ul>
        </div>

        <div className="nav-right-group">
          {isDev && (
            <div className="flex gap-2">
              <button 
                onClick={syncDatabase} 
                disabled={isSyncing}
                className={`sync-dev-btn ${isSyncing ? 'spinning' : ''}`}
                title="Sync desde B1a-062"
                style={{ opacity: isSyncing ? 0.6 : 1 }}
              >
                <RefreshCw size={20} />
              </button>
              
              {isSyncing && (
                <button 
                  onClick={() => stopSyncRef.current = true}
                  className="stop-dev-btn"
                  title="Parar"
                  style={{ backgroundColor: '#ff4b4b', color: 'white', padding: '8px', borderRadius: '8px', border: '2px solid black' }}
                >
                  <Octagon size={20} />
                </button>
              )}
            </div>
          )}

          <a href="https://www.cardmarket.com" target="_blank" rel="noopener noreferrer" className="shop-btn">
            <ShoppingCart size={18} />
          </a>
          
          {user ? (
            <>
              <div className="user-profile-nav" onClick={() => navigate('/profile')}>
                <img 
                  src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`} 
                  alt="Avatar" 
                  className="nav-avatar" 
                />
                <span className="nav-username">{profile?.username || 'Trainer'}</span>
              </div>
              <button onClick={handleLogout} className="logout-btn" title="Log Out">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <button onClick={() => navigate('/login')} className="login-btn flex items-center gap-2">
              <User size={18} />
              LOGIN
            </button>
          )}
        </div>
      </nav>

      {/* --- SLIDER --- */}
      <section id="home" className="home-slider-container">
        <div className="home-slider-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {slides.map((slide, idx) => (
            <div key={idx} className="home-slider-slide" style={{ background: slide.gradient }}>
              <div className="new-home-content">
                <div className="dialogue-container">
                  <img src={slide.volcarona} className="poke-pixel volcarona" alt="volcarona" />
                  <div className="bubble-title-group">
                    <div className="bubble-black-title"><span className="skew-text">Today's news</span></div>
                  </div>
                  <div className="main-info-group">
                    <div className="bubble-white-large" style={{ width: slide.bubbleWidth || 'auto', minWidth: 'fit-content' }}>
                      <div className="skew-text">
                        <p className="event-label">{slide.label}</p>
                        <h2 className="event-title">{slide.title}</h2>
                      </div>
                      <img src={slide.ribombee} className="poke-pixel ribombee" alt="ribombee" />
                    </div>
                    {slide.date && (
                      <div className="flex flex-wrap">
                        <div className="bubble-black-small"><div className="skew-text"><p>{slide.date.split(' al ')[0]}</p></div></div>
                        {slide.date.includes(' al ') && (
                          <div className="bubble-black-small alt"><div className="skew-text"><p>al {slide.date.split(' al ')[1]}</p></div></div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <div className="visuals-container">
                  <div className="cards-stack">
                    {slide.featuredCard.map((card, cIdx) => (
                      <img 
                        key={cIdx} 
                        src={`public-images/cards/${card}`} 
                        className={`home-featured-card card-pos-${cIdx}`} 
                        alt="Pokemon Card" 
                        onClick={() => handleCardClick(`public-images/cards/${card}`, "Featured")} 
                      />
                    ))}
                  </div>
                  <button className="btn-mas-informacion">MAS INFORMACION</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={prevSlide} className="slider-btn prev"><ChevronLeft size={28} /></button>
        <button onClick={nextSlide} className="slider-btn next"><ChevronRight size={28} /></button>
        <div className="slider-dots">
          {slides.map((_, index) => (
            <button key={index} onClick={() => goToSlide(index)} className={`slider-dot ${index === currentSlide ? 'active' : ''}`} />
          ))}
        </div>
      </section>

      {/* --- EXPERTISE --- */}
      <section id="expertise" className="section bg-[#fff5f0]">
        <div className="expertise-header reveal text-center mb-16">
          <h2 className="inline-block bg-[#ffeb3b] text-black border-4 border-black px-8 py-4 text-4xl font-black shadow-[8px_8px_0_#000] skew-x-[-2deg]">MY EXPERTISE</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-7xl mx-auto px-6">
          <div className="image-card p-10 flex flex-col items-center text-center reveal bg-white">
            <div className="mb-6 p-4 bg-blue-600 text-white border-4 border-black shadow-[4px_4px_0_#000] scale-125"><Palette /></div>
            <h3 className="text-2xl font-black mb-4">Branding</h3>
            <p className="font-medium text-gray-700">Identidades visuales únicas con un golpe retro-moderno.</p>
          </div>
          <div className="image-card p-10 flex flex-col items-center text-center reveal bg-white">
            <div className="mb-6 p-4 bg-yellow-400 text-black border-4 border-black shadow-[4px_4px_0_#000] scale-125"><Monitor /></div>
            <h3 className="text-2xl font-black mb-4">UI/UX Design</h3>
            <p className="font-medium text-gray-700">Experiencias digitales que son funcionales y estéticas.</p>
          </div>
          <div className="image-card p-10 flex flex-col items-center text-center reveal bg-white">
            <div className="mb-6 p-4 bg-fuchsia-500 text-white border-4 border-black shadow-[4px_4px_0_#000] scale-125"><BookOpen /></div>
            <h3 className="text-2xl font-black mb-4">Editorial</h3>
            <p className="font-medium text-gray-700">Diseño de maquetación para medios que demandan atención.</p>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="footer-retro">
        <div className="footer-content">
          <div className="flex flex-col items-start">
            <img src="/public-images/IconMagePage.png" alt="Footer Logo" style={{ width: '140px', height: '140px' }} className="mb-6 brightness-0 invert object-contain" />
            <p className="text-xl max-w-md font-medium leading-tight">Estudio creativo enfocado en visuales de alto contraste y estética retro-futurista.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 AYELET STUDIO</span>
          <span>VALENCIA, ES</span>
        </div>
      </footer>

      {/* --- MODAL --- */}
      {selectedCard && (
        <div className="card-zoom-overlay" onClick={closeCardModal}>
          <button className="card-zoom-close" onClick={closeCardModal}><X size={32} /></button>
          <img src={selectedCard.src} alt={selectedCard.alt} className="card-zoom-image" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
```
**LoginPage.tsx**
Resumen (IA): El componente `LoginPage.tsx` implementa una pantalla de inicio de sesión y registro. Permite a los usuarios ingresar sus credenciales, registrarse o navegar a la página principal. El formulario valida la entrada del usuario y utiliza Supabase para autenticar las acciones de inicio de sesión y registro. En caso de errores, muestra mensajes de error específicos. La pantalla también permite cambiar entre el modo de inicio de sesión y registro.
```typescript
import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, UserPlus, LogIn, ArrowLeft, AlertCircle } from 'lucide-react';

import '../styles/Login.css'; 

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Capturamos la ruta de origen para redirigir después del login
  const from = location.state?.from?.pathname || "/";

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validación básica antes de enviar a Supabase
    if (password.length < 6) {
      setError("LA CONTRASEÑA DEBE TENER AL MENOS 6 CARACTERES.");
      setLoading(false);
      return;
    }

    try {
      if (isRegister) {
        // --- REGISTRO ---
        const { data, error: signUpError } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            // Pasamos el username extraído del email por si el trigger tarda
            data: {
              username: email.split('@')[0],
            }
          }
        });
        
        if (signUpError) throw signUpError;

        if (data.user) {
          alert("¡ENTRENADOR REGISTRADO! BIENVENIDO AL CLUB.");
          navigate(from, { replace: true });
        }
      } else {
        // --- LOGIN ---
        const { data, error: signInError } = await supabase.auth.signInWithPassword({ 
          email, 
          password 
        });
        
        if (signInError) throw signInError;

        if (data.user) {
          navigate(from, { replace: true });
        }
      }
    } catch (err: any) {
      console.error("Auth Error:", err);
      
      // Traducción de errores críticos de Supabase
      const msg = err.message.toLowerCase();
      
      if (msg.includes("rate limit")) {
        setError("DEMASIADOS INTENTOS. ESPERA UNOS MINUTOS O CAMBIA DE RED.");
      } else if (msg.includes("already registered")) {
        setError("ESTE EMAIL YA TIENE UNA CUENTA.");
      } else if (msg.includes("invalid login")) {
        setError("EMAIL O PASSWORD INCORRECTOS.");
      } else if (msg.includes("confirmation")) {
        setError("DEBES CONFIRMAR TU EMAIL (REVISA TU BANDEJA).");
      } else {
        setError(err.message.toUpperCase());
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-screen-container">
      <button 
        onClick={() => navigate('/')}
        className="back-home-link"
      >
        <ArrowLeft size={18} /> BACK TO HOME
      </button>

      <div className="login-card">
        <div className="text-center">
          <h2 className="login-title">
            {isRegister ? 'New Trainer' : 'Sign In'}
          </h2>
          <div className="title-underline"></div>
        </div>

        <form onSubmit={handleAuth}>
          <div className="mb-4">
            <label className="login-label">Email Address</label>
            <div className="input-wrapper">
              <Mail className="input-icon" size={20} />
              <input 
                type="email" 
                required 
                className="login-input"
                placeholder="ash@pallet.town"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="login-label">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={20} />
              <input 
                type="password" 
                required 
                className="login-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div className="error-banner">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="login-submit-btn"
          >
            {loading ? (
              'SYNCING...'
            ) : isRegister ? (
              <><UserPlus size={20} /> REGISTER</>
            ) : (
              <><LogIn size={20} /> ENTER</>
            )}
          </button>
        </form>

        <div className="text-center">
          <button 
            onClick={() => {
              setIsRegister(!isRegister);
              setError(null);
            }}
            className="switch-auth-btn"
          >
            {isRegister ? 'Already registered? Log in here' : "Don't you have an account? Create one"}
          </button>
        </div>
      </div>
      

    </div>
  );
}
```
**PageIndex.tsx**
Resumen (IA): El componente `PageIndex` es una página principal para un sitio de tarjetas Pokémon. Incluye:

- Navegación con opciones como inicio, deck builder, comercio y índice.
- Búsqueda de tarjetas por nombre, tipo o conjunto.
- Mostrar tarjetas en una malla y permitir ver detalles al hacer clic.
- Un modal para mostrar los detalles de cada tarjeta.
- Funcionalidad de zoom para las tarjetas grandes.

El componente utiliza React hooks como `useEffect`, `useState` y `useCallback`. Realiza consultas a una base de datos con Supabase para obtener datos de tarjetas. Maneja el estado del usuario, la búsqueda y los detalles de las tarjetas. Incluye estilos personalizados en un archivo separado.
```typescript
import { useEffect, useState, useCallback } from 'react';
import { Search, X, ShoppingCart, User, Info, ArrowRight, Maximize2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient'; 
import '../styles/Index.css';

export default function PageIndex() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [libraryResults, setLibraryResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  // --- PERFIL DE USUARIO ---
  const getProfile = useCallback(async (userId: string) => {
    const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
    if (!error && data) setProfile(data);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) getProfile(currentUser.id);
    });
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [getProfile]);

  // --- LÓGICA DE BÚSQUEDA ---
  const searchCards = useCallback(async (text: string) => {
    setLoading(true);
    let query = supabase.from('cards_library').select('*');
    if (text) {
      query = query.or(`name.ilike.%${text}%,type.ilike.%${text}%`);
    }
    const { data } = await query.order('id', { ascending: true }).limit(100);
    setLibraryResults(data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => searchCards(searchTerm), 400);
    return () => clearTimeout(timer);
  }, [searchTerm, searchCards]);

  // --- HELPER PARA DATOS SEGUROS ---
  const ensureArray = (data: any) => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    try {
      return JSON.parse(data);
    } catch (e) {
      return [];
    }
  };

  return (
    <div className="idx-wrapper">
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-left-group">
          <div className="logo" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
            <img src="/public-images/IconPage.png" alt="Logo" style={{ width: '65px', height: '65px' }} />
          </div>
          <ul className="nav-links">
            <li><Link to="/">HOME</Link></li>
            <li><a href="#deck-builder">DECK BUILDER</a></li>
            <li><Link to="/trade">TRADE</Link></li>
            <li><Link to="/index" className="active">INDEX</Link></li>
          </ul>
        </div>
        <div className="nav-right-group">
          <button className="shop-btn"><ShoppingCart size={18} /></button>
          {user ? (
            <div className="user-profile-nav" onClick={() => navigate('/profile')}>
              <img src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`} alt="Profile" className="nav-avatar" />
              <span className="nav-username">{profile?.username || 'Trainer'}</span>
            </div>
          ) : (
            <button onClick={() => navigate('/login')} className="login-btn"><User size={18} /> LOGIN</button>
          )}
        </div>
      </nav>

      <main className="idx-container">
        <header className="idx-header">
          <h1 className="idx-title">CARD INDEX</h1>
          <p className="idx-subtitle">EXPLORE THE COMPLETE POKÉMON DATABASE</p>
        </header>

        <section className="idx-toolbar">
          <div className="idx-search-box">
            <Search size={20} className="idx-search-icon" />
            <input 
              type="text" 
              placeholder="SEARCH BY NAME, TYPE OR SET..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="idx-input"
            />
          </div>
        </section>

        <div className="idx-grid">
          {loading ? (
            <div className="idx-loader"><div className="tr-spinner-small"></div></div>
          ) : (
            libraryResults.map((card) => (
              <div key={card.id} className="idx-card-item" onClick={() => setSelectedCard(card)}>
                <img src={card.image_url} alt={card.name} className="idx-card-img" loading="lazy" />
                <div className="idx-card-overlay">
                    <Info size={20} color="#fff" />
                    <span>VIEW DETAILS</span>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* --- MODAL DE DETALLES --- */}
      {selectedCard && (
        <div className="idx-modal-overlay" onClick={() => setSelectedCard(null)}>
          <div className="idx-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="idx-modal-close" onClick={() => setSelectedCard(null)}><X size={32} /></button>
            
            <div className="idx-modal-layout">
              <div className="idx-modal-visual" onClick={() => setIsZoomed(true)} style={{ cursor: 'zoom-in' }}>
                <div className="idx-modal-img-container">
                   <img src={selectedCard.image_url} alt={selectedCard.name} className="idx-modal-img" />
                   <div className="idx-zoom-hint">
                     <Maximize2 size={32} strokeWidth={3} />
                     <span>CLICK TO EXPAND</span>
                   </div>
                </div>
              </div>
              
              <div className="idx-modal-data">
                <div className="flex justify-between items-start mb-2">
                  <div className="idx-badge">{selectedCard.type || "Special"}</div>
                  {selectedCard.hp && (
                    <span className="text-2xl font-black italic">
                      <span className="text-xs not-italic mr-1">HP</span>{selectedCard.hp}
                    </span>
                  )}
                </div>

                <h2 className="idx-modal-name">{selectedCard.name}</h2>
                <div className="idx-modal-divider"></div>
                
                <div className="modal-scroll-area">
                  {selectedCard.hp ? (
                    <>
                      <p className="text-xs font-bold text-gray-400 mb-4 uppercase italic tracking-widest">
                        {selectedCard.stage} • {selectedCard.local_set || "GENESIS"}
                      </p>

                      {/* --- SECCIÓN DE HABILIDADES --- */}
                      {ensureArray(selectedCard.abilities).map((ability: any, i: number) => (
                        <div key={`ab-${i}`} className="ability-container">
                          <div className="ability-header">
                            <span className="ability-badge">Ability</span>
                            <span className="ability-name">{ability.name}</span>
                          </div>
                          <p className="ability-effect">{ability.effect}</p>
                        </div>
                      ))}

                      {/* --- SECCIÓN DE ATAQUES --- */}
                      {ensureArray(selectedCard.attacks).map((atk: any, i: number) => (
                        <div key={`atk-${i}`} className="attack-container">
                          <div className="attack-header">
                            <div className="flex gap-1 items-center">
                               {atk.cost && ensureArray(atk.cost).map((c: string, ci: number) => (
                                 <span key={ci} className="energy-dot" title={c}></span>
                               ))}
                               <span className="ml-1">{atk.name}</span>
                            </div>
                            <span>{atk.damage}</span>
                          </div>
                          {atk.effect && (
                            <p className="attack-effect">{atk.effect}</p>
                          )}
                        </div>
                      ))}
                      
                      {/* --- STATS DE COMBATE (CORREGIDO) --- */}
                      <div className="idx-modal-stats-grid">
                        <div className="stat-box">
                          <span className="stat-label">Weakness</span>
                          <span className="stat-value">
                            {ensureArray(selectedCard.weaknesses).length > 0 
                              ? `${ensureArray(selectedCard.weaknesses)[0].type} ${ensureArray(selectedCard.weaknesses)[0].value}` 
                              : "None"}
                          </span>
                        </div>
                        <div className="stat-box">
                          <span className="stat-label">Retreat</span>
                          <span className="stat-value">
                            {Number(selectedCard.retreat) > 0 ? "★ ".repeat(selectedCard.retreat) : "Free"}
                          </span>
                        </div>
                        <div className="stat-box">
                          <span className="stat-label">Rarity</span>
                          <span className="stat-value">{selectedCard.rarity || "Common"}</span>
                        </div>
                      </div>

                      {selectedCard.description && selectedCard.description !== "Sin descripción disponible" && (
                        <p className="flavor-text">
                          "{selectedCard.description}"
                        </p>
                      )}
                    </>
                  ) : (
                    <div className="trainer-content">
                       <p className="text-xs font-bold text-blue-600 mb-3 uppercase italic tracking-widest">
                        Card Effect • {selectedCard.local_set}
                      </p>
                      <div className="trainer-desc-box">
                        <p>{selectedCard.description || "Effect details not available."}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="idx-modal-footer">
                   <div className="text-[10px] font-bold text-gray-300 mb-4 uppercase italic">
                      Illus. {selectedCard.illustrator || "Unknown"} | {selectedCard.id}
                   </div>
                   <button className="idx-market-btn w-full" onClick={() => navigate('/trade')}>
                     FIND IN MARKET <ArrowRight size={18} />
                   </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- SUPER ZOOM MODAL (SIN CAMBIOS) --- */}
      {isZoomed && selectedCard && (
        <div className="card-zoom-overlay" onClick={() => setIsZoomed(false)}>
          <img 
            src={selectedCard.image_url} 
            alt={selectedCard.name} 
            className="card-zoom-image" 
            onClick={(e) => e.stopPropagation()} 
          />
          <button className="idx-modal-close" style={{ top: '20px', right: '20px', position: 'fixed' }} onClick={() => setIsZoomed(false)}>
            <X size={40} />
          </button>
        </div>
      )}
    </div>
  );
}
```
**PageTrade.tsx**
Resumen (IA): El componente `PageTrade` es una página de intercambio de cartas en un juego de trading. Muestra una lista de cartas filtradas y permite buscar, visualizar detalles y crear ofertas de intercambio. El usuario puede navegar entre diferentes categorías de cartas y interactuar con las mismas para realizar ofertas o ver detalles de otros usuarios. La página también incluye un modal para aplicar filtros y otro para crear nuevas ofertas de intercambio, protegido por autenticación.
```typescript
import { useEffect, useState, useCallback } from 'react';
import { ShoppingCart, User, Search, MessageSquare, Repeat, ArrowLeft, Filter, Plus, X, Send, LogOut, Check, Maximize2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient'; 
import '../styles/Trade.css';

export default function PageTrade() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [libraryResults, setLibraryResults] = useState<any[]>([]);
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [trades, setTrades] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [activeTrade, setActiveTrade] = useState<any>(null);
  const [zoomedCard, setZoomedCard] = useState<{ src: string; alt: string; } | null>(null);

  // --- ESTADOS PARA FILTROS (ACTUALIZADO A CATEGORY) ---
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  // Estas son las categorías que definimos en tu SQL
  const categoryTypes = ["Pokémon", "Item", "Supporter", "Pokémon Tool", "Stadium"];

  // --- ESTADOS PARA POST OFFER ---
  const [showPostModal, setShowPostModal] = useState(false);
  const [postSearchTerm, setPostSearchTerm] = useState("");
  const [postSearchResults, setPostSearchResults] = useState<any[]>([]);
  const [cardToOffer, setCardToOffer] = useState<any>(null);
  const [lookingForText, setLookingForText] = useState("");

  const getProfile = useCallback(async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (!error && data) setProfile(data);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) getProfile(currentUser.id);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) getProfile(currentUser.id);
      else setProfile(null);
    });
    return () => subscription.unsubscribe();
  }, [getProfile]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    navigate('/');
  };

  const handleProtectedAction = (action: () => void) => {
    if (!user) navigate('/login');
    else action();
  };

  useEffect(() => {
    if (activeTrade || zoomedCard || showPostModal || showFilterModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [activeTrade, zoomedCard, showPostModal, showFilterModal]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --- BÚSQUEDA ACTUALIZADA PARA USAR CATEGORY ---
  const searchCards = useCallback(async (text: string, filters: string[]) => {
    setLoading(true);
    let query = supabase.from('cards_library').select('*');
    
    if (text) query = query.ilike('name', `%${text}%`);
    
    // Cambiado de .in('type', filters) a .in('category', filters)
    if (filters.length > 0) {
      query = query.in('category', filters);
    }

    const { data } = await query.order('name', { ascending: true }).limit(100);
    setLibraryResults(data || []);
    setLoading(false);
  }, []);

  const searchCardsForPost = useCallback(async (text: string) => {
    if (!text.trim()) { setPostSearchResults([]); return; }
    const { data } = await supabase.from('cards_library').select('*').ilike('name', `%${text}%`).limit(12);
    setPostSearchResults(data || []);
  }, []);

  const fetchTradesForCard = async (cardId: string) => {
    setLoading(true);
    const { data } = await supabase.from('trades').select('*').eq('offering_card_id', cardId);
    setTrades(data || []);
    setLoading(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!selectedCard) searchCards(searchTerm, activeFilters);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCard, activeFilters, searchCards]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (showPostModal) searchCardsForPost(postSearchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [postSearchTerm, showPostModal, searchCardsForPost]);

  const handleCardClick = (card: any) => {
    setSelectedCard(card);
    fetchTradesForCard(card.id);
  };

  const toggleFilter = (category: string) => {
    setActiveFilters(prev => 
      prev.includes(category) ? prev.filter(t => t !== category) : [...prev, category]
    );
  };

  const handleOpenZoom = (src: string, alt: string) => setZoomedCard({ src, alt });
  const handleCloseZoom = () => setZoomedCard(null);

  const handlePublishOffer = async () => {
    if (!cardToOffer || !user) return;
    setLoading(true);
    const { error } = await supabase.from('trades').insert({
      owner_id: user.id,
      owner_name: profile?.username || 'Trainer',
      offering_card_id: cardToOffer.id,
      looking_for_text: lookingForText,
    });
    if (!error) {
      setShowPostModal(false);
      setCardToOffer(null);
      setLookingForText("");
      setPostSearchTerm("");
      if (selectedCard?.id === cardToOffer.id) fetchTradesForCard(selectedCard.id);
    }
    setLoading(false);
  };

  return (
    <div className="tr-wrapper">
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-left-group">
          <div className="logo" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
            <img src="/public-images/IconPage.png" alt="Logo" style={{ width: '65px', height: '65px' }} />
          </div>
          <ul className="nav-links">
            <li><Link to="/">HOME</Link></li>
            <li><a href="#deck-builder">DECK BUILDER</a></li>
            <li><Link to="/trade" className="active">TRADE</Link></li>
            <li><Link to="/index">INDEX</Link></li>
          </ul>
        </div>
        <div className="nav-right-group">
          <button className="shop-btn"><ShoppingCart size={18} /></button>
          {user ? (
            <>
              <div className="user-profile-nav" onClick={() => navigate('/profile')}>
                <img src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`} alt="Profile" className="nav-avatar" />
                <span className="nav-username">{profile?.username || 'Trainer'}</span>
              </div>
              <button className="logout-btn" onClick={handleLogout}><LogOut size={18} /></button>
            </>
          ) : (
            <button onClick={() => navigate('/login')} className="login-btn"><User size={18} /> LOGIN</button>
          )}
        </div>
      </nav>

      <main className="tr-container">
        <header className="tr-header-centered">
          <h1 className="tr-main-title">{selectedCard ? selectedCard.name : "CARD MARKET"}</h1>
        </header> 

        <section className="tr-toolbar">
          <div className="tr-search-box-small">
            <Search size={18} className="tr-search-icon" />
            <input 
              type="text" 
              placeholder="SEARCH BY NAME..." 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); if (selectedCard) setSelectedCard(null); }}
              className="tr-input-mini"
            />
          </div>
          <div className="tr-action-group">
            <button 
              className={`tr-btn-util ${activeFilters.length > 0 ? 'active-filter-highlight' : ''}`} 
              onClick={() => setShowFilterModal(true)}
            >
              <Filter size={16} /> {activeFilters.length > 0 ? `FILTERS (${activeFilters.length})` : 'FILTER'}
            </button>
            <button className="tr-btn-main" onClick={() => handleProtectedAction(() => setShowPostModal(true))}>
              <Plus size={16} /> POST OFFER
            </button>
          </div>
        </section>

        {selectedCard && (
          <div className="tr-back-container">
            <button onClick={() => setSelectedCard(null)} className="tr-back-link">
              <ArrowLeft size={14} /> BACK TO SEARCH
            </button>
          </div>
        )}

        <div className={selectedCard ? "tr-list-view" : "tr-gallery-view"}>
          {loading && !showPostModal && !showFilterModal ? (
            <div className="tr-centered-content"><div className="tr-spinner-small"></div></div>
          ) : !selectedCard ? (
            libraryResults.map((card) => (
              <img key={card.id} src={card.image_url} alt={card.name} className="tr-card-pure" onClick={() => handleCardClick(card)} />
            ))
          ) : (
            trades.length > 0 ? (
              trades.map((offer) => (
                <div key={offer.id} className="tr-trade-row">
                  <div className="tr-row-user"><span className="user-tag">@{offer.owner_name}</span></div>
                  <div className="tr-row-info">
                    <div className="tr-info-item"><Repeat size={14} /> <span>GIVING: <strong>{selectedCard.name}</strong></span></div>
                    <div className="tr-info-item"><MessageSquare size={14} /> <span>WANTS: <strong>{offer.looking_for_text || "OFFERS"}</strong></span></div>
                  </div>
                  <button className="tr-row-btn" onClick={() => handleProtectedAction(() => setActiveTrade(offer))}>CONTACT</button>
                </div>
              ))
            ) : (
              <div className="tr-centered-content">NO OFFERS FOUND FOR THIS CARD.</div>
            )
          )}
        </div>
      </main>

      {/* --- MODAL DE FILTROS ACTUALIZADO --- */}
      {showFilterModal && (
        <div className="modal-centered-overlay">
          <div className="chat-backdrop" onClick={() => setShowFilterModal(false)}></div>
          <div className="filter-popup-card">
            <div className="filter-popup-header">
              <h2>FILTER BY CATEGORY</h2>
              <button className="close-filter-btn" onClick={() => setShowFilterModal(false)}><X size={24} /></button>
            </div>
            <div className="filter-popup-body">
              <div className="filter-grid">
                {categoryTypes.map((cat) => (
                  <div 
                    key={cat}
                    onClick={() => toggleFilter(cat)}
                    className={`filter-selectable-item ${activeFilters.includes(cat) ? 'active' : ''}`}
                  >
                    <span>{cat.toUpperCase()}</span>
                    {activeFilters.includes(cat) && <Check size={18} />}
                  </div>
                ))}
              </div>
              <div className="filter-footer">
                <button className="clear-all-btn" onClick={() => setActiveFilters([])}>CLEAR ALL</button>
                <button className="tr-btn-main apply-btn" onClick={() => setShowFilterModal(false)}>APPLY FILTERS</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL POST OFFER --- */}
      {showPostModal && (
        <div className="chat-overlay overlay-left">
          <div className="chat-backdrop" onClick={() => setShowPostModal(false)}></div>
          <div className="chat-side-panel post-panel">
            <div className="chat-header">
              <div className="chat-header-left"><Plus size={20} className="mr-2" /><span>CREATE NEW OFFER</span></div>
              <button className="close-chat-btn" onClick={() => setShowPostModal(false)}><X size={24} /></button>
            </div>
            <div className="post-content">
              <label className="tr-label">1. SEARCH & SELECT CARD</label>
              <div className="tr-search-box-small mb-4">
                <Search size={18} className="tr-search-icon" />
                <input type="text" placeholder="TYPE POKÉMON NAME..." className="tr-input-mini" value={postSearchTerm} onChange={(e) => setPostSearchTerm(e.target.value)} />
              </div>
              {postSearchResults.length > 0 && !cardToOffer && (
                <div className="post-search-results">
                  {postSearchResults.map(card => (
                    <img key={card.id} src={card.image_url} onClick={() => setCardToOffer(card)} />
                  ))}
                </div>
              )}
              {cardToOffer && (
                <div className="selected-card-preview">
                  <img src={cardToOffer.image_url} />
                  <div className="flex-1">
                    <p className="font-black uppercase">{cardToOffer.name}</p>
                    <button className="text-[10px] text-red-600 underline" onClick={() => setCardToOffer(null)}>Change Card</button>
                  </div>
                  <Check className="text-green-600" />
                </div>
              )}
              <label className="tr-label">2. WHAT DO YOU WANT?</label>
              <textarea className="post-textarea" placeholder="Example: Charizard..." value={lookingForText} onChange={(e) => setLookingForText(e.target.value)} />
              <button className="tr-btn-main w-full py-4" disabled={!cardToOffer || loading} onClick={handlePublishOffer}>
                {loading ? "POSTING..." : "CONFIRM & POST OFFER"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL CHAT --- */}
      {activeTrade && (
        <div className="chat-overlay">
          <div className="chat-backdrop" onClick={() => setActiveTrade(null)}></div>
          <div className="chat-side-panel">
            <div className="chat-info-section">
              <div className="info-header">
                <h3>TRADE DETAILS</h3>
                <span className="user-tag yellow">@{activeTrade.owner_name}</span>
              </div>
              <div className="info-card-display" onClick={() => handleOpenZoom(selectedCard.image_url, selectedCard.name)}>
                <p className="tr-label">OFFERING (CLICK TO ZOOM):</p>
                <div className="card-zoom-wrapper-mini">
                  <img src={selectedCard.image_url} alt="Offering" className="img-mini-detail" />
                  <div className="zoom-hint"><Maximize2 size={20} /></div>
                </div>
              </div>
              <div className="info-wishlist">
                <p className="tr-label">WISHLIST / WANTS:</p>
                <div className="wishlist-text-box">{activeTrade.looking_for_text || "OPEN TO OFFERS"}</div>
              </div>
            </div>
            <div className="chat-box-section">
              <div className="chat-header">
                <div className="chat-header-left">
                  <span className="chat-status-dot"></span>
                  <span>CONVERSATION</span>
                </div>
                <button className="close-chat-btn" onClick={() => setActiveTrade(null)}><X size={24} /></button>
              </div>
              <div className="chat-messages">
                <div className="msg-system">Discussion about {selectedCard.name}</div>
                <div className="msg-bubble incoming">Hello! I'm interested in this card.</div>
              </div>
              <div className="chat-input-area">
                <input type="text" placeholder="WRITE A MESSAGE..." />
                <button className="tr-btn-main"><Send size={18}/></button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- ZOOM MODAL --- */}
      {zoomedCard && (
        <div className="card-zoom-overlay" onClick={handleCloseZoom}>
          <img src={zoomedCard.src} alt={zoomedCard.alt} className="card-zoom-image" />
        </div>
      )}
    </div>
  );
}
```
**Profile.tsx**
Resumen (IA): La página `Profile.tsx` implementa un perfil de usuario con funcionalidades para actualizar el nombre de usuario, avatar y lista de deseados (whitelist). Utiliza Supabase para gestionar los datos del usuario y la whitelist. Incluye componentes interactivos como subida de imágenes, búsqueda de cartas y gestión de la lista de deseos.
```typescript
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';
import { 
  Camera, Save, Search, Plus, X, 
  LogOut 
} from 'lucide-react';
import '../styles/Profile.css';

export default function ProfilePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  
  // Datos Perfil
  const [username, setUsername] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  
  // Whitelist y Buscador
  const [whitelist, setWhitelist] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [libraryResults, setLibraryResults] = useState<any[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);

  const fetchFullProfile = useCallback(async (userId: string) => {
    try {
      setLoading(true);
      const { data: prof } = await supabase.from('profiles').select('*').eq('id', userId).single();
      if (prof) {
        setUsername(prof.username || '');
        setAvatarUrl(prof.avatar_url || '');
      }

      const { data: wlData } = await supabase
        .from('user_whitelist')
        .select(`card_id, cards_library (*)`)
        .eq('user_id', userId);
      
      setWhitelist(wlData?.map(item => item.cards_library).filter(Boolean) || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate('/login');
      else {
        setUser(session.user);
        fetchFullProfile(session.user.id);
      }
    });
  }, [navigate, fetchFullProfile]);

  // --- LÓGICA DE SUBIDA DE IMAGEN (CORREGIDA) ---
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;
      
      // 1. Subir al Bucket 'avatars'
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      // 2. Obtener la URL pública
      const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(fileName);
      
      // 3. Actualizar el perfil en la DB
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', user.id);

      if (updateError) throw updateError;

      setAvatarUrl(publicUrl);
      alert("¡Avatar actualizado con éxito!");
    } catch (err: any) {
      alert("Error al subir la imagen: " + err.message);
    }
  };

  const searchCards = useCallback(async (text: string) => {
    if (!text.trim()) { setLibraryResults([]); return; }
    setSearchLoading(true);
    const { data } = await supabase
      .from('cards_library')
      .select('*')
      .ilike('name', `%${text}%`)
      .limit(8);
    setLibraryResults(data || []);
    setSearchLoading(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => searchCards(searchTerm), 400);
    return () => clearTimeout(timer);
  }, [searchTerm, searchCards]);

  const handleSaveProfile = async () => {
    const { error } = await supabase.from('profiles').update({ username }).eq('id', user.id);
    if (error) alert("Error al guardar");
    else alert("¡Nickname actualizado!");
  };

  const addToWhitelist = async (card: any) => {
    if (whitelist.some(c => c.id === card.id)) return;
    const { error } = await supabase.from('user_whitelist').insert({ user_id: user.id, card_id: card.id });
    if (!error) {
      setWhitelist([...whitelist, card]);
      setSearchTerm('');
      setLibraryResults([]);
    }
  };

  const removeFromWhitelist = async (cardId: string) => {
    const { error } = await supabase.from('user_whitelist').delete().eq('user_id', user.id).eq('card_id', cardId);
    if (!error) setWhitelist(whitelist.filter(c => c.id !== cardId));
  };

  if (loading) return <div className="tr-centered-content">Sincronizando...</div>;

  return (
    <div className="tr-wrapper">
      <nav className="navbar scrolled">
        <div className="nav-left-group">
          <div className="logo" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
            <img src="/public-images/IconPage.png" alt="Logo" style={{ width: '65px' }} />
          </div>
        </div>
        <div className="nav-right-group">
          <div className="user-profile-nav">
             <img src={avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.id}`} className="nav-avatar" alt="Avatar" />
             <span className="nav-username">{username || 'Entrenador'}</span>
          </div>
          <button className="logout-btn" onClick={() => supabase.auth.signOut().then(() => navigate('/'))}>
            <LogOut size={18} />
          </button>
        </div>
      </nav>

      <main className="profile-container-new">
        <div className="profile-main-grid">
          
          {/* LADO IZQUIERDO: PERFIL */}
          <aside className="profile-sidebar-brutal">
            <div className="profile-avatar-container">
              <img 
                src={avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.id}`} 
                alt="Avatar" 
                className="main-avatar-img" 
              />
              <label className="camera-badge">
                <Camera size={18} />
                <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
              </label>
            </div>
            
            <div className="profile-form-group">
              <label className="brutal-label">TRAINER NICKNAME</label>
              <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                className="brutal-input"
              />
              <button className="brutal-save-btn" onClick={handleSaveProfile}>
                <Save size={18} /> SAVE CHANGES
              </button>
            </div>
          </aside>

          {/* LADO DERECHO: BÚSQUEDA Y WHITELIST */}
          <section className="profile-content-brutal">
            <h1 className="brutal-title">MY WHITELIST</h1>
            
            <div className="brutal-search-container">
              <div className="search-input-wrapper">
                <Search size={20} className="search-icon" />
                <input 
                  placeholder="SEARCH CARD BY NAME..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {searchTerm.length > 0 && (
                <div className="search-gallery-results">
                  <p className="gallery-label">{searchLoading ? "SEARCHING..." : "CLICK TO ADD:"}</p>
                  <div className="cards-grid-mini">
                    {libraryResults.map(card => (
                      <div key={card.id} className="card-result-wrapper" onClick={() => addToWhitelist(card)}>
                        <img src={card.image_url} alt={card.name} className="card-img-result" />
                        <div className="card-hover-overlay"><Plus size={32} /></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="current-whitelist-section">
              <h2 className="subtitle">ACTIVE WISHES</h2>
              <div className="cards-grid-main">
                {whitelist.map(card => (
                  <div key={card.id} className="whitelist-card-item">
                    <img src={card.image_url} alt={card.name} />
                    <button className="remove-card-btn" onClick={() => removeFromWhitelist(card.id)}>
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
```
### styles
Resumen de carpeta (IA): La carpeta `src\styles` contiene archivos CSS para diversos componentes de la aplicación web. El archivo `Home.css` maneja los estilos de la página principal, incluyendo el navbar, slider y elementos visuales con variables de color y transiciones suaves. `Index.css` se encarga del diseño general de la aplicación, con fuentes distintas, transiciones y adaptabilidad para diferentes dispositivos. `Login.css` proporciona los estilos para la página de inicio de sesión, con un fondo en degradado y un formulario decorativo. `Profile.css` gestiona el estilo de la página de perfil, con una barra lateral, campos de entrada y galería de resultados en tonos oscuros. Finalmente, `Trade.css` implementa un diseño oscuro con componentes como headers, chat sections, filtros y modales de zoom, enfatizando los colores negros y blancos.
**Home.css**
Resumen (IA): El archivo Home.css define estilos para la página principal, incluyendo el navbar ajustado, el slider de contenido destacado y elementos visuales. Utiliza variables de color y transiciones suaves para una experiencia fluida. Incluye estilos para diferentes dispositivos y un botón de sincronización (solo para desarrollo).
```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;500;700&family=Syne:wght@700;800&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --blue: #4b22ff;
  --pink: #ff85c1;
  --pink-light: #ffb6d9;
  --cream: #fff5f0;
  --yellow: #ffeb3b;
  --black: #000000;
  --border-thick: 4px solid var(--black);
}

* { margin: 0; padding: 0; box-sizing: border-box; scroll-behavior: smooth; }

body {
  font-family: 'Space Grotesk', sans-serif;
  background-color: var(--cream);
  color: var(--black);
  overflow-x: hidden;
}

/* NAVBAR AJUSTADA */
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  padding: 22px 3%; 
  display: flex;
  justify-content: space-between; 
  align-items: center;
  z-index: 1000;
  transition: 0.3s ease;
}

.navbar.scrolled {
  padding: 14px 3%;
  background: rgba(255, 255, 255, 0.92);
  border-bottom: var(--border-thick);
  backdrop-filter: blur(10px);
}

/* Grupo Izquierdo: Logo + Links */
.nav-left-group {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-links {
  display: flex;
  list-style: none;
  background: white;
  border: var(--border-thick);
  box-shadow: 6px 6px 0 var(--black);
}

.nav-links a {
  font-family: 'Space Grotesk', sans-serif;
  text-decoration: none;
  color: var(--black);
  font-weight: 800;
  padding: 10px 18px;
  font-size: 14px;
  display: block;
  transition: 0.2s;
  text-transform: uppercase;
}

.nav-links a.active { background: var(--yellow); }
.nav-links a:hover { background: var(--pink-light); }

/* Grupo Derecho: Shop + Login/User (CORREGIDO PARA ALINEACIÓN) */
.nav-right-group {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: nowrap; /* Evita que el logout baje */
}

/* Botón Shop: Ajustado para altura consistente */
.shop-btn {
  background: var(--black);
  color: white;
  width: 46px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: var(--border-thick);
  box-shadow: 4px 4px 0 rgba(0,0,0,0.2);
  transition: 0.2s;
  cursor: pointer;
  flex-shrink: 0;
}

.shop-btn:hover { background: var(--blue); transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--black); }

/* Botón Login: Ajustado para altura consistente */
.login-btn {
  font-family: 'Space Grotesk', sans-serif;
  background: var(--yellow);
  color: var(--black);
  height: 46px;
  padding: 0 22px;
  display: flex;
  align-items: center;
  font-weight: 900;
  border: var(--border-thick);
  box-shadow: 4px 4px 0 var(--black);
  transition: 0.2s;
  cursor: pointer;
  text-transform: uppercase;
  flex-shrink: 0;
}

.login-btn:hover { background: white; transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--black); }

/* ESTADO AUTENTICADO (PERFIL) CORREGIDO */
.user-profile-nav {
  display: flex;
  align-items: center;
  gap: 12px;
  background: white;
  border: var(--border-thick);
  height: 46px; /* Altura igual al resto */
  padding: 0 12px 0 6px;
  box-shadow: 4px 4px 0 var(--black);
  transition: 0.2s;
  cursor: pointer;
  flex-shrink: 0;
}

.user-profile-nav:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--black);
}

.nav-avatar {
  width: 32px;
  height: 32px;
  background: var(--yellow);
  border: 2px solid var(--black);
  object-fit: cover;
}

.nav-username {
  font-weight: 900;
  text-transform: uppercase;
  font-size: 13px;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

/* Botón de Logout: Ajustado para encajar perfectamente a la derecha */
.logout-btn {
  background: var(--pink-light);
  color: var(--black);
  border: var(--border-thick);
  width: 46px; 
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 4px 4px 0 var(--black);
  transition: 0.2s;
  cursor: pointer;
  flex-shrink: 0;
}

.logout-btn:hover {
  background: #ff5252;
  color: white;
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--black);
}

/* HOME SLIDER */
.home-slider-container {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  border-bottom: var(--border-thick);
  background-color: var(--black);
}

.home-slider-track {
  display: flex;
  height: 100%;
  transition: transform 1.2s cubic-bezier(0.76, 0, 0.24, 1);
}

.home-slider-slide { flex: 0 0 100%; height: 100%; width: 100%; position: relative; }

.new-home-content {
  display: flex;
  height: 100%;
  width: 100%;
  align-items: center;
  justify-content: center; 
  padding: 0 5%;
  gap: 80px;
}

.dialogue-container { position: relative; flex: 0 1 auto; display: flex; flex-direction: column; gap: 20px; z-index: 10; }
.skew-text { transform: skewX(-10deg); display: inline-block; }

.bubble-black-title {
  background: var(--black);
  color: white;
  padding: 8px 25px;
  font-weight: 900;
  text-transform: uppercase;
  font-size: 1.2rem;
  display: inline-block;
  border: 3px solid white;
  transform: skewX(10deg);
}

.main-info-group { position: relative; display: flex; flex-direction: column; align-items: flex-start; }

.bubble-white-large {
  position: relative;
  background: white;
  color: var(--black);
  padding: 40px 50px;
  border: var(--border-thick);
  box-shadow: 12px 12px 0 rgba(0,0,0,0.3);
  transform: skewX(10deg);
  max-width: 700px;
}

.event-label { font-weight: 700; font-size: 1.1rem; margin-bottom: 5px; }
.event-title {
  font-family: 'Syne', sans-serif;
  font-size: clamp(30px, 4vw, 54px);
  line-height: 1;
  font-weight: 800;
  text-transform: uppercase;
}

.bubble-black-small {
  background: var(--black);
  color: white;
  padding: 10px 20px;
  display: inline-block;
  margin-top: 15px;
  font-weight: 700;
  transform: skewX(10deg);
  border: 2px solid white;
}

.bubble-black-small.alt { margin-left: 10px; }

.poke-pixel { position: absolute; width: 120px; height: auto; image-rendering: pixelated; z-index: 30; pointer-events: none; }
.volcarona { top: -60px; left: -60px; transform: rotate(-10deg); }
.ribombee { bottom: -30px; right: -40px; transform: rotate(-10deg); }

.visuals-container { flex: 0 1 auto; position: relative; display: flex; flex-direction: column; align-items: center; }
.cards-stack { position: relative; height: 480px; width: 340px; z-index: 5; margin-bottom: 40px; }
.home-featured-card {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 15px 30px rgba(0,0,0,0.4));
  transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: zoom-in;
}

.card-pos-0 { transform: rotate(-6deg) translateX(-30px); z-index: 3; }
.card-pos-1 { transform: rotate(6deg) translateX(30px); z-index: 2; }
.home-featured-card:hover { transform: scale(1.05) rotate(0deg); z-index: 10; }

.btn-mas-informacion {
  background: var(--yellow);
  color: var(--black);
  border: var(--border-thick);
  padding: 15px 40px;
  font-weight: 900;
  font-size: 1.2rem;
  box-shadow: 8px 8px 0 var(--black);
  cursor: pointer;
  transition: 0.2s;
}

.slider-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 3px solid white;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 100;
  backdrop-filter: blur(5px);
}

.slider-btn.prev { left: 30px; }
.slider-btn.next { right: 30px; }

.slider-dots { position: absolute; bottom: 30px; left: 50%; transform: translateX(-50%); display: flex; gap: 15px; }
.slider-dot { width: 12px; height: 12px; border-radius: 50%; background: rgba(255, 255, 255, 0.3); border: 2px solid white; cursor: pointer; }
.slider-dot.active { background: var(--yellow); transform: scale(1.3); }

.section { padding: 100px 8%; border-bottom: var(--border-thick); }
.footer-retro { background: var(--black); color: white; padding: 80px 8% 40px; border-top: 10px solid var(--blue); }
.footer-content { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 40px; }
.footer-bottom { margin-top: 60px; border-top: 1px solid #333; padding-top: 20px; display: flex; justify-content: space-between; }

.reveal { opacity: 0; transform: translateY(30px); transition: 0.8s; }
.reveal.active { opacity: 1; transform: translateY(0); }

.card-zoom-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.9); display: flex; align-items: center; justify-content: center; z-index: 2000; }
.card-zoom-image { max-width: 90%; max-height: 90%; object-fit: contain; }
.card-zoom-close { position: absolute; top: 20px; right: 20px; color: white; }

@media (max-width: 1024px) {
  .new-home-content { flex-direction: column; text-align: center; gap: 40px; padding-top: 120px; }
  .navbar { flex-wrap: wrap; justify-content: center; gap: 10px; }
}

//Solo para el boton de  actualizar la base de datos, no es parte del diseño final
/* --- ESTILO PARA EL BOTÓN DE SYNC (DEV ONLY) --- */

.sync-dev-btn {
  background: #000000;
  color: #ffffff;
  border: 3px solid #ffffff;
  padding: 8px;
  margin-right: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease-in-out;
  box-shadow: 4px 4px 0px rgba(0, 0, 0, 0.2);
}

.sync-dev-btn:hover {
  background: #ffeb3b; /* Amarillo brillante como tus otros acentos */
  color: #000000;
  border-color: #000000;
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0px #000000;
}

.sync-dev-btn:active {
  transform: translate(0px, 0px);
  box-shadow: 2px 2px 0px #000000;
}

/* Animación de giro cuando está sincronizando */
.sync-dev-btn.spinning svg {
  animation: spin-sync 1.2s linear infinite;
}

@keyframes spin-sync {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Ajuste opcional para móviles si el nav se amontona */
@media (max-width: 768px) {
  .sync-dev-btn {
    padding: 6px;
    margin-right: 8px;
  }
  .sync-dev-btn svg {
    width: 16px;
    height: 16px;
  }
}
```
**Index.css**
Resumen (IA): El archivo Index.css define estilos para una aplicación web que incluye elementos como un encabezado, toolbar con buscador, grid de tarjetas, modal de detalles, habilidades y ataques. Utiliza fuentes Space Grotesk y Syne, tiene transiciones y animaciones suaves, y es responsive para diferentes tamaños de pantalla.
```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;500;700;800;900&family=Syne:wght@700;800&display=swap');

/* --- BASE & RESET --- */
.idx-wrapper {
  background: #ffffff;
  min-height: 100vh;
  padding-top: 140px;
  font-family: 'Space Grotesk', sans-serif;
  color: #000;
}

.idx-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px 50px;
}

/* --- HEADER --- */
.idx-header {
  text-align: center;
  margin-bottom: 50px;
}

.idx-title {
  font-family: 'Syne', sans-serif;
  font-size: 4rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -3px;
  line-height: 1;
  margin-bottom: 10px;
}

.idx-subtitle {
  background: #ffeb3b;
  color: #000;
  display: inline-block;
  padding: 4px 12px;
  font-weight: 900;
  font-size: 0.8rem;
  border: 3px solid #000;
  text-transform: uppercase;
}

/* --- TOOLBAR / BUSCADOR --- */
.idx-toolbar {
  display: flex;
  justify-content: center;
  margin-bottom: 60px;
}

.idx-search-box {
  position: relative;
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  border: 4px solid #000;
  background: #fff;
  box-shadow: 8px 8px 0 #000;
  padding: 5px 20px;
}

.idx-search-icon {
  color: #000;
  margin-right: 15px;
}

.idx-input {
  width: 100%;
  border: none;
  padding: 15px 0;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  outline: none;
}

/* --- GRID DE CARTAS --- */
.idx-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 35px;
}

.idx-card-item {
  position: relative;
  cursor: pointer;
  background: none;
  border: none;
  padding: 0;
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.idx-card-item:hover {
  transform: translateY(-15px);
}

.idx-card-img {
  width: 100%;
  display: block;
  filter: grayscale(0.15);
  transition: filter 0.3s;
  image-rendering: high-quality;
}

.idx-card-item:hover .idx-card-img {
  filter: grayscale(0);
}

.idx-card-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: #000;
  color: #fff;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 900;
  font-size: 0.7rem;
  text-transform: uppercase;
  opacity: 0;
  transition: opacity 0.2s;
}

.idx-card-item:hover .idx-card-overlay {
  opacity: 1;
}

/* --- MODAL DE DETALLES --- */
.idx-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.idx-modal-content {
  background: #fff;
  width: 100%;
  max-width: 950px;
  max-height: 90vh;
  border: 6px solid #000;
  box-shadow: 20px 20px 0 #000;
  position: relative;
  display: flex;
  overflow: hidden;
  animation: popIn 0.3s cubic-bezier(0.17, 0.67, 0.83, 0.67);
}

@keyframes popIn {
  from { transform: scale(0.9); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.idx-modal-close {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #000;
  color: #fff;
  border: none;
  width: 40px;
  height: 40px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.idx-modal-layout {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  width: 100%;
}

.idx-modal-visual {
  padding: 40px;
  background: #f0f0f0;
  border-right: 6px solid #000;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.idx-modal-img-container {
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
}

.idx-modal-img {
  width: 100%;
  box-shadow: 10px 10px 0 #000;
  border: 2px solid #000;
  image-rendering: high-quality;
}

.idx-zoom-hint {
  position: absolute;
  inset: 0;
  background: rgba(255, 235, 59, 0.3);
  backdrop-filter: blur(2px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #000;
  opacity: 0;
  transition: all 0.3s ease;
  font-weight: 900;
  gap: 10px;
  border: 4px solid #000;
}

.idx-modal-visual:hover .idx-zoom-hint {
  opacity: 1;
}

.idx-modal-data {
  padding: 45px;
  display: flex;
  flex-direction: column;
  height: 100%;
  max-height: 90vh;
  background: #fff;
  overflow: hidden;
}

.modal-scroll-area {
  flex: 1;
  overflow-y: auto;
  padding-right: 15px;
  margin-top: 10px;
}

.modal-scroll-area::-webkit-scrollbar {
  width: 6px;
}
.modal-scroll-area::-webkit-scrollbar-thumb {
  background: #000;
  border-radius: 10px;
}

.idx-badge {
  background: #ffeb3b;
  color: #000;
  padding: 6px 14px;
  font-weight: 900;
  font-size: 0.75rem;
  border: 3px solid #000;
  width: fit-content;
  margin-bottom: 20px;
  text-transform: uppercase;
}

.idx-modal-name {
  font-family: 'Syne', sans-serif;
  font-size: 3rem;
  font-weight: 800;
  line-height: 0.9;
  margin-bottom: 20px;
}

.idx-modal-divider {
  width: 60px;
  height: 6px;
  background: #000;
  margin: 15px 0 25px;
}

/* --- SLOT DE HABILIDAD (ABILITY) --- */
.ability-container {
  margin-bottom: 25px;
  padding: 15px;
  background: #fff;
  border: 4px solid #000;
  box-shadow: 6px 6px 0 #ff4b4b; /* Sombra roja para habilidades */
}

.ability-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.ability-badge {
  background: #ff4b4b;
  color: #fff;
  padding: 4px 10px;
  font-weight: 900;
  text-transform: uppercase;
  font-size: 0.75rem;
  border: 2px solid #000;
}

.ability-name {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  text-transform: uppercase;
  font-size: 1.2rem;
  color: #000;
}

.ability-effect {
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.5;
  color: #222;
}

/* --- ATAQUES --- */
.attack-container {
  margin-bottom: 20px;
  padding: 15px;
  background: #fdfdfd;
  border: 3px solid #000;
  box-shadow: 4px 4px 0 #000;
}

.attack-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 900;
  font-style: italic;
  text-transform: uppercase;
  font-size: 1rem;
}

.attack-effect {
  font-size: 0.85rem;
  font-weight: 600;
  line-height: 1.4;
  color: #333;
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px dashed #ccc;
}

.energy-dot {
  width: 10px;
  height: 10px;
  background: #000;
  border-radius: 50%;
  display: inline-block;
  margin-right: 4px;
}

/* Stats de Combate */
.idx-modal-stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 25px 0;
}

.stat-box {
  background: #f0f0f0;
  padding: 10px;
  text-align: center;
  border: 3px solid #000;
}

.stat-label {
  display: block;
  font-size: 0.6rem;
  font-weight: 900;
  color: #888;
  text-transform: uppercase;
}

.stat-value {
  font-size: 0.8rem;
  font-weight: 900;
  text-transform: uppercase;
}

/* Cartas Entrenador */
.trainer-desc-box {
  background: #f0f7ff;
  border: 3px solid #000;
  padding: 20px;
  box-shadow: 6px 6px 0 #000;
}

.trainer-desc-box p {
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.5;
  font-style: italic;
  color: #000;
}

.flavor-text {
  font-size: 0.85rem;
  font-style: italic;
  color: #666;
  margin-top: 20px;
  line-height: 1.4;
}

/* Footer Modal */
.idx-modal-footer {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 3px solid #000;
}

.idx-market-btn {
  background: #000;
  color: #fff;
  border: none;
  padding: 20px;
  font-weight: 900;
  font-size: 1rem;
  text-transform: uppercase;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  transition: 0.1s;
}

.idx-market-btn:hover {
  background: #ffeb3b;
  color: #000;
}

/* --- SUPER ZOOM MODAL --- */
.card-zoom-overlay {
  position: fixed;
  inset: 0;
  background: rgba(255, 255, 255, 0.98);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  cursor: zoom-out;
  padding: 40px;
}

.card-zoom-image {
  max-height: 90vh;
  max-width: 90vw;
  object-fit: contain;
  border: none;
  box-shadow: none;
  animation: superPop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  image-rendering: high-quality;
}

@keyframes superPop {
  from { transform: scale(0.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

/* --- RESPONSIVE --- */
@media (max-width: 850px) {
  .idx-modal-layout {
    grid-template-columns: 1fr;
    overflow-y: auto;
  }
  .idx-modal-visual {
    border-right: none;
    border-bottom: 6px solid #000;
  }
  .idx-modal-data {
    max-height: none;
    overflow: visible;
  }
  .modal-scroll-area {
    max-height: none;
    overflow-y: visible;
  }
}
```
**Login.css**
Resumen (IA): El archivo `Login.css` contiene estilos para la página de inicio de sesión. Define un contenedor principal con fondo en degradado y imagen de fondo, y un cuadro blanco decorativo para los formularios. Incluye estilos para los títulos, etiquetas, inputs y botones, como el de inicio de sesión y cambiar a registro. También define estilos para mensajes de error y un botón para volver al home.
```css
/* --- LOGIN PAGE STYLES --- */

/* Contenedor principal para centrar el login */
.login-screen-container {
  min-height: 100vh;
  /* El degradado sutil ayuda si la imagen de fondo no carga */
  background: #1a1a1a; 
  background-image: url('../public-images/bg-login.jpg'); 
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  font-family: 'Space Grotesk', sans-serif;
}

/* El cuadro blanco del Login */
.login-card {
  width: 100%;
  max-width: 400px;
  background: white;
  border: 4px solid #000;
  box-shadow: 12px 12px 0px #000;
  padding: 2.5rem;
  position: relative;
  transition: transform 0.2s ease;
}

/* Título con estilo itálico brutalista */
.login-title {
  font-size: 2.5rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.05em;
  font-style: italic;
  text-align: center;
  margin-bottom: 0.5rem;
  color: #000;
}

/* La barrita decorativa debajo del título */
.title-underline {
  height: 8px;
  width: 80px;
  background-color: #f0abfc; /* Mantenemos el Fuchsia como acento */
  margin: 0 auto 2.5rem auto;
  border: 2px solid #000;
}

/* Etiquetas de los inputs */
.login-label {
  display: block;
  font-weight: 900;
  text-transform: uppercase;
  font-size: 0.65rem;
  margin-bottom: 0.5rem;
  letter-spacing: 0.1em;
}

/* Contenedor relativo para los iconos internos */
.input-wrapper {
  position: relative;
  margin-bottom: 1.5rem;
}

.input-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #000;
}

/* Inputs con bordes gruesos */
.login-input {
  width: 100%;
  border: 4px solid #000;
  padding: 0.75rem 0.75rem 0.75rem 2.8rem;
  font-weight: 700;
  outline: none;
  background-color: #fff;
  transition: background-color 0.2s;
}

.login-input:focus {
  background-color: #f5f5f5; /* Gris casi blanco al clickar */
}

/* Botón de acción principal - AHORA EN GRIS BRUTALISTA */
.login-submit-btn {
  width: 100%;
  background-color: #333333; /* Gris oscuro/carbono */
  color: #ffffff; /* Texto blanco para contraste */
  border: 4px solid #000;
  padding: 1rem;
  font-weight: 900;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  cursor: pointer;
  box-shadow: 6px 6px 0px #000;
  transition: all 0.1s;
  margin-top: 1rem;
}

.login-submit-btn:hover {
  background-color: #444444; /* Gris un poco más claro al pasar el ratón */
  transform: translate(2px, 2px);
  box-shadow: 4px 4px 0px #000;
}

.login-submit-btn:active {
  transform: translate(6px, 6px);
  box-shadow: 0px 0px 0px #000;
}

/* Botón para cambiar entre Login y Registro */
.switch-auth-btn {
  margin-top: 2rem;
  background: none;
  border: none;
  font-weight: 900;
  text-transform: uppercase;
  font-size: 0.75rem;
  text-decoration: underline;
  text-decoration-thickness: 4px;
  text-decoration-color: #f0abfc;
  color: #000;
  cursor: pointer;
  transition: color 0.2s;
}

.switch-auth-btn:hover {
  color: #333; /* Cambio a gris oscuro */
  text-decoration-color: #000;
}

/* Estilo para los mensajes de error */
.error-banner {
  background-color: #000; /* Fondo negro para error serio */
  color: #ff5252; /* Texto rojo brillante */
  border: 4px solid #ff5252;
  padding: 0.75rem;
  font-size: 0.75rem;
  font-weight: 900;
  text-transform: uppercase;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* Botón de volver al home */
.back-home-link {
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 900;
  text-transform: uppercase;
  font-size: 0.8rem;
  color: #000;
  background: #eee; /* Gris muy suave */
  padding: 0.5rem 1rem;
  border: 3px solid #000;
  box-shadow: 4px 4px 0px #000;
  cursor: pointer;
  transition: all 0.2s;
}

.back-home-link:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0px #000;
}
```
**Profile.css**
Resumen (IA): El archivo `Profile.css` define estilos para una página de perfil, incluyendo un contenedor principal, una barra lateral izquierda con un avatar y campos de entrada estilizados en tonos oscuros, y una sección derecha con un buscador y una galería de resultados. Los elementos interactivos como botones de guardar y remover tarjetas tienen efectos visuales de hover para mejorar la experiencia del usuario.
```css
/* Layout Principal */
.profile-container-new {
  margin-top: 120px;
  padding: 0 40px;
  display: flex;
  justify-content: center;
}

.profile-main-grid {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 60px;
  max-width: 1400px;
  width: 100%;
}

/* Sidebar Izquierda (Estilo Caja Negra) */
.profile-sidebar-brutal {
  background: #0a0a0a;
  padding: 40px;
  border: 4px solid #000;
  box-shadow: 15px 15px 0px #000;
  height: fit-content;
}

.profile-avatar-container {
  width: 220px;
  height: 220px;
  margin: 0 auto 30px;
  border: 4px solid #fff;
  position: relative;
}

.main-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.camera-badge {
  position: absolute;
  bottom: -10px;
  right: -10px;
  background: #ffff00;
  padding: 10px;
  border: 3px solid #000;
  cursor: pointer;
}

.brutal-input {
  width: 100%;
  background: #1a1a1a;
  border: 2px solid #333;
  color: #fff;
  padding: 15px;
  font-size: 16px;
  margin: 10px 0 25px;
}

.brutal-save-btn {
  width: 100%;
  background: #ffff00;
  color: #000;
  border: 3px solid #000;
  padding: 15px;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
}

/* Derecha (Buscador y Galería) */
.brutal-title {
  font-size: 42px;
  font-weight: 900;
  margin-bottom: 40px;
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  background: #000;
  padding: 20px;
  border: 3px solid #000;
  gap: 20px;
}

.search-input-wrapper input {
  background: transparent;
  border: none;
  color: #fff;
  font-size: 18px;
  width: 100%;
  outline: none;
}

/* Galería de Resultados (Cartas completas) */
.search-gallery-results {
  margin-top: 20px;
  background: rgba(0,0,0,0.05);
  padding: 20px;
  border: 2px dashed #000;
}

.cards-grid-mini, .cards-grid-main {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.card-result-wrapper {
  position: relative;
  cursor: pointer;
  transition: transform 0.2s;
}

.card-result-wrapper:hover {
  transform: scale(1.05);
}

.card-img-result, .whitelist-card-item img {
  width: 100%;
  border-radius: 5px;
  box-shadow: 5px 5px 0px #000;
}

.card-hover-overlay {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: 0.2s;
}

.card-result-wrapper:hover .card-hover-overlay {
  opacity: 1;
}

.remove-card-btn {
  position: absolute;
  top: -10px;
  right: -10px;
  background: #ff0000;
  color: #fff;
  border: 2px solid #000;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  cursor: pointer;
}
```
**Trade.css**
Resumen (IA): The CSS code you've provided styles a web application with a dark aesthetic, emphasizing black and white colors. It includes various components such as headers, chat sections, filters, and zoom modals. Here's a breakdown of some key features:

1. **Dark Theme**: The use of `#000` (black) for text and `#fff` (white) for background creates a stark contrast, which is typical in dark themes to improve readability.

2. **Responsive Design**: Many elements are styled with relative units like percentages (`%`) and flexbox (`display: flex; justify-content: center; align-items: center;`) to ensure they adapt well to different screen sizes.

3. **Animations**: The CSS includes keyframes for simple animations such as spinning a loader (`@keyframes spin`), zooming in an image (`@keyframes zoomIn`), and pop-in effects for modal dialogs (`@keyframes popIn`).

4. **Interactive Elements**: Hover states are used to provide visual feedback on interactive elements like buttons, cards, and input fields. For example, the `.card-zoom-wrapper-mini:hover` effect enlarges the card slightly with a shadow.

5. **Flexbox Layouts**: Flexbox is extensively used for layout purposes, allowing for easy alignment and distribution of space within containers.

6. **Gradients and Shadows**: The use of radial gradients and box shadows adds depth and visual interest to elements.

7. **Typography**: Custom fonts like 'Syne' are applied to headers and labels to give a distinct look and feel.

This CSS would typically be used in conjunction with HTML and JavaScript to create an interactive web application with a clean, modern dark theme.
```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;500;700;800;900&family=Syne:wght@700;800&display=swap');

/* --- BASE & RESET --- */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.tr-wrapper { 
  background: #ffffff; 
  min-height: 100vh; 
  padding-top: 140px; 
  font-family: 'Space Grotesk', sans-serif; 
}

.no-scroll { overflow: hidden !important; }

/* --- NAVBAR --- */
.navbar { 
  position: fixed; 
  top: 0; 
  width: 100%; 
  height: 114px; 
  padding: 0 3%; 
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
  z-index: 1000; 
  transition: 0.3s;
}

.navbar.scrolled { 
  background: rgba(255, 255, 255, 0.98); 
  border-bottom: 4px solid #000; 
  backdrop-filter: blur(10px); 
}

.nav-left-group { display: flex; align-items: center; gap: 20px; }

.nav-links { 
  display: flex; 
  background: white; 
  border: 4px solid #000; 
  box-shadow: 4px 4px 0 #000; 
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-links a { 
  text-decoration: none; 
  color: #000; 
  font-weight: 800; 
  padding: 8px 16px; 
  font-size: 13px; 
  text-transform: uppercase; 
}

.nav-links a.active { background: #ffeb3b; }

.nav-right-group { display: flex; align-items: center; gap: 12px; }

.shop-btn { 
  background: #000; 
  color: #fff; 
  padding: 8px 12px; 
  border: 4px solid #000; 
  cursor: pointer; 
}

.login-btn { 
  background: #ffeb3b; 
  border: 4px solid #000; 
  padding: 8px 20px; 
  font-weight: 900; 
  box-shadow: 3px 3px 0 #000; 
  text-transform: uppercase; 
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.user-profile-nav {
  display: flex;
  align-items: center;
  gap: 10px;
  border: 4px solid #000;
  padding: 5px 15px;
  background: #fff;
  cursor: pointer;
  font-weight: 800;
}

.nav-avatar { width: 35px; height: 35px; border-radius: 50%; border: 2px solid #000; }

.logout-btn { 
  background: #000; 
  color: #fff; 
  border: 4px solid #000; 
  padding: 8px; 
  cursor: pointer; 
  display: flex; 
  align-items: center; 
}

/* --- HEADER & TITLES --- */
.tr-container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }

.tr-header-centered { text-align: center; margin-bottom: 40px; }

.tr-main-title { 
  font-family: 'Syne', sans-serif; 
  font-size: 3.5rem; 
  font-weight: 800; 
  text-transform: uppercase; 
  letter-spacing: -2px; 
}

.tr-back-container { display: flex; justify-content: center; margin-bottom: 30px; }

.tr-back-link { 
  background: none; border: none; color: #000; font-weight: 800; font-size: 0.8rem; 
  text-transform: uppercase; text-decoration: underline; cursor: pointer; 
  display: flex; align-items: center; gap: 8px; opacity: 0.8; 
}

/* --- TOOLBAR & GALLERY --- */
.tr-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 50px; gap: 20px; }

.tr-search-box-small { 
  display: flex; 
  align-items: center; 
  border: 3px solid #000; 
  padding: 12px 18px; 
  flex: 1; 
  max-width: 400px; 
  background: #fff; 
}

.tr-input-mini { border: none; outline: none; font-weight: 700; width: 100%; text-transform: uppercase; }

.tr-action-group { display: flex; gap: 12px; }

.tr-btn-util, .tr-btn-main { 
  font-weight: 800; 
  font-size: 0.75rem; 
  padding: 12px 20px; 
  border: 3px solid #000; 
  cursor: pointer; 
  text-transform: uppercase; 
}

.tr-btn-util { background: #fff; }

.active-filter-highlight { background: #ffeb3b !important; }

.tr-btn-main { 
  background: #000; 
  color: #fff; 
  box-shadow: 4px 4px 0 #000; 
  transition: 0.1s; 
}

.tr-btn-main:active { transform: translate(2px, 2px); box-shadow: 0px 0px 0px #000; }

.tr-btn-main:disabled {
  background: #ccc;
  cursor: not-allowed;
  box-shadow: none;
}

.tr-gallery-view { 
  display: grid; 
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); 
  gap: 40px; 
}

.tr-card-pure { width: 100%; cursor: pointer; transition: 0.3s; }
.tr-card-pure:hover { transform: translateY(-10px); }

/* --- TRADE LIST VIEW --- */
.tr-list-view { display: flex; flex-direction: column; gap: 15px; }

.tr-trade-row { 
  display: flex; 
  align-items: center; 
  border: 4px solid #000; 
  padding: 25px; 
  justify-content: space-between; 
  background: #fff; 
  box-shadow: 6px 6px 0px #000; 
}

.user-tag { 
  background: #000; 
  color: #fff; 
  font-weight: 900; 
  font-size: 0.75rem; 
  padding: 5px 12px; 
  text-transform: uppercase; 
}

.user-tag.yellow {
  background: #ffeb3b;
  color: #000;
  border: 2px solid #000;
}

.tr-row-info { display: flex; flex: 1; margin: 0 50px; gap: 40px; }

.tr-info-item { display: flex; align-items: center; gap: 10px; font-size: 0.85rem; font-weight: 700; text-transform: uppercase; }

.tr-row-btn { 
  background: #000; 
  color: #fff; 
  border: none; 
  padding: 14px 28px; 
  font-weight: 900; 
  cursor: pointer; 
  text-transform: uppercase;
}

/* --- MODALS GENERAL --- */
.chat-overlay { 
  position: fixed; 
  inset: 0; 
  z-index: 2000; 
  display: flex; 
  justify-content: flex-end; 
}

.overlay-left { justify-content: flex-start !important; }

.chat-backdrop { 
  position: absolute; 
  inset: 0; 
  background: rgba(0,0,0,0.6); 
  backdrop-filter: blur(4px); 
}

.chat-side-panel { 
  position: relative; 
  width: 850px; 
  height: 100%; 
  background: #fff; 
  display: flex; 
  box-shadow: -15px 0 40px rgba(0,0,0,0.2); 
  animation: slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideInRight { 
  from { transform: translateX(100%); } 
  to { transform: translateX(0); } 
}

/* --- POST OFFER PANEL (SINGLE COLUMN) --- */
.chat-side-panel.post-panel { 
  width: 580px; 
  border-right: 6px solid #000; 
  flex-direction: column; 
  animation: slideInLeft 0.4s ease; 
}

@keyframes slideInLeft { 
  from { transform: translateX(-100%); } 
  to { transform: translateX(0); } 
}

.post-content { flex: 1; overflow-y: auto; padding: 35px; }

.post-search-results { 
  display: grid; 
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); 
  gap: 15px; 
  background: #f5f5f5; 
  padding: 15px; 
  margin-bottom: 25px; 
  border: 2px solid #eee; 
}

.post-search-results img { width: 100%; cursor: pointer; transition: 0.2s; border: 2px solid transparent; }
.post-search-results img:hover { transform: scale(1.05); border-color: #000; }

.selected-card-preview { 
  display: flex; 
  align-items: center; 
  gap: 20px; 
  padding: 20px; 
  border: 4px solid #000; 
  margin-bottom: 30px; 
  background: #fff;
  box-shadow: 6px 6px 0 #000;
}

.post-textarea { 
  width: 100%; 
  height: 120px; 
  border: 4px solid #000; 
  padding: 15px; 
  font-weight: 700; 
  outline: none; 
  resize: none; 
  margin-bottom: 20px; 
  font-family: inherit;
}

.tr-label { 
  font-weight: 900; 
  font-size: 0.75rem; 
  color: #000; 
  text-transform: uppercase; 
  display: block; 
  margin-bottom: 10px; 
}

/* --- CHAT SECTION (DOUBLE COLUMN) --- */

/* Columna Izquierda: Información */
.chat-info-section {
  width: 320px;
  background: #f8f8f8;
  border-right: 4px solid #000;
  display: flex;
  flex-direction: column;
  padding: 40px 30px;
}

.info-header h3 {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 1.2rem;
  margin-bottom: 10px;
  text-transform: uppercase;
}

.info-card-display {
  margin: 30px 0;
  cursor: pointer;
}

.card-zoom-wrapper-mini {
  position: relative;
  border: 4px solid #000;
  background: #fff;
  padding: 10px;
  box-shadow: 6px 6px 0 #000;
  transition: 0.2s;
}

.card-zoom-wrapper-mini:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0 #000;
}

.img-mini-detail { width: 100%; height: auto; display: block; }

.zoom-hint {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  opacity: 0;
  transition: 0.2s;
}

.card-zoom-wrapper-mini:hover .zoom-hint { opacity: 1; }

.wishlist-text-box {
  background: #fff;
  border: 4px solid #000;
  padding: 15px;
  font-weight: 800;
  font-size: 0.85rem;
  min-height: 100px;
  text-transform: uppercase;
}

/* Columna Derecha: Mensajería */
.chat-box-section { flex: 1; display: flex; flex-direction: column; background: #fff; }

.chat-header { 
  height: 114px; 
  border-bottom: 4px solid #000; 
  display: flex; 
  align-items: center; 
  justify-content: space-between; 
  padding: 0 40px; 
  font-weight: 900; 
  text-transform: uppercase; 
}

.chat-header-left { display: flex; align-items: center; gap: 12px; }

.chat-status-dot {
  width: 12px;
  height: 12px;
  background: #4caf50;
  border-radius: 50%;
  border: 2px solid #000;
}

.close-chat-btn { 
  background: #000; 
  color: #fff; 
  border: none; 
  width: 45px; 
  height: 45px; 
  cursor: pointer; 
  display: flex;
  align-items: center;
  justify-content: center;
}

.chat-messages { 
  flex: 1; 
  padding: 35px; 
  overflow-y: auto; 
  background-image: radial-gradient(#ddd 1px, transparent 1px);
  background-size: 20px 20px;
}

.msg-system {
  text-align: center;
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  color: #888;
  margin-bottom: 20px;
}

.msg-bubble {
  max-width: 80%;
  padding: 15px 20px;
  font-weight: 700;
  border: 3px solid #000;
  margin-bottom: 15px;
  position: relative;
}

.msg-bubble.incoming {
  background: #fff;
  align-self: flex-start;
  box-shadow: 4px 4px 0 #000;
}

.chat-input-area { 
  padding: 30px 40px; 
  display: flex; 
  gap: 15px; 
  border-top: 4px solid #000; 
}

.chat-input-area input { 
  flex: 1; 
  border: 4px solid #000; 
  padding: 15px 20px; 
  font-weight: 700; 
  outline: none; 
  font-family: inherit;
}

/* --- FILTERS POPUP --- */
.modal-centered-overlay {
  position: fixed;
  inset: 0;
  z-index: 2500;
  display: flex;
  align-items: center;
  justify-content: center;
}

.filter-popup-card {
  position: relative;
  width: 450px;
  background: #fff;
  border: 6px solid #000;
  box-shadow: 15px 15px 0px #000;
  padding: 30px;
  animation: popIn 0.3s cubic-bezier(0.17, 0.67, 0.83, 0.67);
}

@keyframes popIn {
  from { transform: scale(0.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.filter-popup-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; }
.filter-popup-header h2 { font-family: 'Syne'; font-weight: 800; font-size: 1.5rem; text-transform: uppercase; }

.filter-grid { display: flex; flex-direction: column; gap: 12px; margin-bottom: 30px; }

.filter-selectable-item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 15px 20px; border: 3px solid #000; font-weight: 800; cursor: pointer; text-transform: uppercase;
  transition: 0.2s;
}

.filter-selectable-item.active { background: #ffeb3b; transform: translateX(5px); box-shadow: -5px 0 0 #000; }

.filter-footer { display: flex; flex-direction: column; gap: 15px; }

.clear-all-btn { font-weight: 800; text-decoration: underline; background: none; border: none; cursor: pointer; font-size: 0.8rem; text-transform: uppercase; }

/* --- ZOOM MODAL --- */
.card-zoom-overlay { 
  position: fixed; 
  inset: 0; 
  background: rgba(0,0,0,0.92); 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  z-index: 3000; 
  cursor: zoom-out;
}

.card-zoom-image { 
  max-height: 85vh; 
  border: 6px solid #fff;
  border-radius: 15px; 
  box-shadow: 0 0 50px rgba(0,0,0,0.5);
  animation: zoomIn 0.3s ease;
}

@keyframes zoomIn {
  from { transform: scale(0.5); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

/* --- UTILS --- */
.tr-spinner-small {
  width: 40px;
  height: 40px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #000;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

.tr-centered-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-height: 200px;
  font-weight: 800;
  text-transform: uppercase;
  color: #888;
}
```
### utils
Resumen de carpeta (IA): El archivo `db-sync.ts` del proyecto `utils` contiene una función que sincroniza la base de datos con las últimas cartas de TCG Pocket mediante la API de TCGdex. Procesa cada set, descarga y formatea las cartas, luego inserta o actualiza registros en Supabase, mostrando mensajes de progreso en el proceso.
**db-sync.ts**
Resumen (IA): El código `db-sync.ts` es una función que se encarga de sincronizar la base de datos con las últimas cartas de la serie TCG Pocket utilizando la API de TCGdex. Realiza un bucle para cada set, descarga y formatea las cartas, e inserta o actualiza los registros en Supabase. Muestra mensajes de progreso y captura errores durante el proceso.
```typescript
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
```