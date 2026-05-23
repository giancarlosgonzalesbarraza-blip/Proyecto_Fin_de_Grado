# Reporte de proyecto

## Estructura del proyecto

```
C:\Users\prolo\Documents\ProyectoReactTail
├── .gitattributes
├── .vscode
│   └── settings.json
├── index.html
├── lightgoldenrodyellow.py
├── package-lock.json
├── package.json
├── public-images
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
│   └── ui
│       ├── IconPage.png
│       ├── bg-login.jpg
│       ├── ribombee.png
│       └── volcarona.png
├── src
│   ├── App.tsx
│   ├── components
│   │   ├── common
│   │   │   ├── navbar.css
│   │   │   └── navbar.tsx
│   │   └── trade
│   │       └── CreateTradeModal.tsx
│   ├── global.d.ts
│   ├── hooks
│   │   └── useTradeLogic.ts
│   ├── lib
│   │   └── supabaseClient.ts
│   ├── main.tsx
│   ├── pages
│   │   ├── deck
│   │   │   ├── DeckBuilder.css
│   │   │   ├── DeckBuilderHTML.tsx
│   │   │   └── PageDeckBuilder.tsx
│   │   ├── home
│   │   │   ├── Home.css
│   │   │   ├── Home.tsx
│   │   │   └── HomeHTML.tsx
│   │   ├── index
│   │   │   ├── Index.css
│   │   │   ├── IndexHTML.tsx
│   │   │   └── PageIndex.tsx
│   │   ├── login
│   │   │   ├── Login.css
│   │   │   ├── LoginHTML.tsx
│   │   │   └── LoginPage.tsx
│   │   ├── profile
│   │   │   ├── Profile.css
│   │   │   └── Profile.tsx
│   │   └── trade
│   │       ├── PageTrade.tsx
│   │       ├── Trade.css
│   │       └── TradeHTML.tsx
│   └── utils
│       └── db-sync.ts
├── tsconfig.json
└── vite.config.ts
```

## Código (intercalado)

# ProyectoReactTail
**index.html**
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
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```
## .vscode
## public-images
### cards
### ui
## src
**App.tsx**
```typescript
import { Routes, Route } from "react-router-dom";

// Importación de páginas , si quieres añadir una nueva página, crea el componente y añádelo aquí con su ruta correspondiente.
import Home from "./pages/home/Home";
import PageTrade from "./pages/trade/PageTrade";
import LoginPage from "./pages/login/LoginPage";
import Profile from "./pages/profile/Profile";
import PageIndex from "./pages/index/PageIndex";
import PageDeckBuilder from "./pages/deck/PageDeckBuilder";

// Ruras principales de la aplicación, cada una renderiza un componente específico cuando el usuario navega a esa ruta.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/trade" element={<PageTrade />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/index" element={<PageIndex />} />
      <Route path="/deck-builder" element={<PageDeckBuilder />} />
    </Routes>
  );
}


/*
         /\_/\
    ____/ o o \
  /~____  =-= /
 (______)__m_m)  ...
  Este es el componente principal de la aplicación React, que define las rutas para diferentes páginas utilizando React Router.
  Cada ruta está asociada a un componente específico que se renderiza cuando el usuario navega a esa ruta. 
  Por ejemplo, la ruta "/" renderiza el componente Home, mientras que "/trade" renderiza PageTrade, y así sucesivamente.
  Asegúrate de que los nombres de los archivos y las rutas coincidan con los componentes importados para evitar errores de importación.

 */
```
**global.d.ts**
```typescript
/// <reference types="vite/client" />

declare module '*.css';
```
**main.tsx**
```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './pages/Home/Home.css' // <--- Cambiado de './index.css' a './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
```
### components
#### common
**navbar.css**
```css
/* --- NAVBAR --- */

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

/* Grupo Izquierdo */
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

.nav-links a.active {
  background: var(--yellow);
}

.nav-links a:hover {
  background: var(--pink-light);
}

/* Grupo Derecho */
.nav-right-group {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: nowrap;
}

/* Shop */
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

.shop-btn:hover {
  background: var(--blue);
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--black);
}

/* Login */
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

.login-btn:hover {
  background: white;
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--black);
}

/* Perfil */
.user-profile-nav {
  display: flex;
  align-items: center;
  gap: 12px;
  background: white;
  border: var(--border-thick);
  height: 46px;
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

/* Logout */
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

/* DEV BUTTON */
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
  background: #ffeb3b;
  color: #000000;
  border-color: #000000;
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0px #000000;
}

.sync-dev-btn.spinning svg {
  animation: spin-sync 1.2s linear infinite;
}

@keyframes spin-sync {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Responsive */
@media (max-width: 1024px) {
  .navbar {
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }
}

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
**navbar.tsx**
```typescript
import { useEffect, useState, useRef } from 'react';
import { ShoppingCart, User, LogOut, RefreshCw } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import './navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const stopSyncRef = useRef(false);

  const isDev = profile?.username === "Catapulta_Dev";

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
      if (session?.user) getProfile(session.user.id);
      else setProfile(null);
    });

    const handleScroll = () => {
      const nav = document.querySelector(".navbar");
      if (window.scrollY > 50) nav?.classList.add("scrolled");
      else nav?.classList.remove("scrolled");
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      subscription.unsubscribe();
    };
  }, []);

  const syncDatabase = async () => {
    if (!isDev || isSyncing) return;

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
        
        const response = await fetch(apiUrl);
        if (response.ok) {
          const data = await response.json();
          const isPokemon = data.category === "Pokemon";
          const updateData: any = { illustrator: data.illustrator, rarity: data.rarity };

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
          
          const { error: updateError } = await supabase.from('cards_library').update(updateData).eq('id', card.id);
          if (!updateError) updatedCount++;
        }
      } catch (err) {
        console.error(`Error en ${card.id}:`, err);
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

  return (
    <nav className="navbar">
      <div className="nav-left-group">
        <div className="logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <img src="/public-images/ui/IconPage.png" alt="Logo" />
        </div>
        <ul className="nav-links">
          <li><Link to="/">HOME</Link></li>
          <li><Link to="/deck-builder">DECK BUILDER</Link></li>
          <li><Link to="/trade">TRADE</Link></li>
          <li><Link to="/index">INDEX</Link></li>
        </ul>
      </div>

      <div className="nav-right-group">
        {isDev && (
          <button 
            className={`sync-dev-btn ${isSyncing ? 'spinning' : ''}`} 
            onClick={syncDatabase}
            disabled={isSyncing}
          >
            <RefreshCw size={20} />
          </button>
        )}

        <a href="https://www.cardmarket.com" target="_blank" className="shop-btn">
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
              <span>{profile?.username || 'Trainer'}</span>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              <LogOut size={18} />
            </button>
          </>
        ) : (
          <button onClick={() => navigate('/login')} className="login-btn">
            <User size={18} /> LOGIN
          </button>
        )}
      </div>
    </nav>
  );
}
```
#### trade
**CreateTradeModal.tsx**
```typescript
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
```
### hooks
**useTradeLogic.ts**
```typescript
import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

export const useTradeLogic = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [libraryResults, setLibraryResults] = useState<any[]>([]);
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [trades, setTrades] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [activeTrade, setActiveTrade] = useState<any>(null);
  const [zoomedCard, setZoomedCard] = useState<{ src: string; alt: string; } | null>(null);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [showPostModal, setShowPostModal] = useState(false);
  const [postSearchTerm, setPostSearchTerm] = useState("");
  const [postSearchResults, setPostSearchResults] = useState<any[]>([]);
  const [cardToOffer, setCardToOffer] = useState<any>(null);
  const [lookingForText, setLookingForText] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const categoryTypes = ["Pokémon", "Item", "Supporter", "Pokémon Tool", "Stadium"];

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
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) getProfile(currentUser.id);
      else { setProfile(null); setMessages([]); }
    });
    return () => subscription.unsubscribe();
  }, [getProfile]);

  useEffect(() => {
    document.body.style.overflow = (activeTrade || zoomedCard || showPostModal || showFilterModal) ? 'hidden' : 'auto';
  }, [activeTrade, zoomedCard, showPostModal, showFilterModal]);

  const searchCards = useCallback(async (text: string, filters: string[]) => {
    setLoading(true);
    let query = supabase.from('cards_library').select('*');
    if (text) query = query.ilike('name', `%${text}%`);
    if (filters.length > 0) query = query.in('category', filters);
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
    const timer = setTimeout(() => { if (!selectedCard) searchCards(searchTerm, activeFilters); }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCard, activeFilters, searchCards]);

  useEffect(() => {
    const timer = setTimeout(() => { if (showPostModal) searchCardsForPost(postSearchTerm); }, 300);
    return () => clearTimeout(timer);
  }, [postSearchTerm, showPostModal, searchCardsForPost]);

  const handleProtectedAction = (action: () => void) => {
    if (!user) navigate('/login');
    else action();
  };

  const handleCardClick = (card: any) => { setSelectedCard(card); fetchTradesForCard(card.id); };
  const toggleFilter = (category: string) => { setActiveFilters(prev => prev.includes(category) ? prev.filter(t => t !== category) : [...prev, category]); };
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
      setShowPostModal(false); setCardToOffer(null); setLookingForText(""); setPostSearchTerm("");
      if (selectedCard?.id === cardToOffer.id) fetchTradesForCard(selectedCard.id);
    }
    setLoading(false);
  };

  const fetchMessages = useCallback(async (tradeId: string) => {
    if (!tradeId || !user) return;
    const { data, error } = await supabase
      .from('messages')
      .select('*, profiles!sender_id (username, avatar_url)')
      .eq('trade_id', tradeId)
      .order('created_at', { ascending: true });
    if (error) { console.error("Error fetching messages:", error.message); return; }
    const formattedMessages = data?.map((msg: any) => ({ ...msg, sender: msg.profiles }));
    setMessages(formattedMessages || []);
  }, [user]);

  useEffect(() => {
    if (!activeTrade) { setMessages([]); return; }
    fetchMessages(activeTrade.id);
    const channel = supabase
      .channel(`room:${activeTrade.id}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `trade_id=eq.${activeTrade.id}`
      }, () => { fetchMessages(activeTrade.id); })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [activeTrade, fetchMessages]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !user || !activeTrade) return;
    const messageText = newMessage;
    setNewMessage("");
    const isOwner = user.id === activeTrade.owner_id;
    const lastMessageFromOther = [...messages].reverse().find(m => m.sender_id !== user.id);
    const receiverId = isOwner ? (lastMessageFromOther?.sender_id || null) : activeTrade.owner_id;
    const { error } = await supabase.from('messages').insert({
      trade_id: activeTrade.id,
      sender_id: user.id,
      receiver_id: receiverId,
      content: messageText
    });
    if (error) { console.error("Error sending message:", error.message); setNewMessage(messageText); }
    else { fetchMessages(activeTrade.id); }
  };

  return {
    searchTerm, setSearchTerm, selectedCard, setSelectedCard, trades, loading,
    activeFilters, showFilterModal, setShowFilterModal, showPostModal, setShowPostModal,
    postSearchTerm, setPostSearchTerm, postSearchResults, cardToOffer, setCardToOffer,
    lookingForText, setLookingForText, activeTrade, setActiveTrade, zoomedCard,
    categoryTypes, handleProtectedAction, toggleFilter, handleCardClick,
    handleOpenZoom, handleCloseZoom, handlePublishOffer, libraryResults, 
    messages, newMessage, setNewMessage, sendMessage, user,
  };
};
```
### lib
**supabaseClient.ts**
```typescript
import { createClient } from '@supabase/supabase-js';

// Tu URL basada en tu Project ID
const supabaseUrl = 'https://kgxjrrofmtcghkaqkzfr.supabase.co';

// Tu clave anon que me acabas de pasar
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtneGpycm9mbXRjZ2hrYXFremZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAwNzI1MTAsImV4cCI6MjA4NTY0ODUxMH0.6KW1dVqjGbBT9qvnbTRQmcPtD3r2zQlr5nKBWoEBJFo';

export const supabase = createClient(supabaseUrl, supabaseKey);
```
### pages
#### deck
**DeckBuilder.css**
```css
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');

/* ─────────────────────────────────────────────────────────────
   ROOT & TOKENS
───────────────────────────────────────────────────────────── */
:root {
  --bg-base: #08090d;
  --bg-panel: #0e1018;
  --bg-card: #13161f;
  --bg-hover: #1a1e2a;
  --border: rgba(255,255,255,0.07);
  --border-glow: rgba(99,217,255,0.25);

  --accent-cyan: #63d9ff;
  --accent-gold: #ffd166;
  --accent-violet: #a78bfa;
  --accent-rose: #fb7185;
  --accent-green: #4ade80;

  --text-primary: #e8eaf0;
  --text-secondary: #7c8098;
  --text-dim: #3d4155;

  --left-w: 320px;
  --radius: 12px;
  --radius-sm: 6px;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

/* ─────────────────────────────────────────────────────────────
   LAYOUT ROOT
───────────────────────────────────────────────────────────── */
.db-root {
  display: flex;
  height: 100vh;
  width: 100vw;
  background: var(--bg-base);
  font-family: 'Rajdhani', sans-serif;
  color: var(--text-primary);
  overflow: hidden;
}

/* ─────────────────────────────────────────────────────────────
   LEFT PANEL
───────────────────────────────────────────────────────────── */
.db-left {
  width: var(--left-w);
  min-width: var(--left-w);
  background: var(--bg-panel);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.db-left-header {
  padding: 24px 20px 20px;
  border-bottom: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: linear-gradient(180deg, rgba(99,217,255,0.03) 0%, transparent 100%);
}

.db-logo-mark {
  font-size: 28px;
  color: var(--accent-cyan);
  filter: drop-shadow(0 0 8px var(--accent-cyan));
  line-height: 1;
}

.db-title {
  font-family: 'Space Mono', monospace;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: 0.08em;
  color: var(--text-primary);
}

.db-user-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}

.db-user-avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent-cyan), var(--accent-violet));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #000;
}

.db-user-name {
  font-size: 13px;
  color: var(--text-secondary);
  font-family: 'Space Mono', monospace;
  truncate: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  max-width: 180px;
}

/* Section label */
.db-section-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px 8px;
  font-size: 11px;
  font-family: 'Space Mono', monospace;
  letter-spacing: 0.12em;
  color: var(--text-dim);
}

.db-count-badge {
  background: rgba(99,217,255,0.1);
  color: var(--accent-cyan);
  border: 1px solid rgba(99,217,255,0.2);
  border-radius: 20px;
  padding: 1px 8px;
  font-size: 11px;
}

/* New deck button */
.db-new-btn {
  margin: 0 16px 4px;
  background: rgba(99,217,255,0.08);
  border: 1px dashed rgba(99,217,255,0.3);
  border-radius: var(--radius-sm);
  color: var(--accent-cyan);
  font-family: 'Rajdhani', sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.05em;
  padding: 9px 14px;
  cursor: pointer;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.2s, border-color 0.2s;
}
.db-new-btn:hover { background: rgba(99,217,255,0.14); border-color: var(--accent-cyan); }
.db-plus { font-size: 18px; line-height: 1; }

/* New deck form */
.db-new-form {
  margin: 0 16px 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  animation: slideDown 0.2s ease;
}
@keyframes slideDown { from { opacity:0; transform: translateY(-6px); } to { opacity:1; transform:none; } }

.db-input, .db-select, .db-search-input, .db-chat-input {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  font-family: 'Rajdhani', sans-serif;
  font-size: 14px;
  padding: 8px 12px;
  outline: none;
  transition: border-color 0.2s;
  width: 100%;
}
.db-input:focus, .db-select:focus, .db-search-input:focus, .db-chat-input:focus {
  border-color: var(--accent-cyan);
  box-shadow: 0 0 0 2px rgba(99,217,255,0.1);
}
.db-select { cursor: pointer; }
.db-select option { background: var(--bg-card); }

.db-confirm-btn {
  background: linear-gradient(135deg, var(--accent-cyan), var(--accent-violet));
  border: none;
  border-radius: var(--radius-sm);
  color: #000;
  font-family: 'Rajdhani', sans-serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.06em;
  padding: 8px;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.1s;
}
.db-confirm-btn:hover { opacity: 0.9; transform: scale(1.02); }

/* Deck list */
.db-deck-list {
  flex: 1;
  overflow-y: auto;
  padding: 4px 0 16px;
}
.db-deck-list::-webkit-scrollbar { width: 4px; }
.db-deck-list::-webkit-scrollbar-track { background: transparent; }
.db-deck-list::-webkit-scrollbar-thumb { background: var(--text-dim); border-radius: 4px; }

.db-deck-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  cursor: pointer;
  border-bottom: 1px solid var(--border);
  transition: background 0.15s;
  position: relative;
}
.db-deck-item:hover { background: var(--bg-hover); }

.db-deck-color-bar {
  width: 3px;
  height: 38px;
  border-radius: 2px;
  flex-shrink: 0;
  box-shadow: 0 0 6px currentColor;
}

.db-deck-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
  overflow: hidden;
}

.db-deck-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.db-deck-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.db-format-tag {
  background: rgba(167,139,250,0.12);
  border: 1px solid rgba(167,139,250,0.25);
  color: var(--accent-violet);
  border-radius: 4px;
  font-size: 10px;
  font-family: 'Space Mono', monospace;
  padding: 1px 6px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.db-card-count {
  font-size: 12px;
  color: var(--text-secondary);
  font-family: 'Space Mono', monospace;
}

.db-del-btn {
  background: transparent;
  border: none;
  color: var(--text-dim);
  cursor: pointer;
  font-size: 14px;
  padding: 4px;
  border-radius: 4px;
  transition: color 0.2s, background 0.2s;
  opacity: 0;
}
.db-deck-item:hover .db-del-btn { opacity: 1; }
.db-del-btn:hover { color: var(--accent-rose); background: rgba(251,113,133,0.1); }

/* Empty state */
.db-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 40px 20px;
  text-align: center;
  color: var(--text-dim);
  font-size: 14px;
  line-height: 1.6;
}
.db-empty-icon {
  font-size: 36px;
  opacity: 0.3;
  display: block;
}

/* Loading */
.db-loading-spinner {
  width: 24px;
  height: 24px;
  border: 2px solid var(--border);
  border-top-color: var(--accent-cyan);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  margin: 30px auto;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ─── DECK DETAIL ── */
.db-back-btn {
  background: none;
  border: none;
  color: var(--text-secondary);
  font-family: 'Rajdhani', sans-serif;
  font-size: 14px;
  cursor: pointer;
  padding: 14px 20px 8px;
  text-align: left;
  transition: color 0.2s;
  letter-spacing: 0.04em;
}
.db-back-btn:hover { color: var(--accent-cyan); }

.db-deck-header-detail {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 20px 14px;
  border-bottom: 1px solid var(--border);
}

.db-deck-color-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
  box-shadow: 0 0 8px currentColor;
}

.db-deck-title-detail {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
}

/* Tabs */
.db-tabs {
  display: flex;
  border-bottom: 1px solid var(--border);
}
.db-tab {
  flex: 1;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--text-secondary);
  font-family: 'Rajdhani', sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.06em;
  padding: 12px;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;
  text-transform: uppercase;
}
.db-tab.active {
  color: var(--accent-cyan);
  border-bottom-color: var(--accent-cyan);
}

/* Deck cards panel */
.db-deck-cards-panel {
  flex: 1;
  overflow-y: auto;
  padding: 8px 0 16px;
}
.db-deck-cards-panel::-webkit-scrollbar { width: 4px; }
.db-deck-cards-panel::-webkit-scrollbar-thumb { background: var(--text-dim); border-radius: 4px; }

.db-card-group { margin-bottom: 8px; }

.db-group-label {
  display: flex;
  justify-content: space-between;
  padding: 6px 20px 4px;
  font-size: 11px;
  font-family: 'Space Mono', monospace;
  letter-spacing: 0.1em;
  color: var(--text-dim);
  text-transform: uppercase;
}
.db-group-count {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 0 6px;
  font-size: 10px;
}

.db-card-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 16px;
  cursor: pointer;
  border-radius: var(--radius-sm);
  margin: 0 8px;
  transition: background 0.15s;
}
.db-card-row:hover { background: var(--bg-hover); }

.db-card-thumb {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  background: var(--bg-card);
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border);
}
.db-card-thumb img { width: 100%; height: 100%; object-fit: cover; }
.db-card-placeholder { font-size: 18px; color: var(--text-dim); }

.db-card-row-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: hidden;
}
.db-card-row-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.db-card-row-type {
  font-size: 11px;
  color: var(--text-secondary);
  font-family: 'Space Mono', monospace;
}

.db-card-qty {
  font-family: 'Space Mono', monospace;
  font-size: 13px;
  color: var(--accent-gold);
  min-width: 24px;
  text-align: right;
}

.db-remove-btn {
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 4px;
  color: var(--text-dim);
  cursor: pointer;
  font-size: 16px;
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  opacity: 0;
  line-height: 1;
}
.db-card-row:hover .db-remove-btn { opacity: 1; }
.db-remove-btn:hover { color: var(--accent-rose); border-color: var(--accent-rose); background: rgba(251,113,133,0.1); }

/* Library panel */
.db-library-panel {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px 16px;
}
.db-library-panel::-webkit-scrollbar { width: 4px; }
.db-library-panel::-webkit-scrollbar-thumb { background: var(--text-dim); border-radius: 4px; }

.db-library-grid {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.db-lib-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg-card);
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
}
.db-lib-card:hover { border-color: var(--border-glow); background: var(--bg-hover); }

.db-lib-card-img {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--bg-base);
  display: flex;
  align-items: center;
  justify-content: center;
}
.db-lib-card-img img { width: 100%; height: 100%; object-fit: cover; }
.db-lib-placeholder {
  font-size: 20px;
  color: var(--text-dim);
  font-weight: 700;
}

.db-lib-card-info {
  flex: 1;
  overflow: hidden;
}
.db-lib-card-name {
  display: block;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.db-lib-card-type {
  display: block;
  font-size: 11px;
  color: var(--text-secondary);
  font-family: 'Space Mono', monospace;
}

.db-add-card-btn {
  background: rgba(74,222,128,0.1);
  border: 1px solid rgba(74,222,128,0.25);
  border-radius: 6px;
  color: var(--accent-green);
  cursor: pointer;
  font-size: 18px;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  flex-shrink: 0;
}
.db-add-card-btn:hover { background: rgba(74,222,128,0.2); border-color: var(--accent-green); }

/* ─────────────────────────────────────────────────────────────
   RIGHT PANEL – AI
───────────────────────────────────────────────────────────── */
.db-right {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: radial-gradient(ellipse at 60% 0%, rgba(99,217,255,0.04) 0%, transparent 60%),
              radial-gradient(ellipse at 10% 100%, rgba(167,139,250,0.05) 0%, transparent 50%),
              var(--bg-base);
  position: relative;
}

/* AI Header */
.db-ai-header {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 20px 32px;
  border-bottom: 1px solid var(--border);
  background: rgba(99,217,255,0.02);
}

/* 3D AI Orb */
.db-ai-orb-wrapper {
  flex-shrink: 0;
}

.db-ai-orb {
  width: 72px;
  height: 72px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.db-orb-core {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #a8f0ff, var(--accent-cyan) 40%, #0066ff);
  box-shadow: 0 0 20px var(--accent-cyan), 0 0 40px rgba(99,217,255,0.3), inset 0 0 10px rgba(255,255,255,0.2);
  animation: orbPulse 3s ease-in-out infinite;
  z-index: 2;
  position: relative;
}
@keyframes orbPulse {
  0%, 100% { transform: scale(1); box-shadow: 0 0 20px var(--accent-cyan), 0 0 40px rgba(99,217,255,0.3); }
  50% { transform: scale(1.08); box-shadow: 0 0 30px var(--accent-cyan), 0 0 60px rgba(99,217,255,0.4); }
}

.db-orb-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(99,217,255,0.3);
  top: 50%; left: 50%;
  transform: translate(-50%, -50%) rotateX(70deg);
}
.db-ring-1 { width: 50px; height: 50px; animation: spin 4s linear infinite; }
.db-ring-2 { width: 64px; height: 64px; border-color: rgba(167,139,250,0.25); animation: spin 7s linear infinite reverse; }
.db-ring-3 { width: 72px; height: 72px; border-color: rgba(255,209,102,0.15); animation: spin 11s linear infinite; }

.db-orb-particles { position: absolute; width: 100%; height: 100%; }
.db-particle {
  position: absolute;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--accent-cyan);
  top: 50%; left: 50%;
  animation: orbit calc(3s + var(--i, 0) * 0.5s) linear infinite;
  transform-origin: 0 0;
}
@keyframes orbit {
  from { transform: rotate(calc(var(--i, 0) * 45deg)) translateX(34px) scale(1); opacity: 1; }
  50% { opacity: 0.4; }
  to { transform: rotate(calc(var(--i, 0) * 45deg + 360deg)) translateX(34px) scale(0.8); opacity: 1; }
}

.db-ai-title-block { flex: 1; }

.db-ai-name {
  font-family: 'Space Mono', monospace;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 1;
  color: var(--text-primary);
}
.db-ai-name-accent { color: var(--accent-cyan); }

.db-ai-subtitle {
  font-size: 12px;
  color: var(--text-secondary);
  font-family: 'Space Mono', monospace;
  margin-top: 4px;
  letter-spacing: 0.04em;
}

.db-meta-stats {
  display: flex;
  gap: 16px;
}

.db-stat-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 8px 14px;
  min-width: 80px;
}
.db-stat-value {
  font-family: 'Space Mono', monospace;
  font-size: 16px;
  font-weight: 700;
  color: var(--accent-gold);
}
.db-stat-label {
  font-size: 10px;
  color: var(--text-dim);
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

/* Suggestion pills */
.db-suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 14px 32px;
  border-bottom: 1px solid var(--border);
}

.db-suggestion-pill {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 20px;
  color: var(--text-secondary);
  font-family: 'Rajdhani', sans-serif;
  font-size: 13px;
  padding: 6px 14px;
  cursor: pointer;
  transition: all 0.2s;
}
.db-suggestion-pill:hover {
  border-color: var(--accent-cyan);
  color: var(--accent-cyan);
  background: rgba(99,217,255,0.06);
}

/* Chat area */
.db-chat-area {
  flex: 1;
  overflow-y: auto;
  padding: 20px 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.db-chat-area::-webkit-scrollbar { width: 4px; }
.db-chat-area::-webkit-scrollbar-thumb { background: var(--text-dim); border-radius: 4px; }

.db-msg {
  display: flex;
  gap: 12px;
  max-width: 80%;
  animation: msgIn 0.25s ease;
}
@keyframes msgIn { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform:none; } }

.db-msg-ai { align-self: flex-start; }
.db-msg-user { align-self: flex-end; flex-direction: row-reverse; }

.db-msg-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(99,217,255,0.2), rgba(167,139,250,0.2));
  border: 1px solid rgba(99,217,255,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: var(--accent-cyan);
  flex-shrink: 0;
}

.db-msg-bubble {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 12px 16px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--text-primary);
}
.db-msg-user .db-msg-bubble {
  background: rgba(99,217,255,0.08);
  border-color: rgba(99,217,255,0.2);
  color: var(--text-primary);
}

/* Typing indicator */
.db-msg-typing {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 14px 18px;
}
.db-msg-typing span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent-cyan);
  animation: typingBounce 1.2s ease-in-out infinite;
  opacity: 0.6;
}
.db-msg-typing span:nth-child(2) { animation-delay: 0.2s; }
.db-msg-typing span:nth-child(3) { animation-delay: 0.4s; }
@keyframes typingBounce {
  0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
  40% { transform: translateY(-6px); opacity: 1; }
}

/* Chat input */
.db-chat-input-row {
  display: flex;
  gap: 10px;
  padding: 16px 32px 20px;
  border-top: 1px solid var(--border);
}

.db-chat-input {
  flex: 1;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 24px;
  padding: 12px 20px;
  font-size: 15px;
}
.db-chat-input:focus { border-color: rgba(99,217,255,0.4); }
.db-chat-input:disabled { opacity: 0.5; cursor: not-allowed; }

.db-send-btn {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent-cyan), var(--accent-violet));
  border: none;
  color: #000;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.15s, opacity 0.2s;
  box-shadow: 0 0 12px rgba(99,217,255,0.3);
}
.db-send-btn:hover:not(:disabled) { transform: scale(1.08); }
.db-send-btn:disabled { opacity: 0.3; cursor: not-allowed; }

/* ─────────────────────────────────────────────────────────────
   CARD ZOOM MODAL
───────────────────────────────────────────────────────────── */
.db-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.75);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  animation: fadeIn 0.2s ease;
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

.db-modal-card {
  background: var(--bg-panel);
  border: 1px solid var(--border-glow);
  border-radius: 20px;
  box-shadow: 0 0 60px rgba(99,217,255,0.15);
  padding: 28px;
  width: 360px;
  max-width: 90vw;
  position: relative;
  animation: modalIn 0.25s ease;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
@keyframes modalIn { from { opacity:0; transform: scale(0.94) translateY(10px); } to { opacity:1; transform:none; } }

.db-modal-close {
  position: absolute;
  top: 14px; right: 16px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 50%;
  color: var(--text-secondary);
  cursor: pointer;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  transition: all 0.2s;
}
.db-modal-close:hover { color: var(--accent-rose); border-color: var(--accent-rose); }

.db-modal-img {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-card);
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border);
}
.db-modal-img img { width: 100%; height: auto; display: block; }
.db-modal-placeholder {
  font-size: 72px;
  color: var(--text-dim);
  font-weight: 700;
}

.db-modal-info h3 {
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.db-modal-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}

.db-tag {
  background: rgba(99,217,255,0.1);
  border: 1px solid rgba(99,217,255,0.2);
  color: var(--accent-cyan);
  border-radius: 6px;
  font-size: 12px;
  font-family: 'Space Mono', monospace;
  padding: 3px 10px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.db-tag-cat {
  background: rgba(167,139,250,0.1);
  border-color: rgba(167,139,250,0.2);
  color: var(--accent-violet);
}

.db-modal-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.7;
}

/* ─────────────────────────────────────────────────────────────
   RESPONSIVE
───────────────────────────────────────────────────────────── */
@media (max-width: 768px) {
  .db-root { flex-direction: column; }
  .db-left { width: 100%; min-width: unset; height: 50vh; border-right: none; border-bottom: 1px solid var(--border); }
  .db-meta-stats { display: none; }
  .db-ai-header { padding: 14px 16px; }
  .db-chat-area, .db-suggestions { padding-left: 16px; padding-right: 16px; }
  .db-chat-input-row { padding: 12px 16px 14px; }
}
```
**DeckBuilderHTML.tsx**
```typescript
import { useState, useRef, useEffect } from 'react';

interface Props {
  user: any;
  profile: any;
  navigate: (path: string) => void;
  decks: any[];
  selectedDeck: any;
  deckCards: any[];
  loadingDecks: boolean;
  loadingCards: boolean;
  onOpenDeck: (deck: any) => void;
  onCreateDeck: (name: string, format: string) => void;
  onDeleteDeck: (id: string) => void;
  onAddCard: (card: any) => void;
  onRemoveCard: (deckCardId: string) => void;
  onBackToDecks: () => void;
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  libraryResults: any[];
  loadingLibrary: boolean;
  aiMessages: { role: 'user' | 'ai'; text: string }[];
  aiInput: string;
  setAiInput: (v: string) => void;
  aiLoading: boolean;
  onSendAi: () => void;
  zoomedCard: any;
  setZoomedCard: (c: any) => void;
}

export default function DeckBuilderHTML({
  user, profile, navigate,
  decks, selectedDeck, deckCards, loadingDecks, loadingCards,
  onOpenDeck, onCreateDeck, onDeleteDeck, onAddCard, onRemoveCard, onBackToDecks,
  searchTerm, setSearchTerm, libraryResults, loadingLibrary,
  aiMessages, aiInput, setAiInput, aiLoading, onSendAi,
  zoomedCard, setZoomedCard
}: Props) {
  const [showNewDeck, setShowNewDeck] = useState(false);
  const [newDeckName, setNewDeckName] = useState('');
  const [newDeckFormat, setNewDeckFormat] = useState('Standard');
  const [activeTab, setActiveTab] = useState<'deck' | 'library'>('deck');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages]);

  const handleCreateDeck = () => {
    if (!newDeckName.trim()) return;
    onCreateDeck(newDeckName.trim(), newDeckFormat);
    setNewDeckName('');
    setShowNewDeck(false);
  };

  // Group deck cards by type for display
  const groupedCards = deckCards.reduce((acc: Record<string, any[]>, dc: any) => {
    const type = dc.cards_library?.type || dc.cards_library?.category || 'Otros';
    if (!acc[type]) acc[type] = [];
    acc[type].push(dc);
    return acc;
  }, {});

  const totalCards = deckCards.reduce((sum, dc) => sum + (dc.quantity || 1), 0);

  // Simulated meta stats for AI panel decoration
  const metaStats = [
    { label: 'Torneos analizados', value: '2,847' },
    { label: 'Mazos en meta', value: '134' },
    { label: 'Actualización', value: 'Hoy' },
  ];

  return (
    <div className="db-root">
      {/* ── LEFT PANEL: Deck Manager ─────────────────────────────── */}
      <aside className="db-left">
        <div className="db-left-header">
          <span className="db-logo-mark">◈</span>
          <h1 className="db-title">DECK<br/>FORGE</h1>
          {user && (
            <div className="db-user-badge">
              <span className="db-user-avatar">{(profile?.username || user.email)?.[0]?.toUpperCase()}</span>
              <span className="db-user-name">{profile?.username || user.email}</span>
            </div>
          )}
        </div>

        {!selectedDeck ? (
          /* ── BOX LIST VIEW ── */
          <>
            <div className="db-section-label">
              <span>MIS MAZOS</span>
              <span className="db-count-badge">{decks.length}</span>
            </div>

            <button className="db-new-btn" onClick={() => setShowNewDeck(!showNewDeck)}>
              <span className="db-plus">＋</span> Nuevo Mazo
            </button>

            {showNewDeck && (
              <div className="db-new-form">
                <input
                  className="db-input"
                  placeholder="Nombre del mazo..."
                  value={newDeckName}
                  onChange={e => setNewDeckName(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleCreateDeck()}
                />
                <select
                  className="db-select"
                  value={newDeckFormat}
                  onChange={e => setNewDeckFormat(e.target.value)}
                >
                  {['Standard', 'Expanded', 'Legacy', 'Draft', 'Limited'].map(f => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
                <button className="db-confirm-btn" onClick={handleCreateDeck}>Crear</button>
              </div>
            )}

            <div className="db-deck-list">
              {loadingDecks && <div className="db-loading-spinner" />}
              {!loadingDecks && decks.length === 0 && (
                <div className="db-empty-state">
                  <span className="db-empty-icon">⬡</span>
                  <p>No tienes mazos aún.<br/>¡Crea tu primer mazo!</p>
                </div>
              )}
              {decks.map(deck => (
                <div key={deck.id} className="db-deck-item" onClick={() => onOpenDeck(deck)}>
                  <div className="db-deck-color-bar" style={{ background: stringToColor(deck.name) }} />
                  <div className="db-deck-info">
                    <span className="db-deck-name">{deck.name}</span>
                    <span className="db-deck-meta">
                      <span className="db-format-tag">{deck.format || 'Standard'}</span>
                      <span className="db-card-count">{deck.card_count || 0} cartas</span>
                    </span>
                  </div>
                  <div className="db-deck-actions">
                    <button
                      className="db-del-btn"
                      onClick={e => { e.stopPropagation(); onDeleteDeck(deck.id); }}
                      title="Eliminar mazo"
                    >✕</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* ── DECK DETAIL VIEW ── */
          <>
            <button className="db-back-btn" onClick={onBackToDecks}>
              ← Volver a mazos
            </button>
            <div className="db-deck-header-detail">
              <div className="db-deck-color-dot" style={{ background: stringToColor(selectedDeck.name) }} />
              <div>
                <h2 className="db-deck-title-detail">{selectedDeck.name}</h2>
                <span className="db-format-tag">{selectedDeck.format || 'Standard'}</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="db-tabs">
              <button className={`db-tab ${activeTab === 'deck' ? 'active' : ''}`} onClick={() => setActiveTab('deck')}>
                Mazo ({totalCards})
              </button>
              <button className={`db-tab ${activeTab === 'library' ? 'active' : ''}`} onClick={() => setActiveTab('library')}>
                Biblioteca
              </button>
            </div>

            {activeTab === 'deck' ? (
              /* ── DECK CARDS ── */
              <div className="db-deck-cards-panel">
                {loadingCards && <div className="db-loading-spinner" />}
                {!loadingCards && deckCards.length === 0 && (
                  <div className="db-empty-state">
                    <span className="db-empty-icon">⬡</span>
                    <p>Mazo vacío.<br/>Agrega cartas desde la Biblioteca.</p>
                  </div>
                )}
                {Object.entries(groupedCards).map(([type, cards]) => (
                  <div key={type} className="db-card-group">
                    <div className="db-group-label">
                      <span>{type}</span>
                      <span className="db-group-count">{cards.length}</span>
                    </div>
                    {cards.map((dc: any) => (
                      <div key={dc.id} className="db-card-row" onClick={() => setZoomedCard(dc.cards_library)}>
                        <div className="db-card-thumb">
                          {dc.cards_library?.image_url
                            ? <img src={dc.cards_library.image_url} alt={dc.cards_library?.name} />
                            : <span className="db-card-placeholder">?</span>
                          }
                        </div>
                        <div className="db-card-row-info">
                          <span className="db-card-row-name">{dc.cards_library?.name || 'Carta'}</span>
                          <span className="db-card-row-type">{dc.cards_library?.type || ''}</span>
                        </div>
                        <span className="db-card-qty">×{dc.quantity || 1}</span>
                        <button
                          className="db-remove-btn"
                          onClick={e => { e.stopPropagation(); onRemoveCard(dc.id); }}
                        >−</button>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              /* ── LIBRARY SEARCH ── */
              <div className="db-library-panel">
                <input
                  className="db-search-input"
                  placeholder="Buscar cartas..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
                <div className="db-library-grid">
                  {loadingLibrary && <div className="db-loading-spinner" />}
                  {libraryResults.map((card: any) => (
                    <div key={card.id} className="db-lib-card" onClick={() => setZoomedCard(card)}>
                      <div className="db-lib-card-img">
                        {card.image_url
                          ? <img src={card.image_url} alt={card.name} />
                          : <span className="db-lib-placeholder">{card.name?.[0] || '?'}</span>
                        }
                      </div>
                      <div className="db-lib-card-info">
                        <span className="db-lib-card-name">{card.name}</span>
                        <span className="db-lib-card-type">{card.type || card.category}</span>
                      </div>
                      <button
                        className="db-add-card-btn"
                        onClick={e => { e.stopPropagation(); onAddCard(card); }}
                      >＋</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </aside>

      {/* ── RIGHT PANEL: AI Assistant ─────────────────────────────── */}
      <main className="db-right">
        {/* AI Header */}
        <div className="db-ai-header">
          <div className="db-ai-orb-wrapper">
            <div className="db-ai-orb">
              <div className="db-orb-core" />
              <div className="db-orb-ring db-ring-1" />
              <div className="db-orb-ring db-ring-2" />
              <div className="db-orb-ring db-ring-3" />
              <div className="db-orb-particles">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="db-particle" style={{ '--i': i } as any} />
                ))}
              </div>
            </div>
          </div>
          <div className="db-ai-title-block">
            <h2 className="db-ai-name">ORACLE<span className="db-ai-name-accent">.AI</span></h2>
            <p className="db-ai-subtitle">Meta Intelligence · Análisis de mazos · Rankings globales</p>
          </div>
          <div className="db-meta-stats">
            {metaStats.map(s => (
              <div key={s.label} className="db-stat-chip">
                <span className="db-stat-value">{s.value}</span>
                <span className="db-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Suggested questions */}
        <div className="db-suggestions">
          {[
            '¿Cuál es el mazo más jugado en torneos?',
            '¿Qué cartas dominan el meta actual?',
            'Analiza mi mazo actual',
            '¿Mejores combos competitivos?',
          ].map(q => (
            <button key={q} className="db-suggestion-pill" onClick={() => setAiInput(q)}>
              {q}
            </button>
          ))}
        </div>

        {/* Chat area */}
        <div className="db-chat-area">
          {aiMessages.map((msg, i) => (
            <div key={i} className={`db-msg db-msg-${msg.role}`}>
              {msg.role === 'ai' && (
                <div className="db-msg-avatar">
                  <span>◈</span>
                </div>
              )}
              <div className="db-msg-bubble">
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
          {aiLoading && (
            <div className="db-msg db-msg-ai">
              <div className="db-msg-avatar"><span>◈</span></div>
              <div className="db-msg-bubble db-msg-typing">
                <span /><span /><span />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div className="db-chat-input-row">
          <input
            className="db-chat-input"
            placeholder="Pregunta sobre mazos, meta, rankings..."
            value={aiInput}
            onChange={e => setAiInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && onSendAi()}
            disabled={aiLoading}
          />
          <button className="db-send-btn" onClick={onSendAi} disabled={aiLoading || !aiInput.trim()}>
            <span>↑</span>
          </button>
        </div>
      </main>

      {/* ── CARD ZOOM MODAL ─────────────────────────────────────── */}
      {zoomedCard && (
        <div className="db-modal-overlay" onClick={() => setZoomedCard(null)}>
          <div className="db-modal-card" onClick={e => e.stopPropagation()}>
            <button className="db-modal-close" onClick={() => setZoomedCard(null)}>✕</button>
            <div className="db-modal-img">
              {zoomedCard.image_url
                ? <img src={zoomedCard.image_url} alt={zoomedCard.name} />
                : <div className="db-modal-placeholder">{zoomedCard.name?.[0] || '?'}</div>
              }
            </div>
            <div className="db-modal-info">
              <h3>{zoomedCard.name}</h3>
              <div className="db-modal-tags">
                {zoomedCard.type && <span className="db-tag">{zoomedCard.type}</span>}
                {zoomedCard.category && <span className="db-tag db-tag-cat">{zoomedCard.category}</span>}
              </div>
              {zoomedCard.description && <p className="db-modal-desc">{zoomedCard.description}</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Utility: name → consistent color
function stringToColor(str: string = '') {
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 70%, 55%)`;
}
```
**PageDeckBuilder.tsx**
```typescript
import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import DeckBuilderHTML from './DeckBuilderHTML';
import './DeckBuilder.css';

export default function PageDeckBuilder() {
  const navigate = useNavigate();

  // Auth
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);

  // Decks (boxes) state
  const [decks, setDecks] = useState<any[]>([]);
  const [selectedDeck, setSelectedDeck] = useState<any>(null);
  const [deckCards, setDeckCards] = useState<any[]>([]);
  const [loadingDecks, setLoadingDecks] = useState(false);
  const [loadingCards, setLoadingCards] = useState(false);

  // Card library for search
  const [searchTerm, setSearchTerm] = useState('');
  const [libraryResults, setLibraryResults] = useState<any[]>([]);
  const [loadingLibrary, setLoadingLibrary] = useState(false);

  // AI assistant
  const [aiMessages, setAiMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: '¡Hola! Soy tu asistente de mazos. Puedo decirte qué mazos son más populares, qué cartas dominan el meta o ayudarte a construir tu estrategia. ¿Qué quieres saber?' }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Modal
  const [zoomedCard, setZoomedCard] = useState<any>(null);

  // ─── Auth ────────────────────────────────────────────────────────────────────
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
  }, [getProfile]);

  // ─── Fetch Decks ──────────────────────────────────────────────────────────────
  const fetchDecks = useCallback(async () => {
    if (!user) return;
    setLoadingDecks(true);
    const { data } = await supabase
      .from('decks')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    setDecks(data || []);
    setLoadingDecks(false);
  }, [user]);

  useEffect(() => {
    if (user) fetchDecks();
  }, [user, fetchDecks]);

  // ─── Open Deck → load cards ───────────────────────────────────────────────────
  const openDeck = useCallback(async (deck: any) => {
    setSelectedDeck(deck);
    setLoadingCards(true);
    const { data } = await supabase
      .from('deck_cards')
      .select('*, cards_library(*)')
      .eq('deck_id', deck.id)
      .order('id', { ascending: true });
    setDeckCards(data || []);
    setLoadingCards(false);
  }, []);

  // ─── Create Deck ──────────────────────────────────────────────────────────────
  const createDeck = useCallback(async (name: string, format: string) => {
    if (!user) return;
    const { data } = await supabase
      .from('decks')
      .insert({ user_id: user.id, name, format, card_count: 0 })
      .select()
      .single();
    if (data) {
      setDecks(prev => [data, ...prev]);
    }
  }, [user]);

  // ─── Delete Deck ──────────────────────────────────────────────────────────────
  const deleteDeck = useCallback(async (deckId: string) => {
    await supabase.from('deck_cards').delete().eq('deck_id', deckId);
    await supabase.from('decks').delete().eq('id', deckId);
    setDecks(prev => prev.filter(d => d.id !== deckId));
    if (selectedDeck?.id === deckId) {
      setSelectedDeck(null);
      setDeckCards([]);
    }
  }, [selectedDeck]);

  // ─── Add card to deck ─────────────────────────────────────────────────────────
  const addCardToDeck = useCallback(async (card: any) => {
    if (!selectedDeck) return;
    const { data } = await supabase
      .from('deck_cards')
      .insert({ deck_id: selectedDeck.id, card_id: card.id, quantity: 1 })
      .select('*, cards_library(*)')
      .single();
    if (data) {
      setDeckCards(prev => [...prev, data]);
      await supabase.from('decks').update({ card_count: deckCards.length + 1 }).eq('id', selectedDeck.id);
    }
  }, [selectedDeck, deckCards]);

  // ─── Remove card from deck ────────────────────────────────────────────────────
  const removeCardFromDeck = useCallback(async (deckCardId: string) => {
    await supabase.from('deck_cards').delete().eq('id', deckCardId);
    setDeckCards(prev => prev.filter(dc => dc.id !== deckCardId));
  }, []);

  // ─── Search library ───────────────────────────────────────────────────────────
  const searchCards = useCallback(async (text: string) => {
    setLoadingLibrary(true);
    let query = supabase.from('cards_library').select('*');
    if (text) query = query.or(`name.ilike.%${text}%,type.ilike.%${text}%,category.ilike.%${text}%`);
    const { data } = await query.order('id', { ascending: true }).limit(60);
    setLibraryResults(data || []);
    setLoadingLibrary(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => searchCards(searchTerm), 400);
    return () => clearTimeout(timer);
  }, [searchTerm, searchCards]);

  // ─── AI Assistant ─────────────────────────────────────────────────────────────
  const sendAiMessage = useCallback(async () => {
    if (!aiInput.trim() || aiLoading) return;
    const userMsg = aiInput.trim();
    setAiInput('');
    setAiMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setAiLoading(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `Eres un experto asistente de juegos de cartas coleccionables (TCG). 
Conoces profundamente meta-análisis, rankings globales, mazos populares y estrategias competitivas.
Responde siempre en español, de forma concisa y útil.
Simula tener acceso a datos de torneos y rankings globales actualizados.
Si te preguntan por mazos específicos, sugiere cartas clave, estrategias y porcentaje de uso en el meta.`,
          messages: [
            ...aiMessages.map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text })),
            { role: 'user', content: userMsg }
          ]
        })
      });
      const data = await response.json();
      const reply = data.content?.[0]?.text || 'No pude obtener una respuesta.';
      setAiMessages(prev => [...prev, { role: 'ai', text: reply }]);
    } catch {
      setAiMessages(prev => [...prev, { role: 'ai', text: 'Error al conectar con el asistente. Intenta de nuevo.' }]);
    }
    setAiLoading(false);
  }, [aiInput, aiLoading, aiMessages]);

  return (
    <DeckBuilderHTML
      user={user}
      profile={profile}
      navigate={navigate}
      // Decks
      decks={decks}
      selectedDeck={selectedDeck}
      deckCards={deckCards}
      loadingDecks={loadingDecks}
      loadingCards={loadingCards}
      onOpenDeck={openDeck}
      onCreateDeck={createDeck}
      onDeleteDeck={deleteDeck}
      onAddCard={addCardToDeck}
      onRemoveCard={removeCardFromDeck}
      onBackToDecks={() => { setSelectedDeck(null); setDeckCards([]); }}
      // Library
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      libraryResults={libraryResults}
      loadingLibrary={loadingLibrary}
      // AI
      aiMessages={aiMessages}
      aiInput={aiInput}
      setAiInput={setAiInput}
      aiLoading={aiLoading}
      onSendAi={sendAiMessage}
      // Modal
      zoomedCard={zoomedCard}
      setZoomedCard={setZoomedCard}
    />
  );
}
```
#### home
**Home.css**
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
**Home.tsx**
```typescript
import { useEffect, useState } from 'react';
import HomeHTML from './HomeHTML';

// Definición de tipos para mayor claridad y seguridad
interface Slide {
  label: string;
  title: string;
  bubbleWidth: string;
  date?: string;
  volcarona: string;
  ribombee: string;
  featuredCard: string[];
  gradient: string;
}

interface SelectedCard {
  src: string;
  alt: string;
}

// Mover los datos fuera del componente evita que se redeclaren en cada render
const SLIDES: Slide[] = [
  {
    label: "Llega el nuevo set:",
    title: "Desfile de Ensueño",
    bubbleWidth: "500px",
    date: "Del 29 de enero de 2026 a las 01:00 UTC al 31 de febrero de 2026 a las 05:59 UTC",
    volcarona: "public-images/ui/volcarona.png",
    ribombee: "public-images/ui/ribombee.png",
    featuredCard: ["MegaMawileEx.png", "MegaGardevoirEx.png"],
    gradient: "radial-gradient(circle at 70% 50%, #900BBD 0%, #170557 100%)"
  },
  {
    label: "Evento Especial Limitado:",
    title: "Mega Latios ex llega al juego",
    bubbleWidth: "580px",
    date: "Del 11 de enero de 2026 a las 06:00 UTC al 21 de enero de 2026 a las 05:59 UTC",
    volcarona: "public-images/ui/volcarona.png",
    ribombee: "public-images/ui/ribombee.png",
    featuredCard: ["MegaLatiosex.png"],
    gradient: "radial-gradient(circle at 70% 50%, #00d2ff 0%, #001f3f 100%)"
  },
  {
    label: "Nuevas cartas inmersivas:",
    title: "Mega Gardevoir Ex y Meowth",
    bubbleWidth: "550px",
    volcarona: "public-images/ui/volcarona.png",
    ribombee: "public-images/ui/ribombee.png",
    featuredCard: ["MeowthI.png" , "MegaGardevoirExInmersive.png"],
    gradient: "radial-gradient(23.62% 46.56% at 70.99% 53.44%, #46324D 29.81%, rgba(29, 28, 31, 0.5) 100%)"
  },
  {
    label: "Nuevas cartas corona:",
    title: "Meloetta y Poncho Protector",
    bubbleWidth: "550px",
    volcarona: "public-images/ui/volcarona.png",
    ribombee: "public-images/ui/ribombee.png",
    featuredCard: ["MeloettaCrown.png" , "ProtectivePonchoCrown.png"],
    gradient: "radial-gradient(circle at 70% 50%, #FFD700 0%, #B87333 40%, #2B1B0E 100%)"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCard, setSelectedCard] = useState<SelectedCard | null>(null);

  useEffect(() => {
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
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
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
    <HomeHTML 
      slides={SLIDES}
      currentSlide={currentSlide}
      selectedCard={selectedCard}
      nextSlide={nextSlide}
      prevSlide={prevSlide}
      goToSlide={goToSlide}
      handleCardClick={handleCardClick}
      closeCardModal={closeCardModal}
    />
  );
}
```
**HomeHTML.tsx**
```typescript
import { ChevronLeft, ChevronRight, X, Palette, Monitor, BookOpen } from 'lucide-react';
import Navbar from '../../components/common/navbar.tsx';

interface HomeHTMLProps {
  slides: any[];
  currentSlide: number;
  selectedCard: { src: string; alt: string } | null;
  nextSlide: () => void;
  prevSlide: () => void;
  goToSlide: (index: number) => void;
  handleCardClick: (src: string, alt: string) => void;
  closeCardModal: () => void;
}

export default function HomeHTML({
  slides,
  currentSlide,
  selectedCard,
  nextSlide,
  prevSlide,
  goToSlide,
  handleCardClick,
  closeCardModal
}: HomeHTMLProps) {
  return (
    <div className="antialiased font-space">
      <Navbar />

      {/* Hero Slider Section */}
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
                        <div className="bubble-black-small">
                          <div className="skew-text"><p>{slide.date.split(' al ')[0]}</p></div>
                        </div>
                        {slide.date.includes(' al ') && (
                          <div className="bubble-black-small alt">
                            <div className="skew-text"><p>al {slide.date.split(' al ')[1]}</p></div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <div className="visuals-container">
                  <div className="cards-stack">
                    {slide.featuredCard.map((card: string, cIdx: number) => (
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

      {/* Expertise Section */}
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

      {/* Footer */}
      <footer className="footer-retro">
        <div className="footer-content">
          <div className="flex flex-col items-start">
            <img src="/public-images/IconPage.png" alt="Footer Logo" style={{ width: '140px', height: '140px' }} className="mb-6 brightness-0 invert object-contain" />
            <p className="text-xl max-w-md font-medium leading-tight">Estudio creativo enfocado en visuales de alto contraste y estética retro-futurista.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 AYELET STUDIO</span>
          <span>VALENCIA, ES</span>
        </div>
      </footer>

      {/* Zoom Modal */}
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
#### index
**Index.css**
```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;500;700;800;900&family=Syne:wght@700;800&display=swap');

/* --- BASE & VARIABLES --- */
:root {
  --neo-black: #000000;
  --neo-white: #ffffff;
  --neo-yellow: #ffeb3b;
  --neo-red: #ff4b4b;
}

.idx-wrapper { 
  background: #ffffff; 
  min-height: 100vh; 
  padding-top: 140px; 
  font-family: 'Space Grotesk', sans-serif; 
  color: var(--neo-black); 
}

.idx-container { 
  max-width: 1200px; 
  margin: 0 auto; 
  padding: 0 20px 50px; 
}

/* --- HEADER --- */
.idx-header { text-align: center; margin-bottom: 50px; }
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
  background: var(--neo-yellow); 
  color: #000; 
  display: inline-block; 
  padding: 4px 12px; 
  font-weight: 900; 
  font-size: 0.8rem; 
  border: 3px solid #000; 
  text-transform: uppercase; 
}

/* --- FILTROS & SEARCH --- */
.idx-toolbar-group { display: flex; flex-direction: column; align-items: center; gap: 25px; margin-bottom: 60px; }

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

.idx-filter-bar { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }

.idx-filter-btn { 
  background: #fff; 
  border: 3px solid #000; 
  padding: 8px 16px; 
  font-weight: 900; 
  font-size: 0.75rem; 
  text-transform: uppercase; 
  cursor: pointer; 
  box-shadow: 4px 4px 0 #000; 
  transition: 0.2s; 
}

.idx-filter-btn.active { 
  background: var(--neo-yellow); 
  transform: translate(2px, 2px); 
  box-shadow: 0 0 0 #000; 
}

/* --- GRID --- */
.idx-grid { 
  display: grid; 
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); 
  gap: 35px; 
}

.idx-card-item { 
  position: relative; 
  cursor: pointer; 
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
}

.idx-card-item:hover { transform: translateY(-10px); }

.idx-card-img { 
  width: 100%; 
  display: block; 
  filter: drop-shadow(0 5px 15px rgba(0,0,0,0.1)); 
}

.idx-card-overlay {
  position: absolute; 
  inset: 0;
  display: flex; 
  align-items: center; 
  justify-content: center;
  opacity: 0; 
  transition: opacity 0.2s ease;
  background: rgba(255, 255, 255, 0.2);
}

.idx-overlay-box {
  background: #000; 
  color: #fff;
  padding: 12px 20px;
  display: flex; 
  align-items: center; 
  gap: 10px;
  font-weight: 900; 
  font-size: 0.75rem;
  text-transform: uppercase;
  border: 2px solid #fff;
  box-shadow: 6px 6px 0 rgba(0,0,0,0.3);
}

.idx-card-item:hover .idx-card-overlay { opacity: 1; }

/* --- MODAL DE DETALLES --- */
.idx-modal-overlay { 
  position: fixed; 
  inset: 0; 
  background: rgba(0, 0, 0, 0.4); 
  backdrop-filter: blur(10px); 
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
  height: 85vh; 
  border: 6px solid #000; 
  box-shadow: 20px 20px 0 #000; 
  position: relative; 
  display: flex; 
  overflow: hidden; 
}

.idx-modal-layout { 
  display: grid; 
  grid-template-columns: 1fr 1.3fr; 
  width: 100%; 
}

.idx-modal-visual { 
  padding: 40px; 
  background: #f8f8f8; 
  border-right: 6px solid #000; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  position: relative;
}

.idx-modal-img-wrapper { 
  position: relative; 
  width: 100%; 
  max-width: 350px; 
  cursor: zoom-in; 
}

.idx-modal-img { 
  width: 100%; 
  display: block; 
  filter: drop-shadow(0 15px 30px rgba(0,0,0,0.15)); 
}

.idx-zoom-hint { 
  position: absolute; inset: 0; background: rgba(0,0,0,0.5); 
  display: flex; flex-direction: column; align-items: center; justify-content: center; 
  color: #fff; opacity: 0; transition: opacity 0.3s; font-weight: 900; gap: 10px; border-radius: 15px;
}
.idx-modal-img-wrapper:hover .idx-zoom-hint { opacity: 1; }

/* BOTÓN CERRAR "X" NEO-BRUTALISTA */
.idx-modal-close-btn { 
  position: absolute;
  top: 15px; 
  right: 15px; 
  background: #000; 
  color: #fff; 
  border: 3px solid #000;
  width: 45px;
  height: 45px;
  cursor: pointer; 
  z-index: 5000;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.2s;
  box-shadow: 4px 4px 0 rgba(0,0,0,0.2);
}

.idx-modal-close-btn:hover { 
  background: var(--neo-red); 
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 #000;
}

/* --- AREA DE DATOS --- */
.idx-modal-data { 
  padding: 40px; 
  display: flex; 
  flex-direction: column; 
  overflow: hidden; 
}

.idx-hp-val { font-size: 2.2rem; font-weight: 900; font-style: italic; }
.idx-badge { background: var(--neo-yellow); border: 3px solid #000; padding: 6px 14px; font-weight: 900; font-size: 0.75rem; text-transform: uppercase; margin-bottom: 10px; display: inline-block; }
.idx-modal-name { font-family: 'Syne', sans-serif; font-size: 3rem; font-weight: 800; line-height: 1; margin-top: 5px; }
.idx-modal-divider { width: 60px; height: 6px; background: #000; margin: 20px 0; }

.modal-scroll-area { flex: 1; overflow-y: auto; padding-right: 15px; }

/* BLOQUES DE CARTAS POKÉMON */
.ability-container, .attack-container { 
  margin-bottom: 30px; 
  padding: 20px; 
  border: 4px solid #000; 
  background: #fff; 
  box-shadow: 6px 6px 0 #000; 
}

.ability-container { box-shadow: 6px 6px 0 var(--neo-red); }

.energy-dot { width: 14px; height: 14px; border-radius: 50%; border: 2px solid #000; display: inline-block; margin-right: 4px; }
.dot-fire { background: #ff4422; } .dot-water { background: #3399ff; } .dot-grass { background: #77cc55; } .dot-lightning { background: #ffcc33; } .dot-psychic { background: #a455a4; } .dot-fighting { background: #a55433; } .dot-colorless { background: #ccccbb; }

.attack-effect, .ability-effect { 
  font-size: 0.9rem; 
  font-weight: 600; 
  line-height: 1.5; 
  color: #333; 
  border-top: 1px dashed #ddd; 
  padding-top: 12px; 
  margin-top: 8px; 
}

.idx-modal-stats-grid { 
  display: grid; 
  grid-template-columns: repeat(3, 1fr); 
  gap: 15px; 
  margin: 30px 0; 
  border-top: 4px solid #000; 
  padding-top: 20px; 
}

.stat-box { background: #f0f0f0; padding: 12px; text-align: center; border: 3px solid #000; }
.stat-label { display: block; font-size: 0.6rem; font-weight: 900; color: #999; text-transform: uppercase; }
.stat-value { font-size: 0.8rem; font-weight: 900; text-transform: uppercase; }

/* --- CENTRADO PARA SUPPORTER, ITEM, STADIUM --- */
.trainer-content {
  display: flex;
  flex-direction: column;
  align-items: center; /* Centrado horizontal */
  justify-content: center; /* Centrado vertical si hay espacio */
  text-align: center;
  height: 100%;
  min-height: 200px;
}

.trainer-meta-info {
  font-weight: 900;
  text-transform: uppercase;
  color: #666;
  margin-bottom: 15px;
}

.trainer-desc-box { 
  background: #f0f7ff; 
  border: 4px solid #000; 
  padding: 30px; 
  box-shadow: 8px 8px 0 #000; 
  width: 100%;
}

.trainer-desc-box p { 
  font-size: 1.15rem; 
  font-weight: 700; 
  line-height: 1.6; 
  font-style: italic; 
  margin: 0;
}

/* --- FOOTER DEL MODAL --- */
.idx-modal-footer { 
  margin-top: 20px; 
  padding-top: 20px; 
  border-top: 4px solid #000; 
  display: flex; 
  flex-direction: column; 
  gap: 15px; 
}

.idx-market-btn { 
  background: #000; 
  color: #fff; 
  border: none; 
  padding: 18px; 
  font-weight: 900; 
  font-size: 1rem; 
  cursor: pointer; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  gap: 10px; 
  transition: 0.2s; 
}

.idx-market-btn:hover { background: var(--neo-yellow); color: #000; }

/* --- ZOOM (QUITADO FONDO BLANCO) --- */
.card-zoom-overlay { 
  position: fixed; 
  inset: 0; 
  background: rgba(0, 0, 0, 0.9); /* Fondo oscuro profundo */
  backdrop-filter: blur(15px); 
  z-index: 9999; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  cursor: zoom-out;
}

.card-zoom-image { 
  max-height: 92vh; 
  max-width: 90vw;
  object-fit: contain;
  background: transparent !important; /* Asegura que no haya fondo blanco */
  filter: drop-shadow(0 0 30px rgba(255,255,255,0.1)); /* Sutil brillo para separar del fondo negro */
  animation: zoomIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.zoom-close {
  position: fixed;
  top: 30px;
  right: 30px;
  background: var(--neo-white);
  color: #000;
  border: 4px solid #000;
  padding: 10px;
}

@keyframes zoomIn {
  from { transform: scale(0.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

/* --- RESPONSIVE --- */
@media (max-width: 900px) {
  .idx-modal-layout { grid-template-columns: 1fr; }
  .idx-modal-content { height: 95vh; overflow-y: auto; flex-direction: column; }
  .idx-modal-visual { border-right: none; border-bottom: 6px solid #000; padding: 20px; }
  .idx-modal-name { font-size: 2.2rem; }
}
```
**IndexHTML.tsx**
```typescript
import { Search, X, Info, ArrowRight, Maximize2 } from 'lucide-react';
import { NavigateFunction } from 'react-router-dom';
import Navbar from '../../components/common/navbar';

interface IndexHTMLProps {
  searchTerm: string; setSearchTerm: (val: string) => void;
  selectedCategory: string; setSelectedCategory: (val: string) => void;
  libraryResults: any[]; loading: boolean;
  selectedCard: any; setSelectedCard: (val: any) => void;
  isZoomed: boolean; setIsZoomed: (val: boolean) => void;
  navigate: NavigateFunction;
}

export default function IndexHTML({
  searchTerm, setSearchTerm, selectedCategory, setSelectedCategory,
  libraryResults, loading, selectedCard, setSelectedCard,
  isZoomed, setIsZoomed, navigate
}: IndexHTMLProps) {

  // Se ha eliminado "Energy" de las categorías
  const categories = ["All", "Pokémon", "Supporter", "Item", "Stadium"];
  
  const ensureArray = (data: any) => Array.isArray(data) ? data : [];

  return (
    <div className="idx-wrapper" style={{ minHeight: '100vh', backgroundColor: '#f4f4f7' }}>
      <Navbar />

      <main className="idx-container" style={{ 
        display: 'flex', 
        gap: '40px', 
        padding: '40px 20px', 
        maxWidth: '1400px', 
        margin: '0 auto', 
        alignItems: 'flex-start' 
      }}>
        
        {/* --- BLOQUE IZQUIERDO: FILTROS --- */}
        <aside className="idx-sidebar" style={{ 
          width: '260px', 
          flexShrink: 0, 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '12px',
          position: 'sticky',
          top: '100px' 
        }}>
          <div style={{ paddingBottom: '10px', borderBottom: '2px solid #ddd', marginBottom: '10px' }}>
            <h2 style={{ fontSize: '14px', fontWeight: 900, color: '#333', letterSpacing: '1.5px', margin: 0 }}>CATEGORIES</h2>
          </div>
          
          <div className="idx-filter-bar" style={{ display: 'flex', flexDirection: 'column', gap: '8px', background: 'transparent', padding: 0 }}>
            {categories.map((cat) => (
              <button 
                key={cat} 
                className={`idx-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
                style={{ 
                  width: '100%', 
                  textAlign: 'left', 
                  padding: '12px 20px', 
                  borderRadius: '10px',
                  justifyContent: 'flex-start',
                  fontSize: '13px',
                  fontWeight: 'bold',
                  letterSpacing: '1px'
                }}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </aside>

        {/* --- BLOQUE DERECHO: BÚSQUEDA Y GRID --- */}
        <section className="idx-main-content" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '25px' }}>
          
          <header className="idx-header" style={{ textAlign: 'left', padding: 0 }}>
            <h1 className="idx-title" style={{ margin: 0, fontSize: '28px' }}>CARD INDEX</h1>
            <p className="idx-subtitle" style={{ margin: '5px 0 0 0' }}>EXPLORE THE COMPLETE POKÉMON DATABASE</p>
          </header>

          <section className="idx-toolbar-group" style={{ margin: 0 }}>
            <div className="idx-search-box" style={{ width: '100%', maxWidth: 'none', padding: '5px 15px', borderRadius: '14px', backgroundColor: '#fff', border: '1px solid #ddd' }}>
              <Search size={22} className="idx-search-icon" style={{ color: '#aaa' }} />
              <input 
                type="text" 
                placeholder="SEARCH BY NAME, TYPE OR SET..." 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)}
                className="idx-input"
                style={{ width: '100%', fontSize: '16px', padding: '12px' }}
              />
            </div>
          </section>

          <div className="idx-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
            gap: '20px' 
          }}>
            {loading ? (
              <div className="idx-loader" style={{ gridColumn: '1 / -1', padding: '100px 0' }}>
                <div className="tr-spinner-small"></div>
              </div>
            ) : (
              libraryResults.map((card) => (
                <div key={card.id} className="idx-card-item" onClick={() => setSelectedCard(card)} style={{ margin: 0 }}>
                  <img src={card.image_url} alt={card.name} className="idx-card-img" loading="lazy" />
                  <div className="idx-card-overlay">
                    <div className="idx-overlay-box"><Info size={16} /> <span>DETAILS</span></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      {/* --- MODAL DE DETALLES --- */}
      {selectedCard && (
        <div className="idx-modal-overlay" onClick={() => setSelectedCard(null)}>
          <div className="idx-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="idx-modal-close-btn" onClick={() => setSelectedCard(null)}><X size={32} /></button>
            <div className="idx-modal-layout">
              <div className="idx-modal-visual">
                <div className="idx-modal-img-wrapper" onClick={() => setIsZoomed(true)}>
                    <img src={selectedCard.image_url} alt={selectedCard.name} className="idx-modal-img" />
                    <div className="idx-zoom-hint"><Maximize2 size={32} strokeWidth={3} /> <span>CLICK TO EXPAND</span></div>
                </div>
              </div>
              
              <div className="idx-modal-data">
                <div className="idx-data-header-row">
                  <div className="idx-badge">{selectedCard.category || "Card"}</div>
                  {selectedCard.hp && <span className="idx-hp-val"><small>HP</small>{selectedCard.hp}</span>}
                </div>
                <h2 className="idx-modal-name">{selectedCard.name}</h2>
                <div className="idx-modal-divider"></div>
                
                <div className="modal-scroll-area">
                  {selectedCard.category === 'Pokémon' || selectedCard.hp ? (
                    <>
                      <p className="idx-metadata-line">{selectedCard.stage} • {selectedCard.local_set} • {selectedCard.type}</p>
                      {ensureArray(selectedCard.abilities).map((ability: any, i: number) => (
                        <div key={`ab-${i}`} className="ability-container">
                          <div className="ability-header"><span className="ability-badge">Ability</span> <span className="ability-name">{ability.name}</span></div>
                          <p className="ability-effect">{ability.effect}</p>
                        </div>
                      ))}
                      {ensureArray(selectedCard.attacks).map((atk: any, i: number) => (
                        <div key={`atk-${i}`} className="attack-container">
                          <div className="attack-header">
                            <div className="attack-cost-group">
                               {ensureArray(atk.cost).map((c: string, ci: number) => <span key={ci} className={`energy-dot dot-${c.toLowerCase()}`} title={c}></span>)}
                               <span className="attack-name">{atk.name}</span>
                            </div>
                            <span className="attack-damage">{atk.damage}</span>
                          </div>
                          {atk.effect && <p className="attack-effect">{atk.effect}</p>}
                        </div>
                      ))}
                      <div className="idx-modal-stats-grid">
                        <div className="stat-box"><span className="stat-label">Weakness</span><span className="stat-value">{ensureArray(selectedCard.weaknesses)[0]?.type || "None"}</span></div>
                        <div className="stat-box"><span className="stat-label">Retreat</span><span className="stat-value">{Number(selectedCard.retreat) > 0 ? "★ ".repeat(selectedCard.retreat) : "Free"}</span></div>
                        <div className="stat-box"><span className="stat-label">Rarity</span><span className="stat-value">{selectedCard.rarity}</span></div>
                      </div>
                    </>
                  ) : (
                    <div className="trainer-content">
                      <p className="trainer-meta-info">{selectedCard.category} • {selectedCard.local_set}</p>
                      <div className="trainer-desc-box"><p>{selectedCard.effect || selectedCard.description}</p></div>
                    </div>
                  )}
                </div>
                <div className="idx-modal-footer">
                    <div className="idx-illustrator-tag">Illus. {selectedCard.illustrator} | {selectedCard.id}</div>
                    <button className="idx-market-btn" onClick={() => navigate('/trade')}>FIND IN MARKET <ArrowRight size={18} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- SUPER ZOOM MODAL --- */}
      {isZoomed && selectedCard && (
        <div className="card-zoom-overlay" onClick={() => setIsZoomed(false)}>
          <img src={selectedCard.image_url} alt={selectedCard.name} className="card-zoom-image" />
          <button className="idx-modal-close-btn zoom-close" onClick={() => setIsZoomed(false)}><X size={40} /></button>
        </div>
      )}
    </div>
  );
}
```
**PageIndex.tsx**
```typescript
import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient'; 
import IndexHTML from './IndexHTML';
import './Index.css';

export default function PageIndex() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [libraryResults, setLibraryResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [isZoomed, setIsZoomed] = useState(false);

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
  }, [getProfile]);

  const searchCards = useCallback(async (text: string, category: string) => {
    setLoading(true);
    let query = supabase.from('cards_library').select('*');
    
    if (text) {
      query = query.or(`name.ilike.%${text}%,type.ilike.%${text}%,category.ilike.%${text}%`);
    }
    if (category !== "All") {
      query = query.eq('category', category);
    }

    const { data } = await query.order('id', { ascending: true }).limit(100);
    setLibraryResults(data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => searchCards(searchTerm, selectedCategory), 400);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, searchCards]);

  return (
    <IndexHTML 
      searchTerm={searchTerm} setSearchTerm={setSearchTerm}
      selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
      libraryResults={libraryResults} loading={loading}
      selectedCard={selectedCard} setSelectedCard={setSelectedCard}
      isZoomed={isZoomed} setIsZoomed={setIsZoomed}
      navigate={navigate}
    />
  );
}
```
#### login
**Login.css**
```css
/* --- LOGIN PAGE STYLES --- */

/* Contenedor principal para centrar el login */
.login-screen-container {
  min-height: 100vh;
  /* El degradado sutil ayuda si la imagen de fondo no carga */
  background: #1a1a1a; 
  background-image: url('../public-images/ui/bg-login.jpg'); 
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
**LoginHTML.tsx**
```typescript
import { Mail, Lock, UserPlus, LogIn, ArrowLeft, AlertCircle } from 'lucide-react';
import { NavigateFunction } from 'react-router-dom';
import './Login.css';

interface LoginHTMLProps {
  loading: boolean;
  isRegister: boolean;
  email: string;
  password: string;
  error: string | null;
  setEmail: (val: string) => void;
  setPassword: (val: string) => void;
  setIsRegister: (val: boolean) => void;
  handleAuth: (e: React.FormEvent) => void;
  navigate: NavigateFunction;
}

export default function LoginHTML({
  loading, isRegister, email, password, error,
  setEmail, setPassword, setIsRegister, handleAuth, navigate
}: LoginHTMLProps) {
  return (
    <div className="login-screen-container">
      <button onClick={() => navigate('/')} className="back-home-link">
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
                type="email" required className="login-input"
                placeholder="ash@pallet.town"
                value={email} onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="login-label">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={20} />
              <input 
                type="password" required className="login-input"
                placeholder="••••••••"
                value={password} onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div className="error-banner">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="login-submit-btn">
            {loading ? 'SYNCING...' : isRegister ? (
              <><UserPlus size={20} /> REGISTER</>
            ) : (
              <><LogIn size={20} /> ENTER</>
            )}
          </button>
        </form>

        <div className="text-center">
          <button 
            onClick={() => setIsRegister(!isRegister)} 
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
**LoginPage.tsx**
```typescript
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import LoginHTML from './LoginHTML';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const from = location.state?.from?.pathname || "/";

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (password.length < 6) {
      setError("LA CONTRASEÑA DEBE TENER AL MENOS 6 CARACTERES.");
      setLoading(false);
      return;
    }

    try {
      if (isRegister) {
        const { data, error: signUpError } = await supabase.auth.signUp({ 
          email, 
          password,
          options: { data: { username: email.split('@')[0] } }
        });
        if (signUpError) throw signUpError;
        if (data.user) {
          alert("¡ENTRENADOR REGISTRADO! BIENVENIDO AL CLUB.");
          navigate(from, { replace: true });
        }
      } else {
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
      const msg = err.message.toLowerCase();
      if (msg.includes("rate limit")) setError("DEMASIADOS INTENTOS.");
      else if (msg.includes("already registered")) setError("ESTE EMAIL YA TIENE UNA CUENTA.");
      else if (msg.includes("invalid login")) setError("EMAIL O PASSWORD INCORRECTOS.");
      else if (msg.includes("confirmation")) setError("DEBES CONFIRMAR TU EMAIL.");
      else setError(err.message.toUpperCase());
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginHTML 
      loading={loading}
      isRegister={isRegister}
      email={email}
      password={password}
      error={error}
      setEmail={setEmail}
      setPassword={setPassword}
      setIsRegister={setIsRegister}
      handleAuth={handleAuth}
      navigate={navigate}
    />
  );
}
```
#### profile
**Profile.css**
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
**Profile.tsx**
```typescript
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';
import { 
  Camera, Save, Search, Plus, X, 
  LogOut 
} from 'lucide-react';
import './/Profile.css';
import Navbar from '../../components/common/navbar';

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
      <Navbar />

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
#### trade
**PageTrade.tsx**
```typescript
import { useTradeLogic } from '../../hooks/useTradeLogic';
import TradeView from './TradeHTML';

export default function PageTrade() {
  const logic = useTradeLogic();
  
  // Pasamos toda la lógica como props
  return <TradeView {...logic} />;
}
```
**Trade.css**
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

/* CORREGIDO: GRID DE RESULTADOS */
.post-search-results { 
  display: grid; 
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); 
  gap: 15px; 
  background: #f5f5f5; 
  padding: 20px; 
  margin-bottom: 25px; 
  max-height: 350px;
  overflow-y: auto;
}

.post-search-results img { 
  width: 100%; 
  height: auto;
  cursor: pointer; 
  transition: 0.2s; 
}

.post-search-results img:hover { transform: scale(1.05); border-color: #000; }

/* CORREGIDO: SELECTED CARD PREVIEW */
.selected-card-preview { 
  display: flex; 
  align-items: center; 
  gap: 20px; 
  padding: 15px; 
  margin-bottom: 30px; 
  background: #fff;
  box-shadow: 6px 6px 0 #ffeb3b;
  width: 100%;
  overflow: hidden;
}

.selected-card-preview img { 
  width: 90px; 
  height: auto;
  flex-shrink: 0;
}

.selected-card-info {
  flex: 1;
  min-width: 0;
}

.selected-card-info h4 {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  text-transform: uppercase;
  font-size: 1.1rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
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
  padding: 10px;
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

/* --- CHANGE CARD BUTTON --- */

/* Si usas la clase personalizada en el HTML */
.change-card-trigger {
  background: #ff5252; /* Rojo vibrante */
  color: #fff;
  border: 3px solid #000;
  padding: 4px 10px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  text-decoration: none; /* Quitamos el underline aburrido */
  cursor: pointer;
  box-shadow: 3px 3px 0 #000;
  transition: all 0.1s;
  display: inline-block;
  margin-top: 8px;
}

.change-card-trigger:hover {
  background: #000;
  color: #ff5252;
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0 #000;
}

.change-card-trigger:active {
  transform: translate(2px, 2px);
  box-shadow: 0px 0px 0 #000;
}

/* OPCIÓN AMARILLA (Recomendada para coherencia visual con tu Login/Active links) */
.change-card-btn-alt {
  background: #ffeb3b;
  color: #000;
  border: 2px solid #000;
  padding: 4px 8px;
  font-size: 10px;
  font-weight: 900;
  text-transform: uppercase;
  box-shadow: 2px 2px 0 #000;
  cursor: pointer;
  transition: 0.1s;
}

.change-card-btn-alt:hover {
  background: #fff;
  transform: translate(-1px, -1px);
  box-shadow: 3px 3px 0 #000;
}

/* Esto asegura que el contenedor permita ver el contenido */
.chat-messages {
  display: flex;
  flex-direction: column;
  padding: 20px;
  gap: 15px;
  overflow-y: auto;
  max-height: 100%; /* Importante para el scroll */
}

.msg-wrapper {
  display: flex;
  width: 100%;
}

.msg-me { justify-content: flex-end; }
.msg-them { justify-content: flex-start; }

.msg-bubble {
  max-width: 70%;
  padding: 10px 15px;
  border: 2px solid #000; /* Estilo marcado como tu UI */
  background: #fff;
  box-shadow: 4px 4px 0px #000; /* Efecto retro/neubrutalista */
}

.outgoing {
  background: #ffff00; /* Amarillo para tus mensajes */
}

.msg-text {
  margin: 0;
  font-weight: bold;
  font-size: 12px;
  text-transform: uppercase;
}
```
**TradeHTML.tsx**
```typescript
import { Search, MessageSquare, Repeat, ArrowLeft, Filter, Plus, X, Send, Check, Maximize2 } from 'lucide-react';
import Navbar from '../../components/common/navbar';
import './Trade.css';

export default function TradeView(props: any) {
  const {
    searchTerm, setSearchTerm, selectedCard, setSelectedCard, trades, loading,
    activeFilters, setActiveFilters, showFilterModal, setShowFilterModal, showPostModal, setShowPostModal,
    postSearchTerm, setPostSearchTerm, postSearchResults, cardToOffer, setCardToOffer,
    lookingForText, setLookingForText, activeTrade, setActiveTrade, zoomedCard,
    categoryTypes, handleProtectedAction, toggleFilter, handleCardClick,
    handleOpenZoom, handleCloseZoom, handlePublishOffer, libraryResults, messages, newMessage, setNewMessage, sendMessage, user
  } = props;

  return (
    <div className="tr-wrapper" style={{ minHeight: '100vh', backgroundColor: '#f4f4f7' }}>
      <Navbar />
      
      {/* Contenedor Principal con Max-Width y Centrado */}
      <main className="tr-container" style={{ 
        display: 'flex', 
        gap: '40px', // Separación mayor entre bloques
        padding: '40px 20px', 
        maxWidth: '1400px', 
        margin: '0 auto', 
        alignItems: 'flex-start' 
      }}>
        
        {/* --- BLOQUE IZQUIERDO: ACCIONES --- */}
        <aside className="tr-sidebar" style={{ 
          width: '280px', 
          flexShrink: 0, 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '16px',
          position: 'sticky',
          top: '100px' // Se mantiene visible al hacer scroll
        }}>
          <div style={{ paddingBottom: '10px', borderBottom: '2px solid #ddd', marginBottom: '10px' }}>
            <h2 style={{ fontSize: '14px', fontWeight: 900, color: '#333', letterSpacing: '1.5px', margin: 0 }}>DASHBOARD</h2>
          </div>
          
          <button 
            className={`tr-btn-util ${activeFilters.length > 0 ? 'active-filter-highlight' : ''}`} 
            onClick={() => setShowFilterModal(true)}
            style={{ width: '100%', justifyContent: 'center', padding: '15px', borderRadius: '12px', fontSize: '13px' }}
          >
            <Filter size={18} /> {activeFilters.length > 0 ? `FILTERS (${activeFilters.length})` : 'FILTER'}
          </button>
          
          <button 
            className="tr-btn-main" 
            onClick={() => handleProtectedAction(() => setShowPostModal(true))}
            style={{ width: '100%', justifyContent: 'center', padding: '15px', borderRadius: '12px', fontSize: '13px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          >
            <Plus size={18} /> POST OFFER
          </button>

          <div style={{ 
            marginTop: '30px', 
            padding: '20px', 
            backgroundColor: '#fff', 
            borderRadius: '16px', 
            border: '1px solid #e0e0e0',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '11px', color: '#777', lineHeight: '1.4', margin: 0 }}>
              Use the filters to find specific expansions or card types.
            </p>
          </div>
        </aside>

        {/* --- BLOQUE DERECHO: BÚSQUEDA Y CONTENIDO --- */}
        <section className="tr-main-content" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '25px' }}>
          
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 className="tr-main-title" style={{ margin: 0, fontSize: '28px' }}>
              {selectedCard ? selectedCard.name : "CARD MARKET"}
            </h1>
            {selectedCard && (
              <button onClick={() => setSelectedCard(null)} className="tr-back-link" style={{ fontSize: '12px', fontWeight: 'bold' }}>
                <ArrowLeft size={16} /> BACK TO SEARCH
              </button>
            )}
          </header>

          {/* Barra de Búsqueda con más padding */}
          <div className="tr-toolbar">
            <div className="tr-search-box-small" style={{ width: '100%', maxWidth: 'none', padding: '5px 15px', borderRadius: '14px', backgroundColor: '#fff', border: '1px solid #ddd' }}>
              <Search size={22} className="tr-search-icon" style={{ color: '#aaa' }} />
              <input 
                type="text" 
                placeholder="SEARCH FOR A POKÉMON..." 
                value={searchTerm} 
                onChange={(e) => { setSearchTerm(e.target.value); if (selectedCard) setSelectedCard(null); }} 
                className="tr-input-mini"
                style={{ width: '100%', fontSize: '16px', padding: '12px' }}
              />
            </div>
          </div>

          {/* Contenedor de Resultados con Separación Grid */}
          <div className={selectedCard ? "tr-list-view" : "tr-gallery-view"} style={{ gap: '25px' }}>
            {loading && !showPostModal && !showFilterModal ? (
              <div className="tr-centered-content"><div className="tr-spinner-small"></div></div>
            ) : !selectedCard ? (
              libraryResults.map((card: any) => (
                <img 
                  key={card.id} 
                  src={card.image_url} 
                  alt={card.name} 
                  className="tr-card-pure" 
                  onClick={() => handleCardClick(card)} 
                  style={{ transition: 'transform 0.2s', cursor: 'pointer' }}
                />
              ))
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {trades.length > 0 ? (
                  trades.map((offer: any) => (
                    <div key={offer.id} className="tr-trade-row" style={{ padding: '20px', borderRadius: '16px' }}>
                      <div className="tr-row-user"><span className="user-tag">@{offer.owner_name}</span></div>
                      <div className="tr-row-info">
                        <div className="tr-info-item"><Repeat size={14} /> <span>GIVING: <strong>{selectedCard.name}</strong></span></div>
                        <div className="tr-info-item"><MessageSquare size={14} /> <span>WANTS: <strong>{offer.looking_for_text || "OFFERS"}</strong></span></div>
                      </div>
                      <button className="tr-row-btn" onClick={() => handleProtectedAction(() => setActiveTrade(offer))}>CONTACT</button>
                    </div>
                  ))
                ) : <div className="tr-centered-content" style={{ padding: '50px', color: '#888' }}>NO OFFERS FOUND FOR THIS CARD.</div>}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* --- MODALES (Filtros, Post, Chat) --- */}
      {/* (Mantengo la lógica de los modales igual que en el anterior para no romper el funcionamiento) */}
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
                {categoryTypes.map((cat: any) => (
                  <div key={cat} onClick={() => toggleFilter(cat)} className={`filter-selectable-item ${activeFilters.includes(cat) ? 'active' : ''}`}>
                    <span>{cat.toUpperCase()}</span>{activeFilters.includes(cat) && <Check size={18} />}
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
                <div className="post-search-results">{postSearchResults.map((card: any) => <img key={card.id} src={card.image_url} onClick={() => setCardToOffer(card)} />)}</div>
              )}
              {cardToOffer && (
                <div className="selected-card-preview">
                  <img src={cardToOffer.image_url} alt="To offer" />
                  <div className="flex-1">
                    <p className="font-black uppercase">{cardToOffer.name}</p>
                    <button className="text-[10px] text-red-600 underline change-card-trigger" onClick={() => setCardToOffer(null)}>Change Card</button>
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

      {activeTrade && (
        <div className="chat-overlay">
          <div className="chat-backdrop" onClick={() => setActiveTrade(null)}></div>
          <div className="chat-side-panel">
            <div className="chat-info-section">
              <div className="info-header"><h3>TRADE DETAILS</h3><span className="user-tag yellow">@{activeTrade.owner_name}</span></div>
              <div className="info-card-display" onClick={() => handleOpenZoom(selectedCard.image_url, selectedCard.name)}>
                <p className="tr-label">OFFERING (CLICK TO ZOOM):</p>
                <div className="card-zoom-wrapper-mini">
                  <img src={selectedCard.image_url} alt="Offering" className="img-mini-detail" />
                  <div className="zoom-hint"><Maximize2 size={20} /></div>
                </div>
              </div>
              <div className="info-wishlist"><p className="tr-label">WISHLIST / WANTS:</p><div className="wishlist-text-box">{activeTrade.looking_for_text || "OPEN TO OFFERS"}</div></div>
            </div>

            <div className="chat-box-section">
              <div className="chat-header">
                <div className="chat-header-left"><span className="chat-status-dot"></span><span>CONVERSATION</span></div>
                <button className="close-chat-btn" onClick={() => setActiveTrade(null)}><X size={24} /></button>
              </div>

              <div className="chat-messages">
                <div className="msg-system">DISCUSSION ABOUT {selectedCard?.name}</div>
                {messages && messages.length > 0 ? (
                  messages.map((msg: any) => {
                    const isMe = msg.sender_id === user?.id;
                    const avatarUrl = msg.sender?.avatar_url || 'https://via.placeholder.com/150';
                    return (
                      <div 
                        key={msg.id} 
                        className={`msg-wrapper ${isMe ? 'msg-me' : 'msg-them'}`}
                        style={{ display: 'flex', flexDirection: isMe ? 'row-reverse' : 'row', alignItems: 'flex-end', gap: '10px', marginBottom: '16px' }}
                      >
                        <img 
                          src={avatarUrl} 
                          alt="profile" 
                          style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flexShrink: 0 }} 
                        />
                        <div className={`msg-bubble ${isMe ? 'outgoing' : 'incoming'}`} style={{ margin: 0, position: 'relative' }}>
                          {!isMe && (
                            <span style={{ display: 'block', fontSize: '9px', fontWeight: 900, marginBottom: '2px', color: '#ffcb05', textShadow: '1px 1px 0px #3b4cca' }}>
                              {msg.sender?.username?.toUpperCase()}
                            </span>
                          )}
                          <p className="msg-text" style={{ wordBreak: 'break-word' }}>{msg.content}</p>
                          <span className="msg-time">
                            {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center text-gray-500 text-[10px] mt-4 font-bold uppercase tracking-widest">
                    NO MESSAGES YET. START THE CONVERSATION!
                  </div>
                )}
              </div>

              <div className="chat-input-area">
                <input
                  type="text"
                  placeholder="WRITE A MESSAGE..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                />
                <button className="tr-btn-main" onClick={sendMessage}>
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {zoomedCard && (
        <div className="card-zoom-overlay" onClick={handleCloseZoom}>
          <img src={zoomedCard.src} alt={zoomedCard.alt} className="card-zoom-image" />
        </div>
      )}
    </div>
  );
}
```
### utils
**db-sync.ts**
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