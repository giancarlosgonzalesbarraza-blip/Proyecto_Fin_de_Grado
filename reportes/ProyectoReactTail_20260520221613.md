# Reporte de proyecto

## Estructura del proyecto

```
C:\Users\prolo\Pictures\ProyectoReactTail
├── .env
├── .gitattributes
├── .vscode
│   ├── extensions.json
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
│       ├── backgrounds
│       │   ├── fondo1.png
│       │   ├── fondo2.png
│       │   ├── fondo3.jpg
│       │   ├── fondo4.jpg
│       │   └── fondo5.jpg
│       ├── bg-login.jpg
│       ├── ribombee.png
│       └── volcarona.png
├── src
│   ├── App.tsx
│   ├── components
│   │   ├── chat_global
│   │   │   └── chat_component.tsx
│   │   ├── common
│   │   │   ├── controls
│   │   │   │   └── _controls.tsx
│   │   │   ├── navbar.css
│   │   │   └── navbar.tsx
│   │   ├── deckbuilder
│   │   │   ├── CardSlot.tsx
│   │   │   ├── DeckList.tsx
│   │   │   ├── DeckStats.tsx
│   │   │   ├── ResultGrid.tsx
│   │   │   ├── SearchPanel.tsx
│   │   │   └── ValidationShield.tsx
│   │   ├── panel
│   │   │   └── notifications.tsx
│   │   ├── routes_shield.tsx
│   │   └── trade
│   │       └── CreateTradeModal.tsx
│   ├── global.d.ts
│   ├── hooks
│   │   ├── useAuthShield.ts
│   │   ├── useDeckLogic.ts
│   │   └── useTradeLogic.ts
│   ├── lib
│   │   └── supabaseClient.ts
│   ├── main.tsx
│   ├── pages
│   │   ├── admin
│   │   │   ├── dashboard.css
│   │   │   ├── dashboard.tsx
│   │   │   └── dashboard_html.tsx
│   │   ├── deck
│   │   │   ├── DeckBuilder.css
│   │   │   ├── DeckBuilderHTML.tsx
│   │   │   ├── PageDeckBuilder.tsx
│   │   │   ├── preview
│   │   │   │   ├── preview.css
│   │   │   │   └── preview.tsx
│   │   │   └── styles
│   │   │       ├── _components-ui.css
│   │   │       ├── _decks-and-content.css
│   │   │       ├── _layout.css
│   │   │       ├── _responsive.css
│   │   │       ├── _sidebar-folder.css
│   │   │       └── _variables.css
│   │   ├── home
│   │   │   ├── Home.css
│   │   │   ├── Home.tsx
│   │   │   └── HomeHTML.tsx
│   │   ├── index
│   │   │   ├── Index.css
│   │   │   ├── IndexHTML.tsx
│   │   │   ├── PageIndex.tsx
│   │   │   ├── ia_index
│   │   │   │   └── ia_search.tsx
│   │   │   └── styles
│   │   │       ├── _components-ui.css
│   │   │       ├── _index-info.css
│   │   │       ├── _layout.css
│   │   │       ├── _responsive.css
│   │   │       └── _variables.css
│   │   ├── login
│   │   │   ├── Login.css
│   │   │   ├── LoginHTML.tsx
│   │   │   └── LoginPage.tsx
│   │   ├── profile
│   │   │   ├── Profile.css
│   │   │   ├── Profile.tsx
│   │   │   └── profile_html.tsx
│   │   └── trade
│   │       ├── PageTrade.tsx
│   │       ├── Trade.css
│   │       ├── TradeHTML.tsx
│   │       └── styles
│   │           ├── _components-ui.css
│   │           ├── _layout.css
│   │           ├── _responsive.css
│   │           ├── _trade-and-share.css
│   │           └── _variables.css
│   └── utils
│       └── db-sync.ts
├── supabase
│   ├── .gitignore
│   ├── .temp
│   │   ├── cli-latest
│   │   ├── gotrue-version
│   │   ├── linked-project.json
│   │   ├── pooler-url
│   │   ├── postgres-version
│   │   ├── project-ref
│   │   ├── rest-version
│   │   ├── storage-migration
│   │   └── storage-version
│   ├── config.toml
│   └── functions
│       └── pokemon-meta-analyzer
│           ├── .npmrc
│           ├── deno.json
│           └── index.ts
├── tsconfig.json
├── vercel.json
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
#### backgrounds
## src
**App.tsx**
```typescript
import { Routes, Route } from "react-router-dom";

// Páginas
import Home from "./pages/home/Home";
import PageTrade from "./pages/trade/PageTrade";
import LoginPage from "./pages/login/LoginPage";
import ProfilePage from "./pages/profile/Profile"; // 🌟 Aseguramos que el nombre coincida con tu componente
import PageIndex from "./pages/index/PageIndex";
import PageDeckBuilder from "./pages/deck/PageDeckBuilder";
import ProtectedRoute from "./components/routes_shield";
import AdminDashboard from "./pages/admin/dashboard";

// Hook de seguridad
import { useAuthShield } from "./hooks/useAuthShield";

/**
 * 🛡️ Subcomponente encargado de renderizar el ecosistema de rutas.
 */
function AppRoutes() {
  // Escudo activado
  useAuthShield();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/trade" element={<PageTrade />} />
      <Route path="/login" element={<LoginPage />} />

      {/* 🌟 Tus dos rutas de perfil corregidas */}
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/profile/:id" element={<ProfilePage />} />

      <Route path="/index" element={<PageIndex />} />
      <Route path="/deck-builder" element={<PageDeckBuilder />} />

      {/* Rutas protegidas de Admin */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>
    </Routes>
  );
}

/**
 * 🚀 Componente raíz de la aplicación
 */
export default function App() {
  return <AppRoutes />;
}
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
**routes_shield.tsx**
```typescript
/* routes_shield.tsx */
import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

export default function ProtectedRoute() {
    const [loading, setLoading] = useState(true);
    const [hasAccess, setHasAccess] = useState(false);

    useEffect(() => {
        const checkRole = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session?.user) {
                setHasAccess(false);
                setLoading(false);
                return;
            }

            const { data } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', session.user.id)
                .single();

            // Permitimos la entrada solo a administradores o moderadores
            if (data?.role === 'admin' || data?.role === 'moderator') {
                setHasAccess(true);
            } else {
                setHasAccess(false);
            }
            setLoading(false);
        };

        checkRole();
    }, []);

    if (loading) return <div style={{ color: 'white', padding: '20px' }}>Verificando credenciales del sistema...</div>;

    // Si tiene el rol correcto renderiza la página interna, si no, lo expulsa al Home
    return hasAccess ? <Outlet /> : <Navigate to="/" replace />;
}
```
#### chat_global
**chat_component.tsx**
```typescript
/* components/panel/chat_component.tsx */
import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../../lib/supabaseClient';

interface ChatProps {
    userId: string;
    isOpen: boolean;
    onClose: () => void;
    initialUser?: any; // Añadida prop opcional para recibir el usuario desde el Marketplace
}

export const ChatComponent: React.FC<ChatProps> = ({ userId, isOpen, onClose, initialUser }) => {
    const [contacts, setContacts] = useState<any[]>([]);
    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [text, setText] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-seleccionar usuario cuando se abre el chat desde una oferta directa
    useEffect(() => {
        if (initialUser && isOpen) {
            setSelectedUser(initialUser);
        }
    }, [initialUser, isOpen]);

    useEffect(() => {
        if (!isOpen) return;
        const fetchContacts = async () => {
            const { data } = await supabase.from('profiles').select('id, username').neq('id', userId).limit(15);
            setContacts(data || []);
        };
        fetchContacts();
    }, [isOpen, userId]);

    useEffect(() => {
        if (!selectedUser) return;
        const fetchMessages = async () => {
            const { data } = await supabase.from('messages')
                .select('*')
                .or(`and(sender_id.eq.${userId},receiver_id.eq.${selectedUser.id}),and(sender_id.eq.${selectedUser.id},receiver_id.eq.${userId})`)
                .order('created_at', { ascending: true });
            setMessages(data || []);
        };
        fetchMessages();

        const channel = supabase.channel(`dm-${selectedUser.id}`)
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' },
                (payload) => {
                    const msg = payload.new;
                    if ((msg.sender_id === selectedUser.id && msg.receiver_id === userId) ||
                        (msg.sender_id === userId && msg.receiver_id === selectedUser.id)) {
                        setMessages(prev => [...prev, msg]);
                    }
                }).subscribe();

        return () => { supabase.removeChannel(channel); };
    }, [selectedUser, userId]);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim() || !selectedUser) return;
        const { error } = await supabase.from('messages').insert({
            sender_id: userId,
            receiver_id: selectedUser.id,
            content: text.trim()
        });
        if (!error) setText('');
    };

    return (
        <div style={{
            position: 'absolute',
            top: 0,
            right: isOpen ? 0 : '-100%', // Se oculta desplazándose a la derecha
            width: '100%', // Ocupa el ancho del modal de 740px
            height: '100%',
            background: '#0a0a0a',
            zIndex: 1500,
            boxShadow: '-15px 0 40px rgba(0,0,0,0.8)',
            transition: 'right 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            display: 'flex',
            borderLeft: '1px solid #333'
        }}>
            {/* SIDEBAR DE CONTACTOS */}
            <div style={{ width: '200px', background: '#111', borderRight: '1px solid #222', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '25px 20px', fontSize: '14px', fontWeight: 'bold', color: '#fff', borderBottom: '1px solid #222' }}>Mensajes</div>
                <div style={{ flex: 1, overflowY: 'auto' }}>
                    {contacts.map(user => (
                        <div
                            key={user.id}
                            onClick={() => setSelectedUser(user)}
                            style={{
                                padding: '12px 15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px',
                                background: selectedUser?.id === user.id ? '#1a1a1a' : 'transparent',
                                borderLeft: selectedUser?.id === user.id ? '3px solid #00ffcc' : '3px solid transparent',
                            }}
                        >
                            <div style={avatarStyle}>{user.username ? user.username[0].toUpperCase() : '?'}</div>
                            <span style={{ fontSize: '12px', color: selectedUser?.id === user.id ? '#fff' : '#888', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.username}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* ÁREA DE CHAT */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', background: '#0a0a0a' }}>
                {selectedUser ? (
                    <>
                        <div style={headerStyleChat}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={avatarStyle}>{selectedUser.username ? selectedUser.username[0].toUpperCase() : '?'}</div>
                                <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '14px' }}>{selectedUser.username}</span>
                            </div>
                            <button onClick={onClose} style={closeBtn}>✕</button>
                        </div>
                        <div style={messageBoxStyle}>
                            {messages.map((m, i) => (
                                <div key={i} style={{
                                    alignSelf: m.sender_id === userId ? 'flex-end' : 'flex-start',
                                    background: m.sender_id === userId ? '#fff' : '#222',
                                    color: m.sender_id === userId ? '#000' : '#fff',
                                    padding: '10px 14px', borderRadius: '12px', fontSize: '13px', maxWidth: '80%',
                                    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                                    marginBottom: '4px'
                                }}>
                                    {m.content}
                                </div>
                            ))}
                            <div ref={scrollRef} />
                        </div>
                        <form onSubmit={handleSend} style={inputAreaStyle}>
                            <input
                                value={text} onChange={(e) => setText(e.target.value)}
                                placeholder="Escribe un mensaje..."
                                style={inputStyle}
                            />
                            <button type="submit" style={sendBtn}>➤</button>
                        </form>
                    </>
                ) : (
                    <div style={placeholderStyle}>
                        <p>Selecciona un contacto para chatear</p>
                        <button onClick={onClose} style={{ marginTop: '20px', background: 'none', border: '1px solid #444', color: '#888', padding: '5px 15px', borderRadius: '4px', cursor: 'pointer' }}>Cerrar Chat</button>
                    </div>
                )}
            </div>
        </div>
    );
};

const avatarStyle: React.CSSProperties = { width: '28px', height: '28px', borderRadius: '50%', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '11px', fontWeight: 'bold', flexShrink: 0 };
const headerStyleChat: React.CSSProperties = { padding: '15px 20px', borderBottom: '1px solid #222', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0d0d0d' };
const closeBtn = { background: 'none', border: 'none', color: '#555', cursor: 'pointer', fontSize: '18px' };
const messageBoxStyle: React.CSSProperties = { flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' };
const inputAreaStyle: React.CSSProperties = { padding: '15px', background: '#0d0d0d', borderTop: '1px solid #222', display: 'flex', gap: '10px' };
const inputStyle: React.CSSProperties = { flex: 1, background: '#000', border: '1px solid #333', color: '#fff', padding: '10px', borderRadius: '8px', outline: 'none', fontSize: '13px' };
const sendBtn = { background: '#fff', color: '#000', border: 'none', padding: '0 15px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' };
const placeholderStyle: React.CSSProperties = { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#444', fontSize: '14px', fontStyle: 'italic' };
```
#### common
**navbar.css**
```css
    /* --- NAVBAR GENERAL BASE (ESTILO NEO-BRUTALISTA) --- */
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      width: 100% !important;
      height: 40px !important;
      /* REDUCIDO: Navbar base más delgada */
      z-index: 1000;
      box-sizing: border-box !important;
    }

    .navbar-inner {
      max-width: 1900px;
      width: 100%;
      height: 100%;
      margin: 0 auto;
      padding: 0 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-sizing: border-box;
    }

    .navbar.scrolled {
      background: transparent !important;
      backdrop-filter: blur(5px);
    }

    /* --- CONTENEDORES DE GRUPOS --- */
    .nav-left-group,
    .nav-right-group {
      display: flex;
      align-items: center;
      height: 100%;
      padding-top: 52px;
      /* MODIFICADO: Bajados los botones un poco más respecto al tope */
      box-sizing: border-box;
      position: relative;
      z-index: 5;
    }

    .nav-left-group {
      gap: 18px;
    }

    /* --- LOGO ALINEADO AL CENTRO EXACTO DE LOS BOTONES --- */
    .logo {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 44px;
      /* REDUCIDO: Acorde a los nuevos botones */
      align-self: center;
    }

    .logo img {
      height: 38px;
      /* REDUCIDO */
      width: auto;
    }

    /* --- LISTAS DE NAVEGACIÓN SIMÉTRICAS --- */
    .nav-links,
    .nav-links-right {
      list-style: none !important;
      display: flex;
      align-items: center;
      height: 100%;
      margin: 0 !important;
      padding: 0 !important;
    }

    .nav-links {
      margin-left: 15px !important;
    }

    .nav-links li,
    .nav-links-right li {
      list-style: none !important;
      display: inline-block !important;
      padding: 0 !important;
      margin: 0 !important;
      position: relative;
    }

    /* --- BOTONES BRUTALISTAS UNIFICADOS MÁS PEQUEÑOS --- */
    .navbar .ps-btn {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 2px !important;
      /* REDUCIDO */

      height: 44px !important;
      /* REDUCIDO: De 52px a 44px */
      width: 105px !important;
      /* REDUCIDO: De 120px a 105px para hacerlo más compacto */
      min-width: 105px !important;

      white-space: nowrap !important;
      position: relative !important;
      padding: 2px 12px !important;
      /* REDUCIDO */

      margin: 0 -4px 0 0 !important;

      top: 0px !important;
      border-radius: 0px !important;
      box-sizing: border-box !important;
      text-decoration: none !important;
      cursor: pointer !important;

      z-index: 2 !important;

      /* Look & Feel Neo-Brutalista Limpio */
      font-family: 'Space Grotesk', Verdana, sans-serif !important;
      font-size: 12.5px !important;
      /* REDUCIDO: De 14px a 12.5px */
      font-weight: 800 !important;
      text-transform: uppercase !important;
      color: #000000 !important;
      text-shadow: none !important;
      /* --- BOTONES BRUTALISTAS UNIFICADOS MÁS PEQUEÑOS --- */
      /* Cambia estas propiedades dentro de .navbar .ps-btn : */
      background: #eef2ff !important;
      border: 4px solid #1a1f35 !important;

      box-shadow: none !important;
      transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease, z-index 0.1s ease;
    }

    /* --- ASIGNACIÓN DE LA SOMBRA ÚNICAMENTE AL ÚLTIMO BOTÓN --- */
    /* --- ASIGNACIÓN DE LA SOMBRA ÚNICAMENTE AL ÚLTIMO BOTÓN --- */
    .nav-links li:last-child .ps-btn,
    .nav-links-right li:last-child .ps-btn {
      box-shadow: 5px 5px 0px #1a2a5e !important;
    }

    /* Variación del Perfil */
    .navbar .ps-btn.user-profile-nav {
      flex-direction: row !important;
      align-items: center !important;
      gap: 8px !important;
      padding: 0 14px !important;
      height: 44px !important;
      /* REDUCIDO */
      width: auto !important;
      min-width: 125px !important;
      /* REDUCIDO */
    }

    /* --- TEXTOS E ICONOS REESCALADOS --- */
    .navbar .ps-btn span {
      font-weight: 800 !important;
      font-size: 12.5px !important;
      /* REDUCIDO */
      font-family: 'Space Grotesk', Verdana, sans-serif !important;
      color: inherit !important;
      text-shadow: none !important;
      text-transform: uppercase !important;
      background: none !important;
      padding: 0 !important;
      margin: 0 !important;
    }

    .nav-icon {
      color: inherit !important;
      font-size: 14px !important;
      /* REDUCIDO: Iconos Lucide un poco más pequeños */
      flex-shrink: 0 !important;
    }

    /* AVATAR OPTIMIZADO BRUTALISTA */
    .nav-avatar {
      width: 26px !important;
      /* REDUCIDO */
      height: 26px !important;
      /* REDUCIDO */
      border-radius: 0px !important;
      border: 2px solid #1a1f35 !important;
      object-fit: cover !important;
      flex-shrink: 0 !important;
    }

    /* --- REDONDEADOS DE EXTREMOS --- */
    .nav-links li:first-child .ps-btn,
    .nav-links-right li:first-child .ps-btn {
      border-top-left-radius: 4px !important;
    }

    .nav-links li:last-child .ps-btn,
    .nav-links-right li:last-child .ps-btn {
      border-top-right-radius: 4px !important;
    }

    /* --- HOVER CON CONTINUIDAD Y TRASLACIÓN ADAPTADA --- */
    .navbar .ps-btn:hover {
      background: #dde4ff !important;
      color: #000000 !important;
      transform: translate(2px, 2px) !important;
      z-index: 10 !important;
    }

    /* Ajuste de sombra simulada en hover para el último elemento */
    /* --- HOVER --- */
    /* Dentro de .navbar .ps-btn:hover cambia solo el hover de sombra: */
    .nav-links li:last-child .ps-btn:hover,
    .nav-links-right li:last-child .ps-btn:hover {
      box-shadow: 3px 3px 0px #1a2a5e !important;
    }

    /* Hover Alerta de Logout */
    .navbar .logout-btn:hover {
      background: #ff5252 !important;
      color: #ffffff !important;
    }

    /* --- PESTAÑA SELECCIONADA (.cur) --- */
    .navbar .ps-btn.cur,
    .navbar .ps-btn.cur:hover {
      background: #ffeb3b !important;
      color: #000000 !important;
      border-color: #000000 !important;
      transform: translate(0px, 0px) !important;
      z-index: 6 !important;
      cursor: default !important;
    }

    /* --- PESTAÑA SELECCIONADA (.cur) --- */
    .nav-links li:last-child .ps-btn.cur,
    .nav-links-right li:last-child .ps-btn.cur {
      box-shadow: 5px 5px 0px #1a2a5e !important;
    }

    .nav-username {
      white-space: nowrap !important;
    }

    /* BOTÓN DE SYNC (DEV ONLY) */
    .navbar .sync-dev-btn {
      background: #000000 !important;
      color: #ffffff !important;
      border: 4px solid #000000 !important;
      box-shadow: none !important;
    }

    .navbar .sync-dev-btn:hover {
      background: #ffeb3b !important;
      color: #000000 !important;
      border-color: #000000 !important;
      transform: translate(-2px, -2px) !important;
      z-index: 12 !important;
    }

    .sync-dev-btn.spinning .nav-icon {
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

    /* --- ESTILO DEL LOGO RETRO CLEAN --- */
    .navbar .ps-btn.logo-btn {
      margin-top: 0px !important;
      height: 44px !important;
      /* REDUCIDO */
      width: auto !important;
      min-width: unset !important;
      padding: 0 6px !important;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      cursor: pointer !important;
      transform: none !important;
      display: flex !important;
      align-items: center !important;
    }

    .navbar .ps-btn.logo-btn:hover {
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      transform: scale(1.05) !important;
    }

    .navbar .ps-btn.logo-btn img {
      height: 56px !important;
      /* REDUCIDO */
      width: auto !important;
      display: block !important;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .navbar {
        height: auto !important;
      }

      .navbar-inner {
        flex-direction: column;
        padding: 8px;
        gap: 8px;
      }

      .nav-left-group,
      .nav-right-group {
        width: 100%;
        justify-content: center;
        align-items: center;
        padding-top: 0 !important;
      }

      .nav-links,
      .nav-links-right {
        width: 100%;
        justify-content: center;
        margin-left: 0 !important;
      }

      .navbar .ps-btn {
        padding: 0 10px !important;
        font-size: 12px !important;
        height: 38px !important;
        width: auto !important;
        min-width: unset !important;
        margin: 0 !important;
        box-shadow: none !important;
      }

      .navbar .ps-btn.cur {
        height: 38px !important;
      }

      .navbar .ps-btn.logo-btn {
        margin-top: 0 !important;
        height: auto !important;
      }
    }
```
**navbar.tsx**
```typescript
import { useEffect, useState, useRef } from 'react';
import { User, LogOut, RefreshCw, Home, Layers, ArrowLeftRight, Search, ShieldAlert } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import './navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const stopSyncRef = useRef(false);

  // 🛡️ CONTROL DE ROLES SEGURO
  const isAdmin = profile?.role === 'admin';
  const isModerator = profile?.role === 'moderator' || profile?.role === 'admin';

  // FUNCIÓN PARA OBTENER LOS TRADES ACTIVOS DEL REPOSITORIO GLOBAL
  const fetchDashboardMetrics = async () => {
    try {
      // Mantenemos la consulta por si necesitas la lógica, pero eliminamos el guardado en el estado inexistente
      await supabase
        .from('trades')
        .select('status')
        .or('status.eq.open,status.eq.pending');
    } catch (err) {
      console.error("Error al recuperar métricas rápidas del navbar:", err);
    }
  };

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

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      subscription.unsubscribe();
    };
  }, []);

  // ESCUCHA REALTIME DE EVENTOS
  useEffect(() => {
    if (isModerator) {
      fetchDashboardMetrics();

      const tradesChannel = supabase
        .channel('global-navbar-trades')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'trades' }, () => {
          fetchDashboardMetrics();
        })
        .subscribe();

      return () => {
        supabase.removeChannel(tradesChannel);
      };
    }
  }, [isModerator]);

  const syncDatabase = async () => {
    if (!isAdmin || isSyncing) return;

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
      <div className="navbar-inner">

        {/* GRUPO IZQUIERDO */}
        <div className="nav-left-group">
          <button className="ps-btn logo-btn" onClick={() => navigate('/')}>
            <img src="/public-images/ui/IconPage.png" alt="Logo" />
          </button>

          <ul className="nav-links">
            <li>
              <Link to="/" className={`ps-btn roomtab button ${location.pathname === '/' ? 'cur' : ''}`}>
                <Home size={14} className="nav-icon" />
                <span>home</span>
              </Link>
            </li>
            <li>
              <Link to="/deck-builder" className={`ps-btn roomtab button ${location.pathname === '/deck-builder' ? 'cur' : ''}`}>
                <Layers size={14} className="nav-icon" />
                <span>deckbuilder</span>
              </Link>
            </li>
            <li>
              <Link to="/trade" className={`ps-btn roomtab button ${location.pathname === '/trade' ? 'cur' : ''}`}>
                <ArrowLeftRight size={14} className="nav-icon" />
                <span>trade</span>
              </Link>
            </li>
            <li>
              <Link to="/index" className={`ps-btn roomtab button ${location.pathname === '/index' ? 'cur' : ''}`}>
                <Search size={14} className="nav-icon" />
                <span>index</span>
              </Link>
            </li>

            {/* 🛡️ ENLACE ADMIN CRM SIN DISTINTIVOS */}
            {isModerator && (
              <li>
                <Link
                  to="/admin"
                  className={`ps-btn roomtab button ${location.pathname.startsWith('/admin') ? 'cur' : ''}`}
                  style={{
                    color: '#ff4a4a',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <ShieldAlert size={14} className="nav-icon" />
                  <span>admin crm</span>
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* GRUPO DERECHO */}
        <div className="nav-right-group">
          <ul className="nav-links-right">
            {isAdmin && (
              <li>
                <button
                  className={`ps-btn sync-dev-btn ${isSyncing ? 'spinning' : ''}`}
                  onClick={syncDatabase}
                  disabled={isSyncing}
                >
                  <RefreshCw size={14} className="nav-icon" />
                  <span>sync</span>
                </button>
              </li>
            )}

            {user ? (
              <>
                <li>
                  <div className="ps-btn user-profile-nav" onClick={() => navigate('/profile')}>
                    <img
                      src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`}
                      alt="Avatar"
                      className="nav-avatar"
                    />
                    <span className="nav-username">
                      {(profile?.username || 'trainer').toLowerCase()}
                    </span>
                  </div>
                </li>
                <li>
                  <button onClick={handleLogout} className="ps-btn logout-btn">
                    <LogOut size={14} className="nav-icon" />
                    <span>logout</span>
                  </button>
                </li>
              </>
            ) : (
              <li>
                <button onClick={() => navigate('/login')} className="ps-btn login-btn">
                  <User size={14} className="nav-icon" />
                  <span>login</span>
                </button>
              </li>
            )}
          </ul>
        </div>

      </div>
    </nav>
  );
}
```
##### controls
**_controls.tsx**
```typescript
/*       /\_/\
    ____/ - - \
  /~____  =-= /
 (______)__m_m)  ... ¡Michi guardián del código activo!
 
 Codigo pospuesto para futuras mejoras en la refactorizacion del codigo y su implementacion propia
 */
/* components/common/controls/_controls.tsx */
import React, { useState, useEffect, useRef } from 'react';
import { Notifications } from '../../panel/notifications';
import { ChatComponent } from '../../chat_global/chat_component';

interface GlobalFloatingControlsProps {
    userId: string;
}

const BACKGROUND_FILES = [
    { id: 'bg1', fileName: 'fondo1.png', displayName: 'Background 1' },
    { id: 'bg2', fileName: 'fondo2.png', displayName: 'Background 2' },
    { id: 'bg3', fileName: 'fondo3.jpg', displayName: 'Background 3' },
    { id: 'bg4', fileName: 'fondo4.jpg', displayName: 'Background 4' },
    { id: 'bg5', fileName: 'fondo5.jpg', displayName: 'Background 5' },
];

const BG_STORAGE_KEY = 'deckbuilder-pref-bg';

// ⚠️ CORRECCIÓN DE RUTA: Ruta absoluta para la carpeta public
const bgPath = '/public-images/ui/backgrounds/';

export const GlobalFloatingControls: React.FC<GlobalFloatingControlsProps> = ({ userId }) => {
    const [showChat, setShowChat] = useState(false);
    const [showConfig, setShowConfig] = useState(false);
    const [currentBgFile, setCurrentBgFile] = useState<string>(() => {
        if (typeof window !== 'undefined') {
            const savedBg = localStorage.getItem(BG_STORAGE_KEY);
            return savedBg || 'fondo4.jpg';
        }
        return 'fondo4.jpg';
    });

    const configRef = useRef<HTMLDivElement>(null);

    // 1. Escuchar los clics fuera del dropdown para cerrarlo de forma segura
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (configRef.current && !configRef.current.contains(e.target as Node)) {
                setShowConfig(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // 2. ⚡ SOLUCIÓN CRÍTICA: Inyectar el fondo en el body.
    useEffect(() => {
        const body = document.body;
        const fullUrl = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("${bgPath}${currentBgFile}")`;

        body.style.backgroundImage = fullUrl;
        body.style.backgroundSize = 'cover';
        body.style.backgroundPosition = 'center';
        body.style.backgroundAttachment = 'fixed';

    }, [currentBgFile]);

    const handleBgChange = (fileName: string) => {
        setCurrentBgFile(fileName);
        localStorage.setItem(BG_STORAGE_KEY, fileName);
        setShowConfig(false);
    };

    const handleNotificationClick = (relatedId: string) => {
        console.log("Notificación interactuada. ID:", relatedId);
        setShowChat(true);
    };

    return (
        <>
            {/* 💥 CORRECCIÓN CRÍTICA: Eliminamos position: 'fixed', top: '15px', right: '15px'.
                Ahora el div es un flex item normal que se quedará en su columna del grid. */}
            <div className="config-background-wrapper" ref={configRef} style={{ display: 'flex', alignItems: 'center', gap: '10px', zIndex: 150 }}>
                {userId && (
                    <Notifications
                        userId={userId}
                        onNotificationClick={handleNotificationClick}
                    />
                )}

                <button
                    className="sd-action-btn chat-toggle-btn"
                    onClick={() => setShowChat(!showChat)}
                    title="Chat"
                    style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '20px', display: 'flex', alignItems: 'center' }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                </button>

                <button
                    className="sd-action-btn config-toggle-btn"
                    onClick={() => setShowConfig(!showConfig)}
                    title="Configurar Fondo"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="3"></circle>
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                    </svg>
                </button>

                {showConfig && (
                    <div className="config-dropdown-menu" style={{ position: 'absolute', top: '100%', right: 0, backgroundColor: '#fff', border: '3px solid #000', boxShadow: '5px 5px 0px #000', padding: '10px', zIndex: 160, display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <p className="menu-title" style={{ fontWeight: 'bold', margin: '0 0 5px 0', borderBottom: '2px solid #000', paddingBottom: '3px', color: '#000' }}>Select Background</p>
                        {BACKGROUND_FILES.map((bg) => (
                            <button
                                key={bg.id}
                                className={`menu-item-btn ${currentBgFile === bg.fileName ? 'active' : ''}`}
                                onClick={() => handleBgChange(bg.fileName)}
                                style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '5px', border: '1px solid #ccc', background: currentBgFile === bg.fileName ? '#f0f0f0' : '#fff', cursor: 'pointer' }}
                            >
                                <div className="bg-thumbnail" style={{ width: '40px', height: '30px', backgroundSize: 'cover', backgroundPosition: 'center', backgroundImage: `url(${bgPath}${bg.fileName})`, border: '1px solid #000' }} />
                                <span style={{ fontSize: '14px', color: '#000' }}>{bg.displayName}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* EL CHAT INTEGRADO TAMBIÉN AQUÍ */}
            {userId && (
                <ChatComponent
                    userId={userId}
                    isOpen={showChat}
                    onClose={() => setShowChat(false)}
                />
            )}
        </>
    );
};
```
#### deckbuilder
**CardSlot.tsx**
```typescript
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
```
**DeckList.tsx**
```typescript
export const DeckList = ({ cards, onRemove }: any) => (
  <div className="deck-list-container">
    <h3>Mazo ({cards.reduce((acc: number, c: any) => acc + c.qty, 0)} / 60)</h3>
    {cards.map((card: any) => (
      <div key={card.id} className="deck-item">
        <span>{card.qty}x</span>
        <span>{card.name}</span>
        <button onClick={() => onRemove(card.id)}>-</button>
      </div>
    ))}
  </div>
);
```
**DeckStats.tsx**
```typescript
export const DeckStats = ({ cards }: any) => {
  const counts = cards.reduce((acc: any, c: any) => {
    acc[c.category] = (acc[c.category] || 0) + c.qty;
    acc.total += c.qty;
    return acc;
  }, { total: 0 });

  const pct = (val: number) => (counts.total > 0 ? (val / counts.total) * 100 : 0);

  return (
    <div className="my-4 p-3 bg-white rounded-lg shadow-inner">
      <div className="flex h-2 w-full rounded-full overflow-hidden bg-gray-200 mb-2">
        <div style={{ width: `${pct(counts['Pokémon'])}%` }} className="bg-red-500" />
        <div style={{ width: `${pct(counts['Trainer'])}%` }} className="bg-teal-400" />
        <div style={{ width: `${pct(counts['Energy'])}%` }} className="bg-yellow-400" />
      </div>
      <div className="flex justify-between text-[10px] font-bold text-gray-500">
        <span>PKMN: {counts['Pokémon'] || 0}</span>
        <span>TRN: {counts['Trainer'] || 0}</span>
        <span>NRG: {counts['Energy'] || 0}</span>
      </div>
    </div>
  );
};
```
**ResultGrid.tsx**
```typescript
export const ResultGrid = ({ results, onCardClick, loading }: any) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="aspect-[2/3] bg-gray-200 animate-pulse rounded-lg"></div>
        ))}
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-xl border border-dashed">
        <p className="text-gray-400">No se encontraron cartas con esos criterios.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {results.map((card: any) => (
        <div
          key={card.id}
          className="group relative cursor-pointer transition-transform hover:scale-105"
          onClick={() => onCardClick(card)}
        >
          <img
            src={card.image_url}
            alt={card.name}
            className="w-full h-auto rounded-lg shadow-sm group-hover:shadow-xl transition-shadow"
          />
          {/* Overlay al pasar el ratón (estilo Showdown) */}
          <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
            <span className="bg-white text-blue-600 px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              + AÑADIR
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
```
**SearchPanel.tsx**
```typescript
import { Search } from 'lucide-react';

interface SearchPanelProps {
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: string) => void;
  currentCategory: string;
}

export const SearchPanel = ({ onSearchChange, onCategoryChange, currentCategory }: SearchPanelProps) => {
  const categories = ['All', 'Pokémon', 'Trainer', 'Energy'];

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Barra de búsqueda */}
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Buscar por nombre de carta..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Filtros de Categoría */}
        <div className="flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${currentCategory === cat
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
```
**ValidationShield.tsx**
```typescript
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
```
#### panel
**notifications.tsx**
```typescript
/* components/panel/notifications.tsx */
import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';

interface NotificationsProps {
    userId: string;
    onNotificationClick: (relatedId: string) => void;
}

export const Notifications: React.FC<NotificationsProps> = ({ userId, onNotificationClick }) => {
    const [notifications, setNotifications] = useState<any[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    const fetchNotifications = async () => {
        if (!userId) return;
        const { data } = await supabase.from('notifications')
            .select('*')
            .eq('user_id', userId)
            .eq('is_read', false)
            .order('created_at', { ascending: false });
        setNotifications(data || []);
    };

    useEffect(() => {
        if (!userId) return;
        fetchNotifications();

        const channel = supabase.channel(`notifs-${userId}`)
            .on('postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'notifications',
                    filter: `user_id=eq.${userId}`
                },
                async (payload) => {
                    console.log("¡Nueva notificación en tiempo real!", payload.new);
                    await fetchNotifications();
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [userId]);

    const handleAction = async (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        const { error } = await supabase.from('notifications').update({ is_read: true }).eq('id', id);
        if (!error) {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }
    };

    const handleNotificationElementClick = async (notification: any) => {
        await supabase.from('notifications').update({ is_read: true }).eq('id', notification.id);
        setNotifications(prev => prev.filter(n => n.id !== notification.id));
        setIsOpen(false);

        const isTradeRelated = [
            'trade_message',
            'trade_interest',
            'trade_accepted',
            'trade_rejected'
        ].includes(notification.type);

        if (isTradeRelated && notification.related_id) {
            onNotificationClick(notification.related_id);
        }
    };

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <button onClick={() => setIsOpen(!isOpen)} className="sd-action-btn" style={btnStyle}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                </svg>
                {notifications.length > 0 && (
                    <span style={badgeStyle}>{notifications.length}</span>
                )}
            </button>

            {isOpen && (
                <div style={dropdownStyle}>
                    <div style={headerStyle}>Activity Center</div>
                    <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                        {notifications.length === 0 ? (
                            <p style={emptyStyle}>No pending alerts</p>
                        ) : (
                            notifications.map(n => {
                                const isTradeType = ['trade_message', 'trade_interest', 'trade_accepted', 'trade_rejected'].includes(n.type);

                                // 1. Definimos etiquetas dinámicas basadas puramente en el n.type de la base de datos
                                let typeLabel = 'NOTIFICACIÓN';
                                let badgeColor = '#888';
                                let contentColor = '#ddd';

                                if (n.type === 'trade_message') {
                                    typeLabel = 'NUEVA OFERTA';
                                    badgeColor = '#3b82f6'; // Azul
                                } else if (n.type === 'trade_accepted') {
                                    typeLabel = 'OFERTA ACEPTADA';
                                    badgeColor = '#4caf50'; // Verde
                                    contentColor = '#a7f3d0'; // Verde claro para destacar el texto
                                } else if (n.type === 'trade_rejected') {
                                    typeLabel = 'OFERTA RECHAZADA';
                                    badgeColor = '#f44336'; // Rojo
                                    contentColor = '#fca5a5'; // Rojo claro para destacar el texto
                                }

                                return (
                                    <div
                                        key={n.id}
                                        style={{
                                            ...itemStyle,
                                            cursor: isTradeType ? 'pointer' : 'default',
                                            backgroundColor: isTradeType ? 'rgba(255,255,255,0.02)' : 'transparent'
                                        }}
                                        onClick={() => handleNotificationElementClick(n)}
                                    >
                                        {/* ETIQUETA SUPERIOR GENERADA DINÁMICAMENTE POR CÓDIGO */}
                                        <p style={{ margin: '0 0 6px 0', color: badgeColor, fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                            ● {typeLabel}
                                        </p>

                                        {/* TEXTO DEL CONTENIDO: Usamos exclusivamente n.content */}
                                        <p style={{ margin: '0 0 10px 0', color: contentColor, fontSize: '12px', lineHeight: '1.4' }}>
                                            {n.content || 'Mensaje de intercambio sin texto estructurado.'}
                                        </p>

                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <button onClick={(e) => handleAction(e, n.id)} style={readBtn}>
                                                {isTradeType ? 'Dismiss' : 'Mark as read'}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

// Estilos
const btnStyle: React.CSSProperties = { minWidth: '34px', height: '34px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '4px', cursor: 'pointer', position: 'relative', background: 'linear-gradient(to bottom, #393d46, #2b2c31)', border: '1px solid #34373b', borderRadius: '5px', color: '#F9F9F9', boxShadow: '0.5px 1px 2px rgba(255, 255, 255, 0.45), inset 0.5px 1px 1px rgba(255, 255, 255, 0.5)', fontFamily: 'Verdana, sans-serif', outline: 'none' };
const badgeStyle: React.CSSProperties = { position: 'absolute', top: '-4px', right: '-4px', background: '#ff4444', color: 'white', fontSize: '10px', fontWeight: 'bold', minWidth: '16px', height: '16px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #000', boxShadow: '0 1px 2px rgba(0,0,0,0.5)' };
const dropdownStyle: React.CSSProperties = { position: 'absolute', top: '40px', right: 0, width: '280px', background: '#2b2c31', border: '1px solid #50555b', borderRadius: '5px', zIndex: 2000, boxShadow: '0 4px 15px rgba(0,0,0,0.8)', fontFamily: 'Verdana, sans-serif' };
const headerStyle: React.CSSProperties = { padding: '10px 15px', borderBottom: '1px solid #444', fontSize: '10px', fontWeight: 'bold', color: '#aaa', textTransform: 'uppercase' };
const itemStyle: React.CSSProperties = { padding: '12px', borderBottom: '1px solid #383b42', transition: 'background-color 0.2s' };
const readBtn = { background: '#393d46', color: '#ccc', border: '1px solid #444', width: '100%', padding: '5px', borderRadius: '3px', cursor: 'pointer', fontSize: '11px' };
const emptyStyle: React.CSSProperties = { padding: '20px', textAlign: 'center', color: '#777', fontSize: '11px' };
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
**useAuthShield.ts**
```typescript
// src/hooks/useAuthShield.ts
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

export function useAuthShield() {
  const navigate = useNavigate();

  useEffect(() => {
    let realtimeChannel: any = null;

    const checkUserStatus = async () => {
      // 1. Obtener la sesión actual del navegador
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const myUserId = session.user.id;

      // 2. Consultar directamente su rol y estado en la tabla profiles
      const { data: profile } = await supabase
        .from('profiles')
        .select('role, state')
        .eq('id', myUserId)
        .single();

      // 3. Si está baneado, lo echamos de inmediato
      if (profile?.state === 'banned') {
        alert("Tu cuenta ha sido suspendida por la administración.");
        await supabase.auth.signOut();
        navigate('/login');
        return;
      }

      // 4. Verificación de Botón de Pánico Activo al cargar / reconectar
      const { data: config } = await supabase
        .from('app_settings')
        .select('maintenance_mode')
        .eq('id', 'system_config')
        .maybeSingle();

      if (config?.maintenance_mode && profile?.role !== 'admin') {
        alert("El servidor se encuentra temporalmente en mantenimiento de emergencia.");
        await supabase.auth.signOut();
        navigate('/login');
        return;
      }

      // -----------------------------------------------------------------
      // 🔥 ESCUCHA EN TIEMPO REAL: Reacción instantánea a eventos del servidor
      // -----------------------------------------------------------------
      if (!realtimeChannel) {
        realtimeChannel = supabase
          .channel(`global-security-shield-${myUserId}`)
          // Regla A: Escucha cambios en su propio perfil (Baneos o Degradaciones/Ascensos)
          .on(
            'postgres_changes',
            { event: 'UPDATE', schema: 'public', table: 'profiles', filter: `id=eq.${myUserId}` },
            async (payload) => {
              if (payload.new) {
                const nextState = payload.new.state;
                const nextRole = payload.new.role;

                // Si es baneado o si su rol cambia (forzamos re-logeo para recalcular permisos)
                if (nextState === 'banned') {
                  alert("Tu cuenta ha sido suspendida de forma inmediata.");
                  await supabase.auth.signOut();
                  navigate('/login');
                } else if (nextRole === 'user' && profile?.role !== 'user') {
                  // Detecta si ha dejado de ser Staff (degradado)
                  alert("Tus permisos de staff han sido revocados. Sesión cerrada.");
                  await supabase.auth.signOut();
                  navigate('/login');
                } else if (nextRole !== profile?.role) {
                  // Cualquier otro cambio estructural de rango (ej: Moderador -> Admin o viceversa)
                  alert("Tu rango en el sistema ha sido actualizado. Por seguridad, inicia sesión de nuevo.");
                  await supabase.auth.signOut();
                  navigate('/login');
                }
              }
            }
          )
          // Regla B: Escucha reactiva al interruptor del Botón de Pánico
          .on(
            'postgres_changes',
            { event: 'UPDATE', schema: 'public', table: 'app_settings', filter: 'id=eq.system_config' },
            async (payload) => {
              if (payload.new && payload.new.maintenance_mode === true) {
                // Consultamos el rol fresco para evitar desfases en el cliente
                const { data: freshProfile } = await supabase
                  .from('profiles')
                  .select('role')
                  .eq('id', myUserId)
                  .single();

                if (freshProfile && freshProfile.role !== 'admin') {
                  alert("Mantenimiento global activado por el administrador raíz. Conexión interrumpida.");
                  await supabase.auth.signOut();
                  navigate('/login');
                }
              }
            }
          )
          .subscribe();
      }
    };

    // Ejecutar la comprobación inicial
    checkUserStatus();

    // Escuchar si el token se refresca o inicia sesión otra cuenta
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        checkUserStatus();
      }
    });

    return () => {
      subscription.unsubscribe();
      if (realtimeChannel) supabase.removeChannel(realtimeChannel);
    };
  }, [navigate]);
}
```
**useDeckLogic.ts**
```typescript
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
```
**useTradeLogic.ts**
```typescript
//useTradeLogic.ts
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
    status: 'open' // <-- Forzamos el estado inicial del CRM aquí
  });
  if (!error) {
    setShowPostModal(false); setCardToOffer(null); setLookingForText(""); setPostSearchTerm("");
    if (selectedCard?.id === cardToOffer.id) fetchTradesForCard(selectedCard.id);
  }
  setLoading(false);
};

const updateTradeStatus = async (tradeId: string, newStatus: 'open' | 'pending' | 'accepted' | 'completed') => {
  setLoading(true);
  const { error } = await supabase
    .from('trades')
    .update({ status: newStatus })
    .eq('id', tradeId);

  if (!error) {
    // Si el trade que estamos editando es el que el usuario tiene abierto en pantalla, actualizamos su estado local
    if (activeTrade && activeTrade.id === tradeId) {
      setActiveTrade((prev: any) => ({ ...prev, status: newStatus }));
    }
    // Refrescamos la lista de trades de la carta seleccionada para que se vean los cambios
    if (selectedCard) fetchTradesForCard(selectedCard.id);
  } else {
    console.error("Error al actualizar el estado en el CRM:", error.message);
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
  updateTradeStatus // <-- Añade esto aquí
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

//supabaseCLiente.ts
```
### pages
#### admin
**dashboard.css**
```css
/* Contenedor Principal del Dashboard */
.crm-container {
    background-color: #0b0c10;
    min-height: 100vh;
    color: #ffffff;
    font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

/* 🚀 SOLUCIÓN AL SOLAPE: Se añade padding-top para dejar espacio libre a la Navbar fija */
.crm-content-wrapper {
    max-width: 1200px;
    margin: 0 auto;
    padding: 100px 20px 40px 20px;
}

/* Cabecera */
.crm-header {
    margin-bottom: 32px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    padding-bottom: 24px;
}

.crm-header-title-box {
    display: flex;
    align-items: center;
    gap: 12px;
}

.crm-title {
    font-size: 24px;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.5px;
    margin: 0;
}

.crm-subtitle {
    color: #666666;
    font-size: 14px;
    margin-top: 6px;
}

/* Sistema de Pestañas (Tabs Navigation) */
.crm-tab-container {
    display: flex;
    gap: 8px;
    background-color: #1f2833;
    padding: 6px;
    border-radius: 8px;
    margin-bottom: 24px;
    width: fit-content;
}

.crm-tab-button {
    background: transparent;
    border: none;
    color: #c5a059;
    font-size: 13px;
    font-weight: 600;
    padding: 8px 16px;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;
}

.crm-tab-button:hover {
    color: #ffffff;
    background-color: rgba(255, 255, 255, 0.02);
}

.crm-tab-button.active {
    background-color: #0b0c10;
    color: #45a29e;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
}

/* Toast de Carga */
.crm-loading-toast {
    color: #45a29e;
    font-size: 12px;
    margin-bottom: 16px;
    animation: crmPulse 1.5s infinite;
}

@keyframes crmPulse {

    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: 0.5;
    }
}

/* Panel de Contenido General */
.crm-panel-card {
    background-color: #1f2833;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

/* Barra de Búsqueda */
.crm-search-wrapper {
    display: flex;
    align-items: center;
    background-color: #0b0c10;
    border-radius: 6px;
    padding: 0 12px;
    margin-bottom: 20px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    width: 100%;
    max-width: 360px;
}

.crm-search-input {
    background: transparent;
    border: none;
    color: #ffffff;
    padding: 10px 0;
    font-size: 14px;
    outline: none;
    width: 100%;
}

/* Cuadrícula de Métricas (KPIs) */
.crm-metrics-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
}

.crm-metric-card {
    background-color: #1f2833;
    border-radius: 12px;
    padding: 24px;
    display: flex;
    align-items: center;
    gap: 20px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.02);
}

.crm-metric-icon-box {
    background-color: rgba(11, 12, 16, 0.6);
    padding: 12px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.crm-metric-label {
    margin: 0;
    color: #666666;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.crm-metric-value {
    margin: 4px 0 0 0;
    font-size: 32px;
    font-weight: 900;
    color: #ffffff;
}

/* Tablas de Datos (Usuarios) */
.crm-table-container {
    overflow-x: auto;
}

.crm-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
}

.crm-th-row {
    border-bottom: 2px solid rgba(255, 255, 255, 0.05);
}

.crm-th {
    padding: 12px 16px;
    color: #666666;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.crm-th.text-right {
    text-align: right;
}

.crm-tr {
    border-bottom: 1px solid rgba(255, 255, 255, 0.02);
    transition: background-color 0.2s ease;
}

.crm-tr:hover {
    background-color: rgba(255, 255, 255, 0.01);
}

.crm-td {
    padding: 16px;
    font-size: 14px;
}

.crm-td-id {
    padding: 16px;
    font-size: 11px;
    font-family: monospace;
    color: #666666;
}

.crm-td-name {
    padding: 16px;
    font-size: 14px;
    font-weight: 600;
    color: #45a29e;
}

.crm-td.text-right {
    text-align: right;
}

/* Badges y Estados */
.crm-badge-role {
    background-color: rgba(69, 162, 158, 0.1);
    color: #45a29e;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
}

.crm-status-active {
    background-color: rgba(0, 255, 136, 0.1);
    color: #00ff88;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 11px;
    font-weight: 700;
}

.crm-status-banned {
    background-color: rgba(255, 74, 74, 0.1);
    color: #ff4a4a;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 11px;
    font-weight: 700;
}

/* Botones de Moderación */
.crm-btn-ban {
    background-color: rgba(255, 74, 74, 0.1);
    border: 1px solid #ff4a4a;
    color: #ff4a4a;
    border-radius: 4px;
    padding: 6px 12px;
    font-size: 12px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
}

.crm-btn-ban:hover {
    background-color: #ff4a4a;
    color: #ffffff;
}

.crm-btn-unban {
    background-color: rgba(0, 170, 102, 0.1);
    border: 1px solid #00aa66;
    color: #00ff88;
    border-radius: 4px;
    padding: 6px 12px;
    font-size: 12px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
}

.crm-btn-unban:hover {
    background-color: #00aa66;
    color: #ffffff;
}

/* Módulo de Trades */
.crm-trades-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.crm-trade-row {
    background-color: #0b0c10;
    border: 1px solid rgba(255, 255, 255, 0.03);
    padding: 16px;
    border-radius: 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
}

.crm-trade-info-header {
    display: flex;
    gap: 8px;
    margin-bottom: 4px;
    align-items: center;
}

.crm-trade-text {
    color: #cccccc;
    font-size: 14px;
    margin: 0;
}

.crm-btn-delete-trade {
    background-color: rgba(255, 74, 74, 0.05);
    border: 1px solid rgba(255, 74, 74, 0.3);
    color: #ff4a4a;
    border-radius: 6px;
    padding: 8px 14px;
    font-size: 11px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
}

.crm-btn-delete-trade:hover {
    background-color: #ff4a4a;
    color: #ffffff;
    border-color: #ff4a4a;
}

/* Paginación */
.crm-pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 16px;
    margin-top: 24px;
    border-top: 1px solid rgba(255, 255, 255, 0.03);
    padding-top: 20px;
}

.crm-page-btn {
    background-color: #0b0c10;
    border: 1px solid rgba(255, 255, 255, 0.05);
    color: #ffffff;
    padding: 8px;
    border-radius: 6px;
    cursor: pointer;
    display: flex;
    align-items: center;
    transition: background-color 0.2s ease;
}

.crm-page-btn:hover:not(:disabled) {
    background-color: #1f2833;
}

.crm-page-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
}

.crm-page-indicator {
    font-size: 13px;
    color: #666666;
}
```
**dashboard.tsx**
```typescript
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import AdminDashboardHTML from './dashboard_html';

interface Profile {
    id: string;
    username: string;
    role: string;
    state: string;
    updated_at: string;
}

interface Trade {
    id: string;
    owner_name: string;
    offering_card_id: string | null;
    looking_for_text: string | null;
    status: string;
    created_at: string;
    owner_id: string | null;
    interested_id: string | null;
}

interface AdminLog {
    id: string;
    admin_id: string;
    admin_username: string;
    action_type: 'BAN' | 'UNBAN' | 'DELETE_TRADE' | 'ROLE_CHANGE' | 'PANIC_ON' | 'PANIC_OFF';
    target_id: string;
    details: string;
    created_at: string;
}

function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(handler);
    }, [value, delay]);
    return debouncedValue;
}

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [currentAdmin, setCurrentAdmin] = useState<Profile | null>(null);
    const [activeTab, setActiveTab] = useState<'metrics' | 'users' | 'trades' | 'logs'>('metrics');
    const [metrics, setMetrics] = useState({ totalUsers: 0, activeTrades: 0, completedTrades: 0 });
    const [maintenanceMode, setMaintenanceMode] = useState(false);
    const [loading, setLoading] = useState(true);

    // Configuración de Perfiles (Usuarios)
    const [users, setUsers] = useState<Profile[]>([]);
    const [userSearch, setUserSearch] = useState('');
    const debouncedUserSearch = useDebounce(userSearch, 400);
    const [userPage, setUserPage] = useState(1);
    const [totalUserPages, setTotalUserPages] = useState(1);

    // Configuración de Trades
    const [trades, setTrades] = useState<Trade[]>([]);
    const [tradeSearch, setTradeSearch] = useState('');
    const debouncedTradeSearch = useDebounce(tradeSearch, 400);
    const [tradePage, setTradePage] = useState(1);
    const [totalTradePages, setTotalTradePages] = useState(1);

    // Historial Forense (Logs)
    const [logs, setLogs] = useState<AdminLog[]>([]);

    const ITEMS_PER_PAGE = 5;

    // 🛡️ 1. CONTROL DE ACCESO INTERNO
    useEffect(() => {
        async function checkAdminAuth() {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                navigate('/login');
                return;
            }

            const { data: profile, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (error || !profile || profile.state === 'banned' || (profile.role !== 'admin' && profile.role !== 'moderator')) {
                await supabase.auth.signOut();
                navigate('/login');
                return;
            }
            setCurrentAdmin(profile);
        }
        checkAdminAuth();
    }, [navigate]);

    // 📝 2. CONECTORES PARA ESCRITURA INMUTABLE DE LOGS
    const insertLog = async (actionType: AdminLog['action_type'], targetId: string, details: string) => {
        try {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session?.user) return;

            const adminId = session.user.id;
            const adminUser = currentAdmin?.username || session.user.email || 'Admin Staff';

            const { error } = await supabase.from('admin_logs').insert({
                admin_id: adminId,
                admin_username: adminUser,
                action_type: actionType,
                target_id: String(targetId),
                details: details
            });

            if (error) console.error('Error insertando log:', error.message);
            if (activeTab === 'logs') fetchLogsData();
        } catch (err) {
            console.error('Error log exception:', err);
        }
    };

    const fetchMetrics = async () => {
        try {
            const { count: uCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
            const { count: tActive } = await supabase.from('trades').select('*', { count: 'exact', head: true }).eq('status', 'open');
            const { count: tClosed } = await supabase.from('trades').select('*', { count: 'exact', head: true }).eq('status', 'completed');

            setMetrics({
                totalUsers: uCount || 0,
                activeTrades: tActive || 0,
                completedTrades: tClosed || 0
            });

            const { data: config } = await supabase
                .from('app_settings')
                .select('maintenance_mode')
                .eq('id', 'system_config')
                .maybeSingle();

            if (config) setMaintenanceMode(config.maintenance_mode);
        } catch (error) {
            console.error('Error fetching metrics:', error);
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchMetrics().finally(() => setLoading(false));
    }, []);

    // Carga y Filtro de Usuarios
    useEffect(() => {
        if (activeTab !== 'users') return;

        async function fetchUsers() {
            setLoading(true);
            try {
                let countQuery = supabase.from('profiles').select('*', { count: 'exact', head: true });
                if (debouncedUserSearch) {
                    countQuery = countQuery.ilike('username', `%${debouncedUserSearch}%`);
                }
                const { count } = await countQuery;
                setTotalUserPages(Math.ceil((count || 0) / ITEMS_PER_PAGE) || 1);

                let dataQuery = supabase.from('profiles').select('*');
                if (debouncedUserSearch) {
                    dataQuery = dataQuery.ilike('username', `%${debouncedUserSearch}%`);
                }

                const from = (userPage - 1) * ITEMS_PER_PAGE;
                const to = from + ITEMS_PER_PAGE - 1;

                const { data, error } = await dataQuery
                    .order('role', { ascending: true })
                    .range(from, to);

                if (error) throw error;
                setUsers(data || []);
            } catch (error) {
                console.error('Error fetching users:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchUsers();
    }, [activeTab, debouncedUserSearch, userPage]);

    useEffect(() => { setUserPage(1); }, [debouncedUserSearch]);

    const fetchTradesData = async () => {
        try {
            let countQuery = supabase.from('trades').select('*', { count: 'exact', head: true });
            if (debouncedTradeSearch) {
                countQuery = countQuery.ilike('owner_name', `%${debouncedTradeSearch}%`);
            }
            const { count } = await countQuery;
            setTotalTradePages(Math.ceil((count || 0) / ITEMS_PER_PAGE) || 1);

            let dataQuery = supabase.from('trades').select('id, owner_name, offering_card_id, looking_for_text, status, created_at, owner_id, interested_id');
            if (debouncedTradeSearch) {
                dataQuery = dataQuery.ilike('owner_name', `%${debouncedTradeSearch}%`);
            }

            const from = (tradePage - 1) * ITEMS_PER_PAGE;
            const to = from + ITEMS_PER_PAGE - 1;

            const { data, error } = await dataQuery
                .order('created_at', { ascending: false })
                .range(from, to);

            if (error) throw error;
            setTrades(data || []);
        } catch (error) {
            console.error('Error fetching trades:', error);
        }
    };

    useEffect(() => {
        if (activeTab !== 'trades') return;
        setLoading(true);
        fetchTradesData().finally(() => setLoading(false));
    }, [activeTab, debouncedTradeSearch, tradePage]);

    useEffect(() => { setTradePage(1); }, [debouncedTradeSearch]);

    const fetchLogsData = async () => {
        setLoading(true);
        const { data } = await supabase.from('admin_logs').select('*').order('created_at', { ascending: false }).limit(30);
        setLogs(data || []);
        setLoading(false);
    };

    useEffect(() => {
        if (activeTab !== 'logs') return;
        fetchLogsData();
    }, [activeTab]);

    // 🔥 3. ESCUCHA SINCRÓNICA REALTIME OPTIMIZADA
    useEffect(() => {
        if (!currentAdmin) return;

        const channel = supabase
            .channel('security-realtime-room')
            .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'profiles' }, async (payload) => {
                if (!payload.new) return;

                // Si el perfil cambiado es el del administrador actual que opera el panel
                if (payload.new.id === currentAdmin.id) {
                    const nextState = payload.new.state;
                    const nextRole = payload.new.role;

                    if (nextState === 'banned' || nextRole === 'user' || nextRole !== currentAdmin.role) {
                        await supabase.auth.signOut();
                        navigate('/login');
                        alert('Tus credenciales o tu rango del sistema han sido actualizados. Por seguridad debes volver a iniciar sesión.');
                        return;
                    }
                }

                // MUTACIÓN LOCAL LIMPIA: Evita re-consultar a la base de datos entera en bucle
                if (activeTab === 'users') {
                    setUsers(prev => prev.map(u => u.id === payload.new.id ? { ...u, ...payload.new } : u));
                }
            })
            .on('postgres_changes', { event: '*', schema: 'public', table: 'trades' }, () => {
                fetchMetrics();
                if (activeTab === 'trades') fetchTradesData();
            })
            .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'app_settings', filter: 'id=eq.system_config' }, async (payload) => {
                if (payload.new && typeof payload.new.maintenance_mode !== 'undefined') {
                    const liveMaint = payload.new.maintenance_mode;
                    setMaintenanceMode(liveMaint);

                    // Si se activa el pánico, expulsa a los moderadores. Solo preserva al admin raíz
                    if (liveMaint && currentAdmin.role !== 'admin') {
                        await supabase.auth.signOut();
                        navigate('/login');
                        alert('El sistema ha entrado en un estado de congelación de emergencia global.');
                    }
                }
            })
            .subscribe();

        return () => { supabase.removeChannel(channel); };
    }, [currentAdmin, activeTab, navigate]);


    const handleToggleBan = async (targetUser: Profile) => {
        if (targetUser.role === 'admin') {
            alert('Jerarquía denegada: No se puede restringir al Administrador raíz.');
            return;
        }
        if (currentAdmin?.role === 'moderator' && targetUser.role === 'moderator') {
            alert('Acción inválida: Un moderador no puede banear a otro miembro del Staff.');
            return;
        }

        const nextState = targetUser.state === 'banned' ? 'active' : 'banned';
        try {
            const { error } = await supabase.from('profiles').update({ state: nextState }).eq('id', targetUser.id);
            if (error) throw error;

            setUsers(prev => prev.map(u => u.id === targetUser.id ? { ...u, state: nextState } : u));
            await insertLog(nextState === 'banned' ? 'BAN' : 'UNBAN', targetUser.id, `Cambió el estado del entrenador @${targetUser.username} a [${nextState.toUpperCase()}].`);
        } catch (error) {
            alert('No se pudo modificar el acceso del entrenador.');
        }
    };

    const handleRoleChange = async (targetUser: Profile, newRole: 'user' | 'moderator') => {
        if (currentAdmin?.role !== 'admin') {
            alert('Permisos insuficientes para reasignar roles estructurales.');
            return;
        }
        try {
            const { error } = await supabase.from('profiles').update({ role: newRole }).eq('id', targetUser.id);
            if (error) throw error;

            setUsers(prev => prev.map(u => u.id === targetUser.id ? { ...u, role: newRole } : u));
            await insertLog('ROLE_CHANGE', targetUser.id, `Cambio de rango para @${targetUser.username} asignándole: [${newRole.toUpperCase()}].`);
        } catch (error) {
            alert('Error al alterar privilegios en el nodo cloud.');
        }
    };

    const handleDeleteTrade = async (tradeId: string) => {
        if (!confirm('¿Seguro que deseas eliminar permanentemente esta oferta del mercado público?')) return;
        try {
            const tradeACancelar = trades.find(t => t.id === tradeId);
            const ownerName = tradeACancelar ? tradeACancelar.owner_name : 'Desconocido';

            const { error } = await supabase.from('trades').delete().eq('id', tradeId);
            if (error) throw error;

            setTrades(prev => prev.filter(t => t.id !== tradeId));
            await insertLog('DELETE_TRADE', tradeId, `Eliminó de forma forzada la oferta de intercambio pública del entrenador @${ownerName}.`);
        } catch (error) {
            alert('No se pudo eliminar la oferta del servidor.');
        }
    };

    const handleTogglePanicButton = async () => {
        if (currentAdmin?.role !== 'admin') return;
        const nextMode = !maintenanceMode;
        if (!confirm(nextMode ? '¿⚠️ CONGELAR SERVIDORES? Provocará la desconexión inmediata de todos los moderadores y usuarios.' : '¿Restaurar el ecosistema de red?')) return;

        try {
            const { data, error } = await supabase
                .from('app_settings')
                .update({ maintenance_mode: nextMode })
                .eq('id', 'system_config')
                .select();

            if (error) throw error;

            if (data && data.length > 0) {
                setMaintenanceMode(data[0].maintenance_mode);
            }

            await insertLog(nextMode ? 'PANIC_ON' : 'PANIC_OFF', 'system_config', nextMode ? 'Bloqueo forzado masivo por brecha o mantenimiento.' : 'Mercado reabierto al público.');
        } catch (err) {
            console.error(err);
            alert('Error al conmutar el estado maestro.');
        }
    };

    return (
        <AdminDashboardHTML
            currentAdmin={currentAdmin}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            metrics={metrics}
            maintenanceMode={maintenanceMode}
            loading={loading}
            users={users}
            userSearch={userSearch}
            setUserSearch={setUserSearch}
            userPage={userPage}
            setUserPage={setUserPage}
            totalUserPages={totalUserPages}
            trades={trades}
            tradeSearch={tradeSearch}
            setTradeSearch={setTradeSearch}
            tradePage={tradePage}
            setTradePage={setTradePage}
            totalTradePages={totalTradePages}
            logs={logs}
            handleToggleBan={handleToggleBan}
            handleRoleChange={handleRoleChange}
            handleDeleteTrade={handleDeleteTrade}
            handleTogglePanicButton={handleTogglePanicButton}
        />
    );
}
```
**dashboard_html.tsx**
```typescript
import Navbar from '../../components/common/navbar';
import './dashboard.css';
import {
    ShieldAlert, Users, ArrowLeftRight, CheckCircle2,
    Search, UserMinus, UserCheck, ChevronLeft, ChevronRight,
    Flame, Shield, ShieldX, ScrollText, Calendar
} from 'lucide-react';

interface AdminDashboardHTMLProps {
    currentAdmin: any;
    activeTab: 'metrics' | 'users' | 'trades' | 'logs';
    setActiveTab: (tab: 'metrics' | 'users' | 'trades' | 'logs') => void;
    metrics: { totalUsers: number, activeTrades: number, completedTrades: number };
    maintenanceMode: boolean;
    loading: boolean;
    users: any[];
    userSearch: string;
    setUserSearch: (val: string) => void;
    userPage: number;
    setUserPage: (page: number) => void;
    totalUserPages: number;
    trades: any[];
    tradeSearch: string;
    setTradeSearch: (val: string) => void;
    tradePage: number;
    setTradePage: (page: number) => void;
    totalTradePages: number;
    logs: any[];
    handleToggleBan: (user: any) => void;
    handleRoleChange: (user: any, role: 'user' | 'moderator') => void;
    handleDeleteTrade: (id: string) => void;
    handleTogglePanicButton: () => void;
}

export default function AdminDashboardHTML({
    currentAdmin, activeTab, setActiveTab, metrics, maintenanceMode, loading,
    users, userSearch, setUserSearch, userPage, setUserPage, totalUserPages,
    trades, tradeSearch, setTradeSearch, tradePage, setTradePage, totalTradePages,
    logs, handleToggleBan, handleRoleChange, handleDeleteTrade, handleTogglePanicButton
}: AdminDashboardHTMLProps) {
    return (
        <div className="crm-container">
            <Navbar />

            <div className="crm-content-wrapper">

                {/* Cabecera del CRM con Botón de Pánico Integrado si eres Admin */}
                <div className="crm-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                    <div>
                        <div className="crm-header-title-box">
                            <ShieldAlert size={28} color="#45a29e" />
                            <h1 className="crm-title">Panel Administrativo — {currentAdmin?.role?.toUpperCase()}</h1>
                        </div>
                        <p className="crm-subtitle">Sesión activa de control: <strong style={{ color: '#45a29e' }}>@{currentAdmin?.username}</strong></p>
                    </div>

                    {currentAdmin?.role === 'admin' && (
                        <button
                            onClick={handleTogglePanicButton}
                            style={{
                                backgroundColor: maintenanceMode ? '#ff4a4a' : 'rgba(255, 74, 74, 0.08)',
                                border: '2px solid #ff4a4a',
                                color: maintenanceMode ? '#fff' : '#ff4a4a',
                                padding: '10px 20px',
                                borderRadius: '6px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                boxShadow: maintenanceMode ? '0 0 15px rgba(255,74,74,0.4)' : 'none',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            <Flame size={16} />
                            {maintenanceMode ? 'SISTEMA CONGELADO (MANTENIMIENTO)' : 'BOTÓN DE PÁNICO (CRISIS)'}
                        </button>
                    )}
                </div>

                {/* Pestañas de Navegación */}
                <div className="crm-tab-container">
                    <button onClick={() => setActiveTab('metrics')} className={`crm-tab-button ${activeTab === 'metrics' ? 'active' : ''}`}>Análisis & KPIs</button>
                    <button onClick={() => setActiveTab('users')} className={`crm-tab-button ${activeTab === 'users' ? 'active' : ''}`}>Gestión de Usuarios & Privilegios</button>
                    <button onClick={() => setActiveTab('trades')} className={`crm-tab-button ${activeTab === 'trades' ? 'active' : ''}`}>Moderación de Trades</button>
                    <button onClick={() => setActiveTab('logs')} className={`crm-tab-button ${activeTab === 'logs' ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><ScrollText size={14} /> Logs Operativos</button>
                </div>

                {loading && <div className="crm-loading-toast">Sincronizando con base de datos cloud...</div>}

                {/* PESTAÑA 1: PANEL DE MÉTRICAS */}
                {activeTab === 'metrics' && (
                    <div className="crm-metrics-grid">
                        <div className="crm-metric-card">
                            <div className="crm-metric-icon-box"><Users size={24} color="#45a29e" /></div>
                            <div>
                                <p className="crm-metric-label">Entrenadores Registrados</p>
                                <p className="crm-metric-value">{metrics.totalUsers}</p>
                            </div>
                        </div>
                        <div className="crm-metric-card">
                            <div className="crm-metric-icon-box"><ArrowLeftRight size={24} color="#ffb03a" /></div>
                            <div>
                                <p className="crm-metric-label">Ofertas Activas Públicas</p>
                                <p className="crm-metric-value">{metrics.activeTrades}</p>
                            </div>
                        </div>
                        <div className="crm-metric-card">
                            <div className="crm-metric-icon-box"><CheckCircle2 size={24} color="#00ff88" /></div>
                            <div>
                                <p className="crm-metric-label">Intercambios Finalizados</p>
                                <p className="crm-metric-value">{metrics.completedTrades}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* PESTAÑA 2: CONTROL DE USUARIOS Y PRIVILEGIOS */}
                {activeTab === 'users' && (
                    <div className="crm-panel-card">
                        <div className="crm-search-wrapper">
                            <Search size={18} color="#666" style={{ marginRight: '8px' }} />
                            <input type="text" placeholder="Buscar entrenador por username..." value={userSearch} onChange={(e) => setUserSearch(e.target.value)} className="crm-search-input" />
                        </div>

                        <div className="crm-table-container">
                            <table className="crm-table">
                                <thead>
                                    <tr className="crm-th-row">
                                        <th className="crm-th">Identificador Único</th>
                                        <th className="crm-th">Entrenador</th>
                                        <th className="crm-th">Rol de Cuenta</th>
                                        <th className="crm-th">Estado Operativo</th>
                                        <th className="crm-th text-right">Acción Directa</th>
                                        <th className="crm-th text-right">Jerarquía Interna</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(u => {
                                        const isSelf = u.id === currentAdmin?.id;
                                        const isTargetAdmin = u.role === 'admin';
                                        const isTargetMod = u.role === 'moderator';
                                        const cannotBeModerated = isTargetAdmin || (currentAdmin?.role === 'moderator' && isTargetMod) || isSelf;

                                        return (
                                            <tr key={u.id} className="crm-tr">
                                                <td className="crm-td-id">{u.id}</td>
                                                <td className="crm-td-name" style={{ color: isTargetAdmin ? '#ffb03a' : isTargetMod ? '#45a29e' : '#fff' }}>
                                                    @{u.username || 'anonimo'} {isSelf && '(Tú)'}
                                                </td>
                                                <td className="crm-td"><span className="crm-badge-role">{u.role.toUpperCase()}</span></td>
                                                <td className="crm-td">
                                                    <span className={u.state === 'active' ? 'crm-status-active' : 'crm-status-banned'}>
                                                        {(u.state || 'active').toUpperCase()}
                                                    </span>
                                                </td>

                                                {/* BAN / ACCESO */}
                                                <td className="crm-td text-right">
                                                    {!cannotBeModerated ? (
                                                        <button onClick={() => handleToggleBan(u)} className={u.state === 'banned' ? 'crm-btn-unban' : 'crm-btn-ban'}>
                                                            {u.state === 'banned' ? <UserCheck size={14} style={{ marginRight: '4px' }} /> : <UserMinus size={14} style={{ marginRight: '4px' }} />}
                                                            {u.state === 'banned' ? 'INDULTAR' : 'BANEAR'}
                                                        </button>
                                                    ) : (
                                                        <span style={{ color: '#444', fontSize: '12px', fontStyle: 'italic' }}>Cuenta Inmune</span>
                                                    )}
                                                </td>

                                                {/* OTORGAMIENTO PRIVILEGIOS DE RANGO */}
                                                <td className="crm-td text-right">
                                                    {currentAdmin?.role === 'admin' && !isSelf ? (
                                                        u.role === 'user' ? (
                                                            <button onClick={() => handleRoleChange(u, 'moderator')} className="crm-btn-unban" style={{ borderColor: '#45a29e', color: '#45a29e' }}>
                                                                <Shield size={12} style={{ marginRight: '4px' }} /> ASCENDER MOD
                                                            </button>
                                                        ) : u.role === 'moderator' ? (
                                                            <button onClick={() => handleRoleChange(u, 'user')} className="crm-btn-ban" style={{ borderColor: 'rgba(255,74,74,0.4)' }}>
                                                                <ShieldX size={12} style={{ marginRight: '4px' }} /> DEGRADAR A USER
                                                            </button>
                                                        ) : <span style={{ color: '#555', fontSize: '12px' }}>Root Master</span>
                                                    ) : (
                                                        <span style={{ color: '#333', fontSize: '11px' }}>Sin Permisos</span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        <div className="crm-pagination">
                            <button disabled={userPage === 1} onClick={() => setUserPage(userPage - 1)} className="crm-page-btn"><ChevronLeft size={16} /></button>
                            <span className="crm-page-indicator">Página {userPage} de {totalUserPages}</span>
                            <button disabled={userPage === totalUserPages} onClick={() => setUserPage(userPage + 1)} className="crm-page-btn"><ChevronRight size={16} /></button>
                        </div>
                    </div>
                )}

                {/* PESTAÑA 3: MODERACIÓN DE TRADES */}
                {activeTab === 'trades' && (
                    <div className="crm-panel-card">
                        <div className="crm-search-wrapper">
                            <Search size={18} color="#666" style={{ marginRight: '8px' }} />
                            <input type="text" placeholder="Filtrar por creador de la oferta..." value={tradeSearch} onChange={(e) => setTradeSearch(e.target.value)} className="crm-search-input" />
                        </div>

                        <div className="crm-trades-list">
                            {trades.length === 0 ? (
                                <p style={{ color: '#666', textAlign: 'center', padding: '20px', margin: 0 }}>No hay ofertas públicas de intercambio publicadas.</p>
                            ) : (
                                trades.map(t => (
                                    <div key={t.id} className="crm-trade-row">
                                        <div>
                                            <div className="crm-trade-info-header">
                                                <span className="crm-td-id" style={{ padding: 0 }}>Ref: {t.id.substring(0, 8)}...</span>
                                                <span style={{ color: '#45a29e', fontSize: '13px', fontWeight: 600 }}>@{t.owner_name}</span>
                                                <span style={{
                                                    fontSize: '11px', padding: '2px 6px', borderRadius: '4px',
                                                    backgroundColor: t.status === 'open' ? 'rgba(0, 255, 136, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                                                    color: t.status === 'open' ? '#00ff88' : '#666'
                                                }}>{t.status.toUpperCase()}</span>
                                            </div>
                                            <p className="crm-trade-text">
                                                <strong style={{ color: '#45a29e' }}>ID Carta Ofertada:</strong> {t.offering_card_id || 'Ninguna'}
                                                <strong style={{ color: '#ffb03a', marginLeft: '16px' }}>Busca:</strong> {t.looking_for_text || 'Cualquier oferta'}
                                            </p>
                                        </div>
                                        <button onClick={() => handleDeleteTrade(t.id)} className="crm-btn-delete-trade">
                                            🗑️ BORRAR OFERTA
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="crm-pagination">
                            <button disabled={tradePage === 1} onClick={() => setTradePage(tradePage - 1)} className="crm-page-btn"><ChevronLeft size={16} /></button>
                            <span className="crm-page-indicator">Página {tradePage} de {totalTradePages}</span>
                            <button disabled={tradePage === totalTradePages} onClick={() => setTradePage(tradePage + 1)} className="crm-page-btn"><ChevronRight size={16} /></button>
                        </div>
                    </div>
                )}

                {/* PESTAÑA 4: LOGS DE AUDITORÍA */}
                {activeTab === 'logs' && (
                    <div className="crm-panel-card">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '420px', overflowY: 'auto' }}>
                            {logs && logs.length > 0 ? (
                                logs.map((l: any) => (
                                    <div key={l.id} style={{
                                        backgroundColor: '#0b0c10', padding: '12px 16px', borderRadius: '6px',
                                        borderLeft: `4px solid ${l.action_type === 'BAN' || l.action_type === 'PANIC_ON' ? '#ff4a4a' : '#45a29e'}`,
                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                    }}>
                                        <div>
                                            <div style={{ display: 'flex', gap: '8px', fontSize: '12px', alignItems: 'center' }}>
                                                <span style={{ color: '#ffb03a', fontWeight: 'bold' }}>@{l.admin_username}</span>
                                                <span style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '1px 4px', borderRadius: '3px', fontSize: '10px' }}>{l.action_type}</span>
                                            </div>
                                            <p style={{ margin: '4px 0 0 0', color: '#ccc', fontSize: '13px' }}>{l.details}</p>
                                        </div>
                                        <div style={{ color: '#444', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <Calendar size={12} />{new Date(l.created_at).toLocaleTimeString()}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p style={{ color: '#555', textAlign: 'center', padding: '20px' }}>No constan auditorías registradas en este nodo.</p>
                            )}
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
```
#### deck
**DeckBuilder.css**
```css
/* DeckBuilder.css */
@import './styles/_variables.css';
@import './styles/_layout.css';
@import './styles/_components-ui.css';
@import './styles/_decks-and-content.css';
@import './styles/_responsive.css';
@import './styles/_sidebar-folder.css'
```
**DeckBuilderHTML.tsx**
```typescript
/* DeckBuilderHTML.tsx */
import React, { useState, useEffect } from 'react';
import './DeckBuilder.css';
import { Preview } from './preview/preview';
import { Notifications } from '../../components/panel/notifications';
import { ChatComponent } from '../../components/chat_global/chat_component';
import { supabase } from '../../lib/supabaseClient';

interface LimitlessDeck {
  name: string;
  share: string;
  winrate: string;
  sprites: string[];
}

interface Card {
  id: string;
  name: string;
  image_url: string;
  type?: string;      
  local_set?: string; 
  category?: string; 
  stage?: string;
  retreat?: number;
  attacks?: any[];
  weaknesses?: any[];
  abilities?: any[];
  effect?: string;
}

interface DeckBuilderHTMLProps {
  currentFolderName: string;
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  filteredDecks: any[];
  selectedDeckId: string | null;
  setSelectedDeckId: (id: string | null) => void;
  deleteConfirmDeckId: string | null;
  setDeleteConfirmDeckId: (id: string | null) => void;
  handleExecuteDeleteDeck: (id: string) => void;
  handleCreateDeck: () => void;
  handleCopyDeck: (deck: any) => void;
  handleCreateFolder: () => void;
  onBackToList: () => void;
  selectedGroup: string | null;
  handleSelectGroup: (id: string) => void;
  deckGroups: any[];
  userId: string;
  icons: { Folder: any; Edit: any; Copy: any; Trash: any; };
  inlineStyles: any;
  showChat: boolean;
  setShowChat: (val: boolean) => void;
  showConfig: boolean;
  setShowConfig: (val: boolean) => void;
  currentBgFile: string;
  backgroundFiles: any[];
  bgPath: string;
  handleBgChange: (fileName: string) => void;
  handleNotificationClick: (id: string) => void;
  configRef: React.RefObject<HTMLDivElement>;
  limitlessPocketDecks: LimitlessDeck[];
}

export const DeckBuilderHTML: React.FC<DeckBuilderHTMLProps> = (props) => {
  const { Folder, Edit, Copy, Trash } = props.icons;
  const selectedDeckData = props.filteredDecks.find(d => d.id === props.selectedDeckId);

  // --- Estados para el Mazo Seleccionado y su buscador ---
  const [deckCards, setDeckCards] = useState<{ card: Card, count: number }[]>([]);
  const [cardSearchQuery, setCardSearchQuery] = useState('');
  const [cardSearchResults, setCardSearchResults] = useState<Card[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // --- 🛠️ Criterio de Ordenamiento ---
  const [sortCriterion, setSortCriterion] = useState<'none' | 'set_alpha' | 'type_alpha'>('none');

  const currentTotal = deckCards.reduce((sum, item) => sum + item.count, 0);

  // Cargar cartas desde el jsonb de tu mazo seleccionado
  useEffect(() => {
    if (!props.selectedDeckId || !selectedDeckData) {
      setDeckCards([]);
      return;
    }

    if (selectedDeckData.cards && Array.isArray(selectedDeckData.cards)) {
      const formatted = selectedDeckData.cards.map((item: any) => {
        return {
          card: item.card || item,
          count: item.count || 1
        };
      });
      setDeckCards(formatted);
    } else {
      setDeckCards([]);
    }
  }, [props.selectedDeckId, selectedDeckData]);

  // Buscador reactivo por texto leyendo de 'cards_library'
  useEffect(() => {
    if (cardSearchQuery.trim().length < 2) {
      if (sortCriterion === 'none') {
        setCardSearchResults([]);
      }
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        let query = supabase.from('cards_library').select('*').ilike('name', `%${cardSearchQuery}%`);
        
        if (sortCriterion === 'set_alpha') query = query.order('local_set', { ascending: true });
        if (sortCriterion === 'type_alpha') query = query.order('type', { ascending: true });

        const { data, error } = await query; 

        if (error) throw error;
        if (data) setCardSearchResults(data);
      } catch (err) {
        console.error("Error buscando en cards_library:", err);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [cardSearchQuery, sortCriterion]);

  // 🛠️ FUNCIÓN AL HACER CLIC EN LOS BOTONES (Carga directa si el buscador está vacío)
  const handleToggleSort = async (criterion: 'set_alpha' | 'type_alpha') => {
    const nextCriterion = sortCriterion === criterion ? 'none' : criterion;
    setSortCriterion(nextCriterion);

    if (cardSearchQuery.trim().length < 2) {
      if (nextCriterion === 'none') {
        setCardSearchResults([]);
        return;
      }

      setIsSearching(true);
      try {
        let columnToSort = nextCriterion === 'set_alpha' ? 'local_set' : 'type';
        const { data, error } = await supabase
          .from('cards_library')
          .select('*')
          .order(columnToSort, { ascending: true });

        if (error) throw error;
        if (data) setCardSearchResults(data);
      } catch (err) {
        console.error("Error al ordenar la biblioteca global:", err);
      } finally {
        setIsSearching(false);
      }
    }
  };

  // Lógica secundaria de ordenamiento en memoria por si acaso
  const processedCards = React.useMemo(() => {
    const result = [...cardSearchResults];
    if (sortCriterion === 'set_alpha') {
      result.sort((a, b) => (a.local_set || '').localeCompare(b.local_set || ''));
    } else if (sortCriterion === 'type_alpha') {
      result.sort((a, b) => (a.type || '').localeCompare(b.type || ''));
    }
    return result;
  }, [cardSearchResults, sortCriterion]);

  const addCardFromSearch = (newCard: Card) => {
    setDeckCards(prev => {
      const existingIndex = prev.findIndex(item => item.card.id === newCard.id);
      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], count: updated[existingIndex].count + 1 };
        return updated;
      }
      return [...prev, { card: newCard, count: 1 }];
    });
  };

  const getFolderName = (folderId?: string) => {
    if (!folderId) return 'Sin Carpeta';
    const group = props.deckGroups.find(g => g.id === folderId);
    return group ? group.name : 'Sin Carpeta';
  };

  const randomPokemonPool = [
    'pikachu', 'charizard', 'mewtwo', 'starmie', 'blastoise', 'venusaur', 'gengar', 'zapdos', 'moltres'
  ];

  const getLocalDeckSprites = (deckName: string): string[] => {
    const nameLower = deckName.toLowerCase();
    if (nameLower.includes('pikachu')) return ['pikachu', 'zapdos'];
    if (nameLower.includes('charizard')) return ['charizard', 'moltres'];
    if (nameLower.includes('mewtwo')) return ['mewtwo', 'gardevoir'];
    
    let hash1 = 0;
    for (let i = 0; i < deckName.length; i++) {
      hash1 = deckName.charCodeAt(i) + ((hash1 << 5) - hash1);
    }
    const index1 = Math.abs(hash1) % randomPokemonPool.length;
    return [randomPokemonPool[index1], randomPokemonPool[(index1 + 1) % randomPokemonPool.length]];
  };

  return (
    <div className="html-main-wrapper">
      <div className="config-background-wrapper" ref={props.configRef}>
        {props.userId && <Notifications userId={props.userId} onNotificationClick={props.handleNotificationClick} />}
        <button className="sd-action-btn chat-toggle-btn" onClick={() => props.setShowChat(!props.showChat)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        </button>
        <button className="sd-action-btn config-toggle-btn" onClick={() => props.setShowConfig(!props.showConfig)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1-2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
        </button>
        {props.showConfig && (
          <div className="config-dropdown-menu">
            <p className="menu-title">Select Background</p>
            {props.backgroundFiles.map((bg) => (
              <button key={bg.id} className={`menu-item-btn ${props.currentBgFile === bg.fileName ? 'active' : ''}`} onClick={() => props.handleBgChange(bg.fileName)}>
                <div className="bg-thumbnail" style={{ backgroundImage: `url(${props.bgPath}${bg.fileName})` }} />
                <span>{bg.displayName}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {props.userId && <ChatComponent userId={props.userId} isOpen={props.showChat} onClose={() => props.setShowChat(false)} />}

      {/* COLUMNA IZQUIERDA */}
      <div className="html-folder-pane">
        <div className="folder-list-container">
          <button className={`folder-btn-item ${props.selectedGroup === 'all' ? 'active' : ''}`} onClick={() => props.handleSelectGroup('all')}>
            <div className="folder-inner-layout"><span className="folder-icon-container folder-icon-dots">•••</span><span className="folder-text-label">(all)</span></div>
          </button>
          {props.deckGroups.map(group => (
            <button key={group.id} className={`folder-btn-item ${props.selectedGroup === group.id ? 'active' : ''}`} onClick={() => props.handleSelectGroup(group.id)}>
              <div className="folder-inner-layout"><span className="folder-icon-container"><Folder size={14} /></span><span className="folder-text-label">{group.name}</span></div>
            </button>
          ))}
          <div className="folder-separator"></div>
          <button className="folder-btn-item add-folder-btn" onClick={props.handleCreateFolder}>
            <div className="folder-inner-layout"><span className="folder-icon-container folder-icon-plus">＋</span><span className="folder-text-label">(add folder)</span></div>
          </button>
        </div>
      </div>

      {/* COLUMNA CENTRAL */}
      <div className="html-center-panel" style={props.inlineStyles.centerPanel}>
        {props.selectedDeckId ? (
          <div className="preview-mode-wrapper">
            <button className="btn-back-list" onClick={props.onBackToList}>← List</button>
            <Preview
              deckId={props.selectedDeckId}
              deckName={selectedDeckData?.name || "Sin nombre"}
              userId={props.userId}
              deckCards={deckCards}
              setDeckCards={setDeckCards}
            />
          </div>
        ) : (
          <>
            <div style={props.inlineStyles.centerHeader}>
              <div className="dynamic-header-title"><Folder size={24} className="header-icon-margin" /><h2 className="title-text">{props.currentFolderName}</h2></div>
              <div style={props.inlineStyles.headerTop}>
                <button id="new-team-button" className="no-border-btn" style={props.inlineStyles.newTeamBtn} onClick={props.handleCreateDeck}>
                  <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="new-team-svg">
                    <circle cx="12" cy="12" r="11" strokeWidth="2.5"></circle>
                    <line x1="12" y1="6" x2="12" y2="18" strokeWidth="2.5"></line>
                    <line x1="6" y1="12" x2="18" y2="12" strokeWidth="2.5"></line>
                  </svg>
                  New Team
                </button>
                <input type="text" placeholder="search teams" className="no-border-input" style={props.inlineStyles.searchInput} value={props.searchTerm} onChange={(e) => props.setSearchTerm(e.target.value)} />
              </div>
            </div>
            <ul className="teamlist">
              {props.filteredDecks.map((deck) => {
                const isConfirmingDelete = props.deleteConfirmDeckId === deck.id;
                const deckSprites = getLocalDeckSprites(deck.name);
                return (
                  <li key={deck.id} className="team-li">
                    <div className={`rank-slot blocklink dark ${props.selectedDeckId === deck.id ? 'active' : ''}`} onClick={() => props.setSelectedDeckId(deck.id)}>
                      <div className="rank-info"><span className="rank-name">{deck.name}</span><span className="rank-meta">Carpeta: {getFolderName(deck.folder_id)}</span></div>
                      <div className="rank-icons">
                        {deckSprites.map((sprite, sIdx) => (
                          <img key={sIdx} src={`https://r2.limitlesstcg.net/pokemon/gen9/${sprite.toLowerCase()}.png`} alt={sprite} style={{ width: '38px', height: '38px', objectFit: 'contain', marginLeft: sIdx > 0 ? '-10px' : '0px', zIndex: 10 - sIdx }} />
                        ))}
                      </div>
                    </div>
                    {isConfirmingDelete ? (
                      <div className="delete-warning-box">
                        <p>¿Borrar: {deck.name}?</p>
                        <button onClick={() => props.handleExecuteDeleteDeck(deck.id)}>Sí</button>
                        <button onClick={() => props.setDeleteConfirmDeckId(null)}>No</button>
                      </div>
                    ) : (
                      <div className="team-actions">
                        <button className="sd-action-btn" onClick={() => props.setSelectedDeckId(deck.id)}><Edit /></button>
                        <button className="sd-action-btn" onClick={(e) => { e.stopPropagation(); props.handleCopyDeck(deck); }}><Copy /></button>
                        <button className="sd-action-btn delete" onClick={(e) => { e.stopPropagation(); props.setDeleteConfirmDeckId(deck.id); }}><Trash /></button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>

      <div className="section-divider-vertical"></div>

      {/* COLUMNA DERECHA */}
      <div className="html-right-pane" style={{ ...props.inlineStyles.teampane, overflowY: 'auto' }}>
        <div className="roomlist html-roomlist-padding">
          <div className="html-ranking-spacing">
            
            {props.selectedDeckId ? (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <h3 className="section-title" style={{ marginBottom: '12px' }}>Añadir Cartas al Mazo ({currentTotal} añadidas)</h3>
                
                {/* Caja del Buscador */}
                <div style={{ position: 'relative', marginBottom: '10px' }}>
                  <input
                    type="text"
                    className="preview-search-input"
                    style={{ 
                      width: '100%', 
                      padding: '10px', 
                      borderRadius: '4px', 
                      background: '#1c1c1c',
                      color: '#fff', 
                      border: '1px solid #444', 
                      fontSize: '11pt',
                      cursor: 'text'
                    }}
                    placeholder="Escribe el nombre de una carta..."
                    value={cardSearchQuery}
                    onChange={(e) => setCardSearchQuery(e.target.value)}
                  />
                  {isSearching && (
                    <div style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', fontSize: '9pt', color: '#888' }}>
                      Cargando...
                    </div>
                  )}
                </div>

                {/* 🛠 * BOTONES DE ORDENAMIENTO GLOBAL INDEPENDIENTES */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                  <button 
                    onClick={() => handleToggleSort('set_alpha')}
                    style={{
                      flex: 1,
                      padding: '8px 6px',
                      fontSize: '9pt',
                      borderRadius: '4px',
                      border: '1px solid #444',
                      cursor: 'pointer',
                      fontWeight: sortCriterion === 'set_alpha' ? 'bold' : 'normal',
                      background: sortCriterion === 'set_alpha' ? '#3a5a40' : '#222',
                      color: '#fff',
                      transition: 'background 0.2s'
                    }}
                  >
                    {sortCriterion === 'set_alpha' ? '✓ Por Set' : 'Ordenar por Set'}
                  </button>

                  <button 
                    onClick={() => handleToggleSort('type_alpha')}
                    style={{
                      flex: 1,
                      padding: '8px 6px',
                      fontSize: '9pt',
                      borderRadius: '4px',
                      border: '1px solid #444',
                      cursor: 'pointer',
                      fontWeight: sortCriterion === 'type_alpha' ? 'bold' : 'normal',
                      background: sortCriterion === 'type_alpha' ? '#3a5a40' : '#222',
                      color: '#fff',
                      transition: 'background 0.2s'
                    }}
                  >
                    {sortCriterion === 'type_alpha' ? '✓ Por Tipo' : 'Ordenar por Tipo'}
                  </button>
                </div>

                {/* Parrilla de 5 Columnas */}
                {processedCards.length > 0 ? (
                  <div 
                    className="cards-search-grid" 
                    style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(5, 1fr)', 
                      gap: '6px', 
                      background: '#151515', 
                      padding: '8px', 
                      borderRadius: '6px',
                      border: '1px solid #333',
                      maxHeight: 'calc(100vh - 280px)', 
                      overflowY: 'auto'
                    }}
                  >
                    {processedCards.map(card => (
                      <div 
                        key={card.id} 
                        className="grid-card-item" 
                        onClick={() => addCardFromSearch(card)}
                        title={`${card.name}\nSet: ${card.local_set || 'N/A'}\nTipo: ${card.type || 'N/A'}`}
                        style={{ 
                          cursor: 'pointer', 
                          display: 'flex', 
                          flexDirection: 'column', 
                          alignItems: 'center',
                          transition: 'transform 0.12s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.06)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        <img 
                          src={card.image_url || 'https://via.placeholder.com/120x170?text=No+Img'} 
                          alt={card.name} 
                          style={{ 
                            width: '100%', 
                            height: 'auto', 
                            borderRadius: '4px', 
                            boxShadow: '0 2px 4px rgba(0,0,0,0.6)',
                            aspectRatio: '3/4',
                            objectFit: 'cover'
                          }} 
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  !isSearching && (
                    <p style={{ color: '#888', fontSize: '10pt', textAlign: 'center', marginTop: '20px' }}>
                      {sortCriterion !== 'none' 
                        ? 'No hay cartas para mostrar.' 
                        : 'Usa los botones superiores o escribe un nombre para ver cartas.'}
                    </p>
                  )
                )}
              </div>
            ) : (
              <>
                <div style={{ marginBottom: '12px' }}>
                  <h3 className="section-title" style={{ margin: 0 }}>Limitless Meta (Pocket)</h3>
                </div>

                {props.limitlessPocketDecks && props.limitlessPocketDecks.length > 0 ? (
                  props.limitlessPocketDecks.map((deck, index) => (
                    <div key={index} className="rank-slot blocklink dark dynamic-meta-hover" style={{ cursor: 'pointer', marginBottom: '8px' }}>
                      <div className="rank-number">#{index + 1}</div>
                      <div className="rank-info">
                        <span className="rank-name">{deck.name}</span>
                        <span className="rank-meta">Uso: {deck.share} • <strong>{deck.winrate} WR</strong></span>
                      </div>
                      <div className="rank-icons">
                        {deck.sprites.map((sprite, sIdx) => (
                          <img key={sIdx} src={`https://r2.limitlesstcg.net/pokemon/gen9/${sprite.toLowerCase()}.png`} alt={sprite} style={{ width: '38px', height: '38px', objectFit: 'contain', marginLeft: sIdx > 0 ? '-10px' : '0px' }} />
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ fontSize: '9pt', color: '#888', textAlign: 'center', marginTop: '20px' }}>Cargando los mejores mazos de Limitless...</p>
                )}
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};
```
**PageDeckBuilder.tsx**
```typescript
/* pages/deck/PageDeckBuilder.tsx */
import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../../components/common/navbar';
import { DeckBuilderHTML } from './DeckBuilderHTML';
import { supabase } from '../../lib/supabaseClient';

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

interface Deck {
  id: string;
  name: string;
  user_id: string;
  cards?: { card: Card, count: number }[];
  updated_at?: string;
  format?: string;
  folder_id?: string | null;
}

interface DeckGroup {
  id: string;
  name: string;
  decks: Deck[];
}

interface LimitlessDeck {
  name: string;
  share: string;
  winrate: string;
  sprites: string[];
}

const BACKGROUND_FILES = [
  { id: 'bg1', fileName: 'fondo1.png', displayName: 'Background 1' },
  { id: 'bg2', fileName: 'fondo2.png', displayName: 'Background 2' },
  { id: 'bg3', fileName: 'fondo3.jpg', displayName: 'Background 3' },
  { id: 'bg4', fileName: 'fondo4.jpg', displayName: 'Background 4' },
  { id: 'bg5', fileName: 'fondo5.jpg', displayName: 'Background 5' },
];

const BG_STORAGE_KEY = 'deckbuilder-pref-bg';

// 📊 Lista global fija del Metagame
const MOCKED_META_DATA: LimitlessDeck[] = [
  { name: "Pikachu ex / Zapdos ex", share: "18.45%", winrate: "54.20%", sprites: ["pikachu", "zapdos"] },
  { name: "Charizard ex / Moltres ex", share: "14.20%", winrate: "52.85%", sprites: ["charizard", "moltres"] },
  { name: "Mewtwo ex / Gardevoir", share: "12.10%", winrate: "53.10%", sprites: ["mewtwo", "gardevoir"] },
  { name: "Starmie ex / Greninja", share: "9.55%", winrate: "51.40%", sprites: ["starmie", "greninja"] },
  { name: "Venusaur ex / Celebi", share: "7.12%", winrate: "50.30%", sprites: ["venusaur", "celebi"] },
  { name: "Dragonite / Weezing", share: "6.40%", winrate: "49.80%", sprites: ["dragonite", "weezing"] },
  { name: "Marowak ex / Lucario", share: "5.85%", winrate: "51.10%", sprites: ["marowak", "lucario"] },
  { name: "Melmetal / Dialga", share: "4.90%", winrate: "48.70%", sprites: ["melmetal", "dialga"] },
  { name: "Articuno ex / Frosmoth", share: "4.15%", winrate: "50.25%", sprites: ["articuno", "frosmoth"] },
  { name: "Gengar ex / Alakazam", share: "3.15%", winrate: "47.60%", sprites: ["gengar", "alakazam"] }
];

export default function PageDeckBuilder() {
  const [userId, setUserId] = useState<string>("");
  const [deckGroups, setDeckGroups] = useState<DeckGroup[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<string | null>('all');
  const [selectedDeckId, setSelectedDeckId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [deleteConfirmDeckId, setDeleteConfirmDeckId] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [currentBgFile, setCurrentBgFile] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const savedBg = localStorage.getItem(BG_STORAGE_KEY);
      return savedBg || 'fondo4.jpg';
    }
    return 'fondo4.jpg';
  });

  const configRef = useRef<HTMLDivElement>(null);
  const bgPath = '../../public-images/ui/backgrounds/';

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUserId(session.user.id);
        fetchDecksFromSupabase(session.user.id);
      }
    };
    init();

    const handleClickOutside = (e: MouseEvent) => {
      if (configRef.current && !configRef.current.contains(e.target as Node)) {
        setShowConfig(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleBgChange = (fileName: string) => {
    setCurrentBgFile(fileName);
    localStorage.setItem(BG_STORAGE_KEY, fileName);
    setShowConfig(false);
  };

  const fetchDecksFromSupabase = async (uid: string) => {
    const { data: foldersData } = await supabase
      .from('folders')
      .select('*')
      .eq('user_id', uid)
      .order('name');

    const { data: decksData, error } = await supabase
      .from('decks')
      .select('*')
      .eq('user_id', uid)
      .order('updated_at', { ascending: false });

    if (!error && decksData) {
      const groups: DeckGroup[] = [];
      groups.push({
        id: 'main',
        name: 'Mis Mazos',
        decks: decksData.filter(d => !d.folder_id) as Deck[]
      });

      foldersData?.forEach(folder => {
        groups.push({
          id: folder.id,
          name: folder.name,
          decks: decksData.filter(d => d.folder_id === folder.id) as Deck[]
        });
      });

      setDeckGroups(groups);
    }
  };

  const handleBackToList = () => {
    setSelectedDeckId(null);
    if (userId) fetchDecksFromSupabase(userId);
  };

  const handleNotificationClick = (relatedId: string) => {
    console.log("Notificación interactuada desde la edición de mazos. ID:", relatedId);
    setShowChat(true);
  };

  const handleExportToClipboard = async (deck: Deck) => {
    try {
      if (!deck.cards || deck.cards.length === 0) return alert("El mazo está vacío");

      const text = deck.cards.map(item => {
        const c = item.card;
        let detail = `${c.name} (ID: ${c.id}) x${item.count}\n`;
        if (c.type) detail += `Type: ${c.type}\n`;
        if (c.category) detail += `Category: ${c.category}\n`;
        if (c.stage) detail += `Stage: ${c.stage}\n`;
        if (c.retreat !== undefined && c.retreat !== null) detail += `Retreat Cost: ${c.retreat}\n`;

        if (c.abilities && Array.isArray(c.abilities) && c.abilities.length > 0) {
          detail += `Abilities:\n${c.abilities.map(a => `   - ${a.name}: ${a.effect}`).join('\n')}\n`;
        }
        if (c.attacks && Array.isArray(c.attacks) && c.attacks.length > 0) {
          detail += `Attacks:\n${c.attacks.map(a => `   - ${a.name}: ${a.damage || 0} dmg${a.effect ? ` (${a.effect})` : ''}`).join('\n')}\n`;
        }
        if (c.weaknesses && Array.isArray(c.weaknesses) && c.weaknesses.length > 0) {
          detail += `Weakness: ${c.weaknesses.map(w => `${w.type} ${w.value}`).join(', ')}\n`;
        }
        if (c.effect) detail += `Effect: ${c.effect}\n`;

        return detail;
      }).join('---\n\n');

      await navigator.clipboard.writeText(text);
      alert("Mazo detallado copiado al portapapeles (Formato compatible).");
    } catch (err) {
      alert("Error al copiar");
    }
  };

  const handleCreateDeck = async () => {
    if (!userId) return alert("Inicia sesión para crear mazos");
    const folderId = (selectedGroup !== 'all' && selectedGroup !== 'main') ? selectedGroup : null;
    const newDeck = {
      user_id: userId,
      name: "Nuevo Mazo",
      cards: [],
      is_public: false,
      folder_id: folderId
    };
    const { data, error } = await supabase.from('decks').insert([newDeck]).select().single();
    if (error) alert("Error al crear: " + error.message);
    else {
      await fetchDecksFromSupabase(userId);
      setSelectedDeckId(data.id);
    }
  };

  const handleCreateFolder = async () => {
    const folderName = prompt("Nombre de la nueva carpeta:");
    if (!folderName || !userId) return;
    const { error } = await supabase.from('folders').insert([{ name: folderName, user_id: userId }]);
    if (error) alert("Error al crear carpeta: " + error.message);
    else fetchDecksFromSupabase(userId);
  };

  const handleExecuteDeleteDeck = async (deckId: string) => {
    const { error } = await supabase.from('decks').delete().eq('id', deckId);
    if (error) alert("Error al borrar: " + error.message);
    else {
      if (selectedDeckId === deckId) setSelectedDeckId(null);
      setDeleteConfirmDeckId(null);
      fetchDecksFromSupabase(userId);
    }
  };

  const allDecks: Deck[] = deckGroups.flatMap((g) => g.decks);
  const filteredDecks: Deck[] = (selectedGroup === 'all'
    ? allDecks
    : deckGroups.find((g) => g.id === selectedGroup)?.decks || []
  ).filter((d) => d.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const currentFolderName = selectedGroup === 'all' ? 'All Teams' : deckGroups.find((g) => g.id === selectedGroup)?.name || '';

  const icons = {
    Folder: ({ size = 20, style = {} }: any) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
      </svg>
    ),
    Edit: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>,
    Copy: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>,
    Trash: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
  };

  return (
    <div
      className="deckbuilder-main-container"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${bgPath}${currentBgFile})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transition: 'background-image 0.3s ease'
      }}
    >
      <Navbar />

      <div style={inlineStyles.root}>
        <DeckBuilderHTML
          currentFolderName={currentFolderName}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filteredDecks={filteredDecks}
          selectedDeckId={selectedDeckId}
          setSelectedDeckId={setSelectedDeckId}

          deleteConfirmDeckId={deleteConfirmDeckId}
          setDeleteConfirmDeckId={setDeleteConfirmDeckId}
          handleExecuteDeleteDeck={handleExecuteDeleteDeck}

          handleCreateDeck={handleCreateDeck}
          handleCopyDeck={handleExportToClipboard}
          handleCreateFolder={handleCreateFolder}
          onBackToList={handleBackToList}
          selectedGroup={selectedGroup}
          handleSelectGroup={(id) => { setSelectedGroup(id); setSelectedDeckId(null); }}
          deckGroups={deckGroups}
          icons={icons}
          inlineStyles={inlineStyles}
          userId={userId}

          showChat={showChat}
          setShowChat={setShowChat}
          showConfig={showConfig}
          setShowConfig={setShowConfig}
          currentBgFile={currentBgFile}
          backgroundFiles={BACKGROUND_FILES}
          bgPath={bgPath}
          handleBgChange={handleBgChange}
          handleNotificationClick={handleNotificationClick}
          configRef={configRef}

          limitlessPocketDecks={MOCKED_META_DATA}
        />
      </div>
    </div>
  );
}

const inlineStyles: Record<string, React.CSSProperties> = {
  root: {
    display: 'flex',
    width: '100%',
    height: 'calc(100vh - 50px)',
    fontFamily: 'Verdana, sans-serif',
    color: '#DDD',
    overflow: 'hidden'
  },
  mainContainer: { display: 'flex', width: '100%', height: '100%' },
  folderPane: { width: '200px', height: '100%', background: '#484848', borderRight: '1px solid #888', display: 'flex', flexDirection: 'column', zIndex: 2 },
  folderList: { display: 'flex', flexDirection: 'column', height: '100%' },
  folderListAfter: { flex: '1 1 0%', borderRight: '1px solid #888' },
  selectFolder: { display: 'block', padding: '4px 0 4px 15px', border: '0', background: 'transparent', color: '#DDD', fontSize: '9pt', textAlign: 'left', cursor: 'pointer', width: '100%', borderRight: '1px solid #888' },
  selectFolderActive: { background: 'rgba(14, 18, 21, 0.6)', color: '#FFF', borderTop: '1px solid #888', borderBottom: '1px solid #888', borderLeft: '1px solid #888', borderRight: 'none', borderTopLeftRadius: '4px', borderBottomLeftRadius: '4px', width: 'calc(100% + 1px)', position: 'relative', zIndex: 10 },
  folderSep: { height: '12px' },
  centerPanel: { width: '600px', height: '100%', background: 'transparent', borderLeft: '1px solid rgba(136,136,136,0.3)', padding: '10px', display: 'flex', flexDirection: 'column', zIndex: 1, overflowY: 'auto' },
  centerHeader: { marginBottom: '15px' },
  headerTop: { display: 'flex', gap: '8px' },
  newTeamBtn: { padding: '5px 10px', background: '#eee', borderRadius: '4px', color: '#000', border: '1px solid #888', fontWeight: 'bold', cursor: 'pointer' },
  searchInput: { flex: 1, padding: '5px', borderRadius: '3px', border: '1px solid #444', background: 'rgba(34,34,34,0.7)', color: '#fff' },
  teampane: { flex: 1, height: '100%', background: 'transparent', borderLeft: '1px solid rgba(68,68,68,0.3)' }
};
```
##### preview
**preview.css**
```css
/* preview.css */

/* --- CONTENEDOR PRINCIPAL: Transparente --- */
.preview-independent-container {
    position: relative;
    padding: 15px;
    background-color: transparent;
    color: #fff;
    font-family: Verdana, Helvetica, Arial, sans-serif;
    height: 100%;
    box-sizing: border-box;
}

/* --- BARRA SUPERIOR: más brutalista --- */
.preview-header-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #0d1526 !important;
    border: 2px solid #c0caf5 !important;
    box-shadow: 4px 4px 0px #7aa2f7 !important;
    border-radius: 0px !important;
    padding: 10px 15px;
    margin-bottom: 20px;
}

/* --- INPUT DE NOMBRE --- */
.deck-name-input {
    background: #000;
    border: 1px solid #3f444e;
    border-radius: 3px;
    color: #e0e0e0;
    padding: 4px 8px;
    font-size: 13px;
    width: 200px;
}

.preview-counter {
    font-size: 11px;
    color: #DDD;
    margin-left: 10px;
}

.preview-counter.full {
    color: #ef4444;
    font-weight: bold;
}

/* --- BOTONES (Tu CSS Integrado) --- */
.preview-btn-exchange,
.preview-btn-save,
.import-confirm-btn,
.export-copy-btn {
    cursor: pointer;
    text-align: center;
    text-decoration: none;
    border-radius: 5px;
    font-family: Verdana, Helvetica, Arial, sans-serif;
    display: inline-block;
    color: #222222;
    text-shadow: 0 1px 0 white;
    border: 1px solid #AAAAAA;
    background: #e3e3e3;
    background: linear-gradient(to bottom, #f6f6f6, #d3d3d3);
    font-size: 9pt;
    padding: 3px 8px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, .2), inset 0 -1px 2px rgba(255, 255, 255, 1);
    transition: none;
}

/* Hover Global (Claro) */
.preview-btn-exchange:hover,
.preview-btn-save:hover,
.import-confirm-btn:hover,
.export-copy-btn:hover {
    background: #cfcfcf;
    background: linear-gradient(to bottom, #f2f2f2, #b2b2b2);
    border-color: #606060;
}

/* --- MODO DARK PARA BOTONES --- */
.preview-independent-container .preview-btn-exchange,
.preview-independent-container .preview-btn-save,
.preview-independent-container .import-confirm-btn,
.preview-independent-container .export-copy-btn {
    background: #2b2c31;
    background: linear-gradient(to bottom, #393d46, #2b2c31);
    box-shadow: 0.5px 1px 2px rgba(255, 255, 255, 0.45), inset 0.5px 1px 1px rgba(255, 255, 255, 0.5);
    border-color: #34373b;
    text-shadow: none;
    color: #F9F9F9;
}

/* Hover Dark */
.preview-independent-container .preview-btn-exchange:hover,
.preview-independent-container .preview-btn-save:hover,
.preview-independent-container .import-confirm-btn:hover,
.preview-independent-container .export-copy-btn:hover {
    background: #3e4149;
    background: linear-gradient(to bottom, #646877, #3e4149);
    border-color: #50555b;
}

/* --- GRID DE CARTAS (Slots Cuadrados/Verticales) --- */
.preview-slots-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(115px, 1fr));
    column-gap: 15px;
    row-gap: 45px;
    /* ← más espacio entre filas para el qty */
    margin-bottom: 30px;
    padding-bottom: 30px;
}

.preview-slot-item {
    position: relative;
    aspect-ratio: 1 / 1.4;
    background: #0d1526 !important;
    border-radius: 0px !important;
    overflow: visible !important;
    /* ← cambia hidden por visible */
    transition: transform 0.1s ease;
}

.preview-slot-item:hover {
    transform: translate(2px, 2px) !important;

}

.preview-slot-content {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
}

.preview-mini-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

/* Overlay inferior */
.preview-slot-qty-bar {
    position: absolute;
    bottom: -28px;
    /* ← sale fuera de la carta */
    left: 0;
    width: 100%;
    background: #0d1526;
    border: 2px solid #7aa2f7;
    padding: 3px 0;
    text-align: center;
}

.preview-card-qty {
    font-size: 16px;
    color: #7aa2f7;
    font-weight: 900;
    text-shadow: 0px 0px 8px rgba(122, 162, 247, 0.7), 1px 1px 2px #000;
}

.preview-card-name {
    display: block;
    font-size: 10px;
    color: #DDD;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* Cantidad en Azul Eléctrico */
/* --- CANTIDAD: mantiene el azul eléctrico que ya tienes --- */
.preview-card-qty {
    font-size: 16px;
    color: #7aa2f7;
    /* alineado con la sombra */
    font-weight: 900;
    text-shadow: 0px 0px 8px rgba(122, 162, 247, 0.7), 1px 1px 2px #000;
}

/* Controles flotantes */
.preview-slot-controls {
    position: absolute;
    top: 5px;
    right: 5px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    opacity: 0;
    transition: opacity 0.2s;
}

.preview-slot-item:hover .preview-slot-controls {
    opacity: 1;
}

.preview-slot-controls button {
    width: 28px;
    height: 28px;
    background: rgba(0, 0, 0, 0.8);
    border: 1px solid #555;
    color: white;
    border-radius: 4px;
    cursor: pointer;
}

/* PANEL EXCHANGE FLOTANTE */
.preview-exchange-panel {
    position: absolute;
    top: 70px;
    left: 15px;
    right: 15px;
    z-index: 100;
    background: rgba(20, 20, 23, 0.95);
    padding: 15px;
    border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8);
    border: 1px solid #444;
}

.preview-exchange-panel textarea {
    width: 100%;
    height: 150px;
    background: #111;
    color: #eee;
    border: 1px solid #333;
    padding: 10px;
    resize: none;
    margin-bottom: 10px;
    box-sizing: border-box;
}

.exchange-btns {
    display: flex;
    gap: 10px;
}

/* --- BUSCADOR Y DROPDOWN COMPACTO --- */
.preview-search-box {
    position: relative;
    width: 100%;
}

.preview-search-input {
    width: 100%;
    padding: 10px;
    background: rgba(26, 26, 26, 0.8);
    border: 1px solid #444;
    color: #fff;
    border-radius: 5px;
    box-sizing: border-box;
}

.preview-search-input:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background: rgba(50, 5, 5, 0.3);
}

.preview-results-dropdown {
    position: absolute;
    bottom: 100%;
    /* Aparece hacia arriba para no tapar el grid */
    left: 0;
    right: 0;
    background: #1a1a1a;
    border: 1px solid #444;
    border-radius: 6px;
    max-height: 250px;
    overflow-y: auto;
    margin-bottom: 8px;
    z-index: 999;
    box-shadow: 0 -10px 20px rgba(0, 0, 0, 0.5);
}

.preview-result-row {
    display: flex;
    align-items: center;
    padding: 6px 10px;
    cursor: pointer;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.preview-result-row:hover {
    background: rgba(255, 255, 255, 0.1);
}

.result-img-compact {
    width: 32px;
    /* Tamaño pequeño para el dropdown */
    height: auto;
    border-radius: 2px;
    margin-right: 12px;
}

.result-text {
    display: flex;
    flex-direction: column;
}

.result-name {
    font-size: 0.85rem;
    font-weight: 500;
    color: #fff;
}

.result-id-small {
    font-size: 0.7rem;
    color: #888;
}
```
**preview.tsx**
```typescript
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
```
##### styles
**_components-ui.css**
```css
/* _components-ui.css */

/* --- CONFIG, NOTIFICACIONES Y BOTONES DE ENCABEZADO --- */
.config-background-wrapper {
    position: absolute;
    top: 0px;
    right: 25px;
    z-index: 1000;
    display: flex;
    align-items: center;
    gap: 12px;
}

.config-background-wrapper svg {
    display: block;
}

button.config-toggle-btn,
button.chat-toggle-btn,
.config-background-wrapper>button,
.config-background-wrapper .notification-trigger-btn {
    width: 44px !important;
    height: 44px !important;
    padding: 0 !important;
    background: #ffffff !important;
    border: var(--border-thick) !important;
    box-shadow: 4px 4px 0px var(--black) !important;
    cursor: pointer;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    border-radius: 0px !important;
    transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease;
}

button.config-toggle-btn:hover,
button.chat-toggle-btn:hover,
.config-background-wrapper>button:hover {
    transform: translate(2px, 2px) !important;
    box-shadow: 2px 2px 0px var(--black) !important;
    background: var(--yellow) !important;
}

/* Desplegables Comunes */
.config-dropdown-menu,
.activity-center-dropdown {
    position: absolute;
    top: 52px;
    right: 0;
    background: #ffffff !important;
    border: var(--border-thick) !important;
    width: 280px !important;
    padding: 15px !important;
    box-shadow: 5px 5px 0px var(--black) !important;
    display: flex;
    flex-direction: column;
    gap: 12px;
    z-index: 2000;
    border-radius: 0px !important;
    font-family: 'Space Grotesk', sans-serif !important;
}

.menu-title,
.activity-center-title {
    font-size: 11px !important;
    color: var(--black) !important;
    margin: 0 0 4px 0 !important;
    text-transform: uppercase !important;
    font-weight: 900 !important;
    letter-spacing: 0.05em !important;
    border-bottom: 3px solid var(--neon-green) !important;
    padding-bottom: 6px !important;
}

/* Botones del menú de fondos */
button.menu-item-btn {
    background: #ffffff !important;
    border: var(--border-thick) !important;
    color: var(--black) !important;
    padding: 10px !important;
    text-align: center;
    cursor: pointer;
    font-size: 13px;
    font-weight: 800;
    text-transform: uppercase;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    box-shadow: 4px 4px 0px var(--black) !important;
    border-radius: 0px !important;
    width: 100%;
    transition: all 0.1s ease;
}

button.menu-item-btn:hover {
    background: var(--yellow) !important;
    transform: translate(2px, 2px) !important;
    box-shadow: 2px 2px 0px var(--black) !important;
}

button.menu-item-btn.active {
    background: var(--black) !important;
    color: #ffffff !important;
    box-shadow: none !important;
}

button.menu-item-btn.active svg {
    stroke: #ffffff !important;
}

.bg-thumbnail {
    width: 100%;
    height: 60px;
    background-size: cover;
    background-position: center;
    border: 2px solid var(--black);
}

/* inputs del buscador central */
input.no-border-input {
    background: #ffffff;
    border: var(--border-thick);
    color: var(--black);
    padding: 6px 10px;
    font-size: 12px;
    height: 44px;
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 700;
    box-shadow: 4px 4px 0px var(--black);
    margin-left: 30px;
}

input.no-border-input:focus {
    background: var(--yellow);
    outline: none;
}
```
**_decks-and-content.css**
```css
/* _decks-and-content.css */

/* =======================================================================
   PANEL CENTRAL: MAZOS DEL USUARIO
   ======================================================================= */
.dynamic-center-header {
    margin-bottom: 24px;
}

.header-controls-flex {
    display: flex;
    align-items: center;
    gap: 0px;
    margin-left: 30px;
}

.dynamic-header-title {
    display: flex;
    align-items: center;
    margin-bottom: 18px;
    color: #ffffff;
    margin-left: 30px;
    gap: 12px;
}

.title-text {
    font-family: 'Syne', sans-serif;
    margin: 0;
    font-size: 22px;
    font-weight: 900;
    text-transform: uppercase;
    color: #ffffff;
}

/* Clon de la Navbar aplicada a New Team y Volver */
button.no-border-btn#new-team-button,
button.btn-back-list {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    height: 44px !important;
    white-space: nowrap !important;
    position: relative !important;
    padding: 2px 12px !important;
    top: 0px !important;
    border-radius: 0px !important;
    box-sizing: border-box !important;
    text-decoration: none !important;
    cursor: pointer !important;
    z-index: 2 !important;
    font-family: 'Space Grotesk', Verdana, sans-serif !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    text-transform: uppercase !important;
    color: #000000 !important;
    text-shadow: none !important;
    background: #ffffff !important;
    border: 4px solid #000000 !important;
    box-shadow: none !important;
    transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease, z-index 0.1s ease;
}

button.no-border-btn#new-team-button {
    width: 125px !important;
    min-width: 125px !important;
    margin: 0 -4px 0 0 !important;
    gap: 6px !important;
}

button.btn-back-list {
    width: 105px !important;
    min-width: 105px !important;
    margin: 0 0 15px 30px !important;
}

button.no-border-btn#new-team-button:hover,
button.btn-back-list:hover {
    background: #e2e8f0 !important;
    color: #000000 !important;
    transform: translate(2px, 2px) !important;
    z-index: 10 !important;
}

.new-team-svg {
    width: 22px !important;
    height: 22px !important;
    margin-right: 8px;
    vertical-align: middle;
    display: inline-block;
}

button#new-team-button .new-team-svg circle,
button#new-team-button .new-team-svg line {
    stroke: var(--black) !important;
}

/* =======================================================================
   LISTADO DE EQUIPOS / RANKINGS
   ======================================================================= */
.teamlist {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    margin-left: 30px;
    align-items: center;
}

.team-li {
    display: flex;
    align-items: center;
    margin-bottom: 12px;
    gap: 12px;
}

.team-li .rank-slot,
.rank-slot {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    width: 600px !important;
    height: 62px !important;
    padding: 0 12px !important;
    background: #eef2ff !important;
    /* blanco con tinte azulado frío */
    border: 2px solid #1a1f35 !important;
    /* borde casi negro, acorde al fondo */
    gap: 12px !important;
    overflow: hidden !important;
    position: relative !important;
    z-index: 2 !important;
    margin-top: 0 !important;
    box-shadow: 5px 5px 0px #1a2a5e !important;
    /* sombra azul muy oscuro, del tono del fondo */
    transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease;
}

.team-li .rank-slot:hover,
.rank-slot:hover {
    background: #dde4ff !important;
    transform: translate(2px, 2px) !important;
    box-shadow: 3px 3px 0px #1a2a5e !important;
}

.rank-number {
    font-size: 16px;
    font-weight: 900;
    color: #1a1f35;
    min-width: 25px;
}

.rank-info {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
}

.rank-name {
    font-weight: 800;
    color: #1a1f35;
    font-size: 13px;
    text-transform: uppercase;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.rank-meta {
    font-size: 11px;
    font-weight: 700;
    color: #4a5080;
}

.rank-icons {
    display: flex !important;
    align-items: center;
    justify-content: flex-end;
    flex-shrink: 0;
    min-width: 80px;
}

/* =======================================================================
   BOTONES DE EDICIÓN (EDIT / COPY / TRASH)
   ======================================================================= */
.team-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

button.sd-action-btn,
.team-actions button {
    cursor: pointer !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 0 !important;
    width: 42px !important;
    height: 44px !important;
    margin: 0 !important;
    position: relative;
    z-index: 2;
    background: #ffffff !important;
    border: var(--border-thick) !important;
    box-shadow: 4px 4px 0px var(--black) !important;
    border-radius: 0px !important;
    transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease;
}

button.sd-action-btn:hover,
.team-actions button:hover {
    background: #edf2f7 !important;
    transform: translate(2px, 2px) !important;
    box-shadow: 2px 2px 0px var(--black) !important;
    z-index: 10;
}

button.sd-action-btn.delete:hover,
.team-actions button.delete:hover {
    background: #cbd5e1 !important;
}

/* =======================================================================
   SPRITES POKÉMON
   ====================================================================== */
.picon {
    width: 40px;
    height: 30px;
    display: inline-block;
    background: transparent url(https://play.pokemonshowdown.com/sprites/pokemonicons-sheet.png?v21) no-repeat;
    filter: drop-shadow(1px 1px 0px var(--black));
}

.p1 {
    background-position: -160px -450px;
}

.p4 {
    background-position: -120px -690px;
}

/* =======================================================================
   SECCIÓN DERECHA: ACTIVITY CENTER & ROOMS
   ======================================================================= */
.blocklink {
    display: block;
    margin: 6px 0px;
    padding: 10px 14px;
    border: var(--border-thick);
    background: #ffffff;
    text-decoration: none;
    color: var(--black);
    cursor: pointer;
    font-size: 14px;
    font-weight: 800;
    text-transform: uppercase;
    box-shadow: 5px 5px 0px var(--black);
    transition: all 0.1s ease;
}

.blocklink:hover {
    background: #edf2f7 !important;
    transform: translate(2px, 2px);
    box-shadow: 3px 3px 0px var(--black);
}

.roomlist h3 {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 900;
    color: #ffffff;
    margin: 20px 0 10px 0;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border-bottom: 2px solid rgba(255, 255, 255, 0.2);
    /* Línea neón verde cambiada a un blanco translúcido sutil */
    padding-bottom: 6px;
}

.activity-center-body {
    max-height: 350px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.activity-item {
    padding: 12px !important;
    border: var(--border-thick) !important;
    background-color: #ffffff !important;
    box-shadow: 3px 3px 0px var(--black) !important;
    transition: transform 0.1s ease, box-shadow 0.1s ease;
}

.activity-item:hover {
    background-color: #f7fafc !important;
    transform: translate(1px, 1px);
    box-shadow: 2px 2px 0px var(--black) !important;
}

.activity-item p {
    margin: 0 0 10px 0 !important;
    color: var(--black) !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    line-height: 1.4 !important;
}

.activity-item button {
    background: #ffffff !important;
    color: var(--black) !important;
    border: var(--border-thick) !important;
    width: 100% !important;
    padding: 6px !important;
    border-radius: 0px !important;
    cursor: pointer !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    text-transform: uppercase !important;
    box-shadow: 2px 2px 0px var(--black) !important;
    transition: all 0.1s ease;
}

.activity-item button:hover {
    background: #cbd5e1 !important;
    transform: translate(1px, 1px) !important;
    box-shadow: 1px 1px 0px var(--black) !important;
}

.update-container {
    width: 100%;
    max-width: 466px;
}

.update-box {
    min-height: 48px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 16px;
    font-size: 13px;
    font-weight: 700;
    background: #ffffff;
    border: var(--border-thick);
    box-shadow: 5px 5px 0px var(--black);
    margin-bottom: 12px;
    color: var(--black);
}

.update-box strong {
    color: #ffffff;
    background: #2d3748;
    /* Cambiado de verde neón a un gris oscuro minimalista */
    padding: 2px 6px;
    font-weight: 900;
}

.update-date {
    font-size: 11px;
    font-weight: 800;
    color: #555555;
    margin-left: 12px;
    text-transform: uppercase;
    flex-shrink: 0;
}

/* =======================================================================
   MODAL DE CONFIRMACIÓN DE BORRADO
   ======================================================================= */
.delete-warning-box {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
    max-width: 350px;
    padding: 14px !important;
    background-color: #f7fafc !important;
    border: var(--border-thick) !important;
    box-shadow: 5px 5px 0px var(--black) !important;
    font-family: 'Space Grotesk', sans-serif !important;
    position: relative;
    z-index: 5;
}

.delete-warning-text {
    font-size: 12px !important;
    font-weight: 800 !important;
    color: var(--black) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.02em;
    line-height: 1.4;
    margin: 0 !important;
}

.delete-warning-text span {
    background: #e2e8f0;
    padding: 1px 4px;
    border: 1px solid var(--black);
    display: inline-block;
}

.delete-warning-actions {
    display: flex;
    gap: 8px;
    width: 100%;
}

.delete-warning-actions button {
    flex: 1;
    height: 38px !important;
    cursor: pointer !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 0 10px !important;
    font-family: 'Space Grotesk', sans-serif !important;
    font-size: 11px !important;
    font-weight: 900 !important;
    text-transform: uppercase !important;
    border: var(--border-thick) !important;
    border-radius: 0px !important;
    box-shadow: 3px 3px 0px var(--black) !important;
    transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease;
}

button.delete-btn-cancel {
    background: #ffffff !important;
    color: var(--black) !important;
}

button.delete-btn-cancel:hover {
    background: #edf2f7 !important;
    transform: translate(1px, 1px) !important;
    box-shadow: 2px 2px 0px var(--black) !important;
}

button.delete-btn-confirm {
    background: #cbd5e1 !important;
    color: var(--black) !important;
}

button.delete-btn-confirm:hover {
    background: #94a3b8 !important;
    transform: translate(1px, 1px) !important;
    box-shadow: 2px 2px 0px var(--black) !important;
}

/* =======================================================================
   SISTEMA FLOTANTE SUPERIOR (CONFIG & NOTIFICACIONES)
   ======================================================================= */
.config-background-wrapper {
    position: absolute;
    top: 0px;
    right: 25px !important;
    z-index: 1000;
    display: flex;
    align-items: center;
    gap: 12px;
}

.config-background-wrapper button.sd-action-btn {
    width: 42px !important;
    height: 44px !important;
    padding: 0 !important;
    background: #ffffff !important;
    color: var(--black) !important;
    border: var(--border-thick) !important;
    box-shadow: 3px 3px 0px var(--black) !important;
    border-radius: 0px !important;
    outline: none;
    transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease;
}

.config-background-wrapper button.sd-action-btn:hover {
    background: #edf2f7 !important;
    transform: translate(1px, 1px) !important;
    box-shadow: 2px 2px 0px var(--black) !important;
}

.notification-container {
    position: relative;
    display: inline-block;
}

.notification-badge {
    position: absolute;
    top: -6px;
    right: -6px;
    background: #000000;
    /* Cambiado de rojo brillante a negro sólido de alto contraste */
    color: #ffffff;
    font-size: 10px;
    font-weight: 900;
    min-width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid var(--black);
    box-shadow: 1px 1px 0px var(--black);
    z-index: 5;
}
```
**_layout.css**
```css
/* _layout.css */
.deckbuilder-main-container {
    height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    padding-top: 140px;
    background-color: var(--cream);
    background-size: cover;
    background-attachment: fixed;
    position: relative;
    font-family: 'Space Grotesk', sans-serif;
    color: var(--black);
    overflow: hidden;
}

.deckbuilder-main-container>* {
    position: relative;
    z-index: 1;
}

.html-main-wrapper {
    height: calc(100vh - 140px) !important;
    width: 100%;
    display: flex;
    position: relative;
    overflow: hidden;
}

/* Paneles independientes */

.html-folder-pane {
    width: 210px !important;
    height: 100% !important;
    /* Fondo oscuro semitransparente para que se fusione con la ilustración */
    background: rgba(15, 15, 20, 0.65) !important;
    /* El blur hace el efecto "cristal esmerilado" sobre el dibujo de fondo */
    backdrop-filter: blur(8px) !important;
    -webkit-backdrop-filter: blur(8px) !important;
    /* Mantenemos el estilo Neobrutalista pero adaptado al modo oscuro */
    border: var(--border-thick) !important;
    border-color: #1a1a1a !important;
    /* Borde oscuro limpio */
    box-shadow: 4px 4px 0px rgba(0, 0, 0, 0.5) !important;
    overflow-y: auto !important;
    flex-shrink: 0 !important;
    padding: 15px 0 !important;
    /* Espaciado interno para que respire */
}

.html-center-panel {
    flex: 1;
    height: 100% !important;
    overflow-y: auto !important;
    padding-bottom: 40px;
}

.html-right-pane {
    height: 100% !important;
    overflow-y: auto !important;
    flex-shrink: 0;
    padding-bottom: 40px;
}

/* Spacers e Internos menores */
.folder-inner-layout {
    display: flex;
    align-items: center;
    width: 100%;
    padding-left: 2px;
}

.folder-icon-margin {
    margin-right: 8px;
}

.header-icon-margin {
    margin-right: 12px;
}

.html-folder-flex-spacer {
    flex: 1;
}

.html-roomlist-padding {
    padding: 10px;
}

.html-ranking-spacing {
    margin-bottom: 25px;
}
```
**_responsive.css**
```css
/* _responsive.css */
@media (max-width: 768px) {
    .deckbuilder-main-container {
        height: auto !important;
        min-height: 100vh;
        overflow-y: auto !important;
        padding-top: 190px;
    }

    .html-main-wrapper {
        flex-direction: column !important;
        height: auto !important;
        overflow: visible !important;
        gap: 20px;
        padding: 0 12px;
    }

    .html-folder-pane {
        width: 100% !important;
        height: auto !important;
        max-height: 200px;
        overflow-y: auto !important;
        box-shadow: 4px 4px 0px var(--black) !important;
    }

    .html-center-panel {
        width: 100% !important;
        height: auto !important;
        overflow: visible !important;
        padding-bottom: 0px;
    }

    .dynamic-header-title,
    .header-controls-flex,
    button.btn-back-list,
    .teamlist {
        margin-left: 0px !important;
    }

    .header-controls-flex {
        flex-direction: column;
        align-items: stretch;
        gap: 12px;
    }

    button.no-border-btn#new-team-button,
    button.btn-back-list {
        width: 100% !important;
        margin: 0 0 10px 0 !important;
    }

    input.no-border-input {
        width: 100% !important;
        margin: 0 !important;
    }

    .team-li {
        flex-direction: column;
        align-items: stretch;
        gap: 8px;
        background: rgba(255, 255, 255, 0.5);
        padding: 10px;
        border: 2px solid var(--black);
        margin-bottom: 8px;
    }

    .team-li .rank-slot {
        width: 100% !important;
    }

    .delete-warning-box {
        max-width: 100% !important;
    }

    .team-actions {
        justify-content: flex-end;
        width: 100%;
    }

    .team-actions button,
    button.sd-action-btn {
        flex: 1;
        height: 40px !important;
    }

    .html-right-pane {
        width: 100% !important;
        height: auto !important;
        overflow: visible !important;
    }

    .rank-slot {
        width: 100% !important;
    }

    .update-container {
        max-width: 100% !important;
    }

    .update-box {
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
    }

    .update-date {
        margin-left: 0px !important;
        align-self: flex-end;
    }

    .config-background-wrapper {
        right: 12px;
        top: -5px;
    }
}
```
**_sidebar-folder.css**
```css
/* _sidebar-folders.css */

/* =======================================================================
   SISTEMA DE CARPETAS IZQUIERDA (CIBER-COBALTO OSCURO)
   ======================================================================= */
.folder-list-container {
    display: flex;
    flex-direction: column;
    padding: 20px 0;
    width: 100%;
    background: transparent;
    box-shadow: none !important;
}

/* Ítems / Botones base de las carpetas */
button.folder-btn-item {
    width: 100% !important;
    background: transparent !important;
    border: none !important;
    padding: 0 !important;
    margin: 0 !important;
    cursor: pointer !important;
    outline: none !important;
    text-align: left !important;
    box-shadow: none !important;
}

.folder-inner-layout {
    display: flex;
    align-items: center;
    width: 100%;
    padding: 11px 20px !important;

    /* Texto contrastado usando el tono 'Texto oscuro' (#0d1117) adaptado a opacidad clara para el fondo oscuro */
    color: rgba(200, 215, 255, 0.5) !important;
    font-family: 'Space Grotesk', sans-serif !important;
    font-size: 13px !important;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    border-left: 3px solid transparent !important;
}

/* CONTENEDOR DE ICONOS UNIFICADO (Alineación vertical fija) */
.folder-icon-container {
    margin-right: 20px !important;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 16px;
    text-align: center;
}

/* Decoraciones y variantes de iconos internos */
.folder-icon-dots {
    font-size: 9px;
    letter-spacing: -1px;
    opacity: 0.4;
}

.folder-icon-plus {
    font-size: 14px;
}

/* Control dinámico del color en los SVGs del Sidebar */
.folder-icon-container svg {
    stroke: currentColor !important;
    fill: transparent !important;
    transition: stroke 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Efecto Hover reactivo (Utiliza 'Cards hover' #1a2035) */
button.folder-btn-item:hover .folder-inner-layout {
    color: #ffffff !important;
    background: #1a2035 !important;
    padding-left: 24px !important;
}

/* Carpeta seleccionada / Activa (Utiliza 'Bordes' #243048 para destacar con fuerza) */
button.folder-btn-item.active .folder-inner-layout {
    background: #243048 !important;
    color: #ffffff !important;
    border-left: 3px solid #2d3c5e !important;
    /* Indicador lateral usando 'Separadores' */
    font-weight: 800;
    box-shadow: inset 5px 0px 0px #0a0e1a !important;
    /* Sombra interna sutil */
}

/* Línea divisoria adaptada con el color 'Separadores' (#2d3c5e) */
.folder-separator {
    height: 1px;
    background: #2d3c5e !important;
    margin: 15px 20px;
}

/* Botón dinámico estático de "+ (add folder)" integrado al layout */
button.folder-btn-item.add-folder-btn .folder-inner-layout {
    color: rgba(255, 255, 255, 0.6) !important;
}

button.folder-btn-item.add-folder-btn:hover .folder-inner-layout {
    background: #1a2035 !important;
    /* Mantiene la consistencia con el hover base */
    color: #ffffff !important;
}
```
**_variables.css**
```css
/* _variables.css */
:root {
    --blue: #4b22ff;
    --pink: #ff85c1;
    --pink-light: #ffb6d9;
    --cream: #fff5f0;
    --yellow: #ffeb3b;
    --neon-green: #00e5a3;
    --black: #000000;
    --white: #ffffff;
    --grey-dark: #555555;
    --border-thick: 4px solid var(--black);
}

* {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
}

/* Control global de iconos SVG del DeckBuilder */
.sd-action-btn svg,
.config-toggle-btn svg,
.chat-toggle-btn svg,
.menu-item-btn svg,
.folder-btn-item svg,
.dynamic-header-title svg {
    fill: none !important;
    stroke: var(--black) !important;
    stroke-width: 2.5px !important;
    stroke-linecap: round !important;
    stroke-linejoin: round !important;
    transition: stroke 0.1s ease;
}

.dynamic-header-title svg,
.dynamic-header-title svg path {
    stroke: #ffffff !important;
    fill: none !important;
}

/* Scrollbars Globales del Contenedor */
.deckbuilder-main-container div::-webkit-scrollbar {
    width: 10px;
}

.deckbuilder-main-container div::-webkit-scrollbar-track {
    background: #ffffff;
    border-left: var(--border-thick);
}

.deckbuilder-main-container div::-webkit-scrollbar-thumb {
    background: var(--black);
    border: 1px solid #ffffff;
}

.deckbuilder-main-container div::-webkit-scrollbar-thumb:hover {
    background: var(--neon-green);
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

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
}

body {
  font-family: 'Space Grotesk', sans-serif;
  background-color: var(--cream);
  color: var(--black);
  /* PREVENCIÓN: Permitimos scroll vertical siempre en el cuerpo de la app */
  overflow-x: hidden;
  overflow-y: auto;
  min-height: 100vh;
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

/* Grupo Derecho: Shop + Login/User (CORREGIDO PARA ALINEACIÓN) */
.nav-right-group {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: nowrap;
  /* Evita que el logout baje */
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
  box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.2);
  transition: 0.2s;
  cursor: pointer;
  flex-shrink: 0;
}

.shop-btn:hover {
  background: var(--blue);
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--black);
}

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

.login-btn:hover {
  background: white;
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--black);
}

/* ESTADO AUTENTICADO (PERFIL) CORREGIDO */
.user-profile-nav {
  display: flex;
  align-items: center;
  gap: 12px;
  background: white;
  border: var(--border-thick);
  height: 46px;
  /* Altura igual al resto */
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
  /* El overflow hidden solo aplicará internamente a este contenedor slider */
  overflow: hidden;
  border-bottom: var(--border-thick);
  background-color: var(--black);
}

.home-slider-track {
  display: flex;
  height: 100%;
  transition: transform 1.2s cubic-bezier(0.76, 0, 0.24, 1);
}

.home-slider-slide {
  flex: 0 0 100%;
  height: 100%;
  width: 100%;
  position: relative;
}

.new-home-content {
  display: flex;
  height: 100%;
  width: 100%;
  align-items: center;
  justify-content: center;
  padding: 0 5%;
  gap: 80px;
}

.dialogue-container {
  position: relative;
  flex: 0 1 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  z-index: 10;
}

.skew-text {
  transform: skewX(-10deg);
  display: inline-block;
}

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

.main-info-group {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.bubble-white-large {
  position: relative;
  background: white;
  color: var(--black);
  padding: 40px 50px;
  border: var(--border-thick);
  box-shadow: 12px 12px 0 rgba(0, 0, 0, 0.3);
  transform: skewX(10deg);
  max-width: 700px;
}

.event-label {
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 5px;
}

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

.bubble-black-small.alt {
  margin-left: 10px;
}

.poke-pixel {
  position: absolute;
  width: 120px;
  height: auto;
  image-rendering: pixelated;
  z-index: 30;
  pointer-events: none;
}

.volcarona {
  top: -60px;
  left: -60px;
  transform: rotate(-10deg);
}

.ribombee {
  bottom: -30px;
  right: -40px;
  transform: rotate(-10deg);
}

.visuals-container {
  flex: 0 1 auto;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cards-stack {
  position: relative;
  height: 480px;
  width: 340px;
  z-index: 5;
  margin-bottom: 40px;
}

.home-featured-card {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 15px 30px rgba(0, 0, 0, 0.4));
  transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: zoom-in;
}

.card-pos-0 {
  transform: rotate(-6deg) translateX(-30px);
  z-index: 3;
}

.card-pos-1 {
  transform: rotate(6deg) translateX(30px);
  z-index: 2;
}

.home-featured-card:hover {
  transform: scale(1.05) rotate(0deg);
  z-index: 10;
}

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

.slider-btn.prev {
  left: 30px;
}

.slider-btn.next {
  right: 30px;
}

.slider-dots {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 15px;
}

.slider-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  border: 2px solid white;
  cursor: pointer;
}

.slider-dot.active {
  background: var(--yellow);
  transform: scale(1.3);
}

.section {
  padding: 100px 8%;
  border-bottom: var(--border-thick);
}

.footer-retro {
  background: var(--black);
  color: white;
  padding: 80px 8% 40px;
  border-top: 10px solid var(--blue);
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
}

.footer-bottom {
  margin-top: 60px;
  border-top: 1px solid #333;
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
}

.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: 0.8s;
}

.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

.card-zoom-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.card-zoom-image {
  max-width: 90%;
  max-height: 90%;
  object-fit: contain;
}

.card-zoom-close {
  position: absolute;
  top: 20px;
  right: 20px;
  color: white;
}

@media (max-width: 1024px) {
  .new-home-content {
    flex-direction: column;
    text-align: center;
    gap: 40px;
    padding-top: 120px;
  }

  .navbar {
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }
}

/*Solo para el boton de  actualizar la base de datos, no es parte del diseño final*/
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
  background: #ffeb3b;
  /* Amarillo brillante como tus otros acentos */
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
    featuredCard: ["MeowthI.png", "MegaGardevoirExInmersive.png"],
    gradient: "radial-gradient(23.62% 46.56% at 70.99% 53.44%, #46324D 29.81%, rgba(29, 28, 31, 0.5) 100%)"
  },
  {
    label: "Nuevas cartas corona:",
    title: "Meloetta y Poncho Protector",
    bubbleWidth: "550px",
    volcarona: "public-images/ui/volcarona.png",
    ribombee: "public-images/ui/ribombee.png",
    featuredCard: ["MeloettaCrown.png", "ProtectivePonchoCrown.png"],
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
    <div
      className="home-page-wrapper page-home"
      style={{
        ['--current-bg' as any]: SLIDES[currentSlide].gradient,
        minHeight: '100vh',
        width: '100%'
      }}
    >
      {/* --- LIMPIEZA DE FUERZA BRUTA: Eliminadas las reglas que encogían los botones activos --- */}
      <style>{`
        .navbar::after, 
        div.navbar::after,
        .home-page-wrapper .navbar::after {
          content: none !important;
          display: none !important;
          height: 0px !important;
          background: transparent !important;
          background-color: transparent !important;
          border: none !important;
          opacity: 0 !important;
          visibility: hidden !important;
        }
      `}</style>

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
    </div>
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
            <img src="public-images/IconPage.png" alt="Footer Logo" style={{ width: '140px', height: '140px' }} className="mb-6 brightness-0 invert object-contain" />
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
/* DeckBuilder.css */
@import './styles/_variables.css';
@import './styles/_layout.css';
@import './styles/_components-ui.css';
@import './styles/_index-info.css';
@import './styles/_responsive.css';
```
**IndexHTML.tsx**
```typescript
import React, { useState, useEffect } from 'react';
import './Index.css';
import { useIAMeta } from './ia_index/ia_search';

// Interfaz unificada con los campos de tu tabla cards_library
interface Card {
  id: string;
  name: string;
  image_url: string;
  type?: string;
  category?: string;
  stage?: string;
  local_set?: string;
  hp?: string;
  retreat?: number;
  attacks?: { name: string; damage: string; effect: string }[];
  weaknesses?: { type: string; value: string }[];
  abilities?: { name: string; effect: string; type: string }[];
  effect?: string;
}

interface IndexHTMLProps {
  filterStates: {
    showFilter: boolean;
    setShowFilter: (val: boolean) => void;
    selectedCategory: string;
    setSelectedCategory: (val: string) => void;
    selectedStage: string;
    setSelectedStage: (val: string) => void;
    selectedType: string;
    setSelectedType: (val: string) => void;
    selectedSet: string;
    setSelectedSet: (val: string) => void;
  };
  filterOptions: {
    categories: string[];
    stages: string[];
    types: string[];
    sets: string[];
  };
  inlineStyles: any;
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  filteredDecks: any[];
  libraryCards: Card[];
  isSearching: boolean;
  selectedDeckId: string | null;
  setSelectedDeckId: (id: string | null) => void;
  handleDeleteDeck: (id: string) => void;
  handleCreateDeck: () => void;
  handleCopyDeck: (deck: any) => void;
  handleCreateFolder: () => void;
  onBackToList: () => void;
  selectedGroup: string | null;
  handleSelectGroup: (id: string) => void;
  deckGroups: any[];
  icons: any;
  userId: string;
}

export const IndexHTML: React.FC<IndexHTMLProps> = (props) => {
  const { filterStates, filterOptions } = props;
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);

  // Estado para el control del Zoom In-Page
  const [isZoomed, setIsZoomed] = useState(false);

  // --- LÓGICA DE IA ---
  // Añadimos selectedAIDeck y setSelectedAIDeck que vienen del nuevo hook
  const { getMetaDecks, decks, loading, clearDecks, selectedAIDeck, setSelectedAIDeck } = useIAMeta();

  // Resetear los mazos de la IA cuando el usuario cambia de carta seleccionada
  useEffect(() => {
    clearDecks();
  }, [selectedCard]);

  const getFormattedCardText = (card: Card) => {
    let lines: string[] = [];
    lines.push(`${card.name} (ID: ${card.local_set || 'A1'}-${card.id.split('-').pop()}) x1`);

    if (card.hp && card.hp !== "N/A") lines.push(`HP: ${card.hp}`);

    const typePart = (card.type && card.type !== "N/A") ? `Type: ${card.type}` : "";
    const catPart = (card.category && card.category !== "N/A") ? `Category: ${card.category}` : "";

    if (typePart || catPart) {
      lines.push([typePart, catPart].filter(Boolean).join(" | "));
    }

    if (card.stage && card.stage !== "N/A") lines.push(`Stage: ${card.stage}`);
    if (card.retreat !== undefined && card.retreat !== null) lines.push(`Retreat Cost: ${card.retreat}`);

    lines.push("--------------------------");

    if (card.abilities && card.abilities.length > 0) {
      card.abilities.forEach(ability => {
        lines.push(`[Ability] ${ability.name}: ${ability.effect}`);
      });
      lines.push("--------------------------");
    }

    if (card.effect && card.effect.trim() !== "") {
      lines.push(`Effect: ${card.effect}`);
      lines.push("--------------------------");
    }

    if (card.attacks && card.attacks.length > 0) {
      lines.push("Attacks:");
      card.attacks.forEach(atk => {
        lines.push(`  - ${atk.name} (${atk.damage}): ${atk.effect || 'No additional effect.'}`);
      });
    }

    if (card.weaknesses && card.weaknesses.length > 0) {
      const wText = card.weaknesses.map(w => `${w.type} ${w.value}`).join(', ');
      lines.push(`Weakness: ${wText}`);
    }
    lines.push("---");

    return lines.join("\n");
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  // SVGs
  const IconSearch = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );

  const IconCopy = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
  const IconZoom = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="11" y1="8" x2="11" y2="14" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  );

  return (
    <div style={{ ...props.inlineStyles.mainContainer, height: '100%', position: 'relative' }}>

      {/* MODAL DE ZOOM */}
      {isZoomed && selectedCard && (
        <div
          onClick={() => setIsZoomed(false)}
          style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.92)', zIndex: 9999,
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            cursor: 'zoom-out', backdropFilter: 'blur(4px)'
          }}
        >
          <img
            src={selectedCard.image_url}
            alt="Zoom view"
            style={{ maxHeight: '90vh', borderRadius: '12px', boxShadow: '0 0 60px rgba(0,0,0,0.8)' }}
          />
          <div style={{ position: 'absolute', bottom: '30px', color: '#666', fontFamily: 'monospace', fontSize: '9pt', letterSpacing: '2px' }}>
            CLICK ANYWHERE TO EXIT
          </div>
        </div>
      )}

      {/* COLUMNA CENTRAL */}
      <div style={{ ...props.inlineStyles.centerPanel, height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        <div style={props.inlineStyles.centerHeader}>
          <div style={props.inlineStyles.headerTop}>
            <div style={{ position: 'relative' }}>
              <button className="no-border-btn new-team-btn" onClick={() => filterStates.setShowFilter(!filterStates.showFilter)}>
                Filter
              </button>
              {filterStates.showFilter && (
                <div style={{ position: 'absolute', top: '100%', left: 0, zIndex: 100, background: '#1a1a1a', border: '1px solid #333', padding: '15px', borderRadius: '8px', width: '280px', marginTop: '10px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}>
                  <div style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #222' }}>
                    <p style={{ fontSize: '8pt', color: '#666', marginBottom: '8px', fontWeight: 'bold' }}>CATEGORY</p>
                    <select style={{ width: '100%', padding: '6px', background: '#222', color: '#fff', border: '1px solid #333', borderRadius: '4px' }} value={filterStates.selectedCategory} onChange={(e) => filterStates.setSelectedCategory(e.target.value)}>
                      <option value="">All Categories</option>
                      {filterOptions.categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <p style={{ fontSize: '8pt', color: '#666', marginBottom: '8px', fontWeight: 'bold' }}>SETS</p>
                    <select style={{ width: '100%', padding: '6px', background: '#222', color: '#fff', border: '1px solid #333', borderRadius: '4px' }} value={filterStates.selectedSet} onChange={(e) => filterStates.setSelectedSet(e.target.value)}>
                      <option value="">All Sets</option>
                      {filterOptions.sets.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              )}
            </div>
            <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
              <input type="text" placeholder="Search library cards..." className="no-border-input" value={props.searchTerm} onChange={(e) => props.setSearchTerm(e.target.value)} style={{ ...props.inlineStyles.searchInput, paddingLeft: '35px' }} />
              <div style={{ position: 'absolute', left: '10px', opacity: 0.4 }}><IconSearch /></div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, padding: '10px' }}>
          {props.isSearching ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#444' }}>
              <p>Fetching data...</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '10px' }}>
              {props.libraryCards.map((card) => (
                <div
                  key={card.id}
                  style={{
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease',
                    transform: selectedCard?.id === card.id ? 'scale(1.05)' : 'scale(1)',
                    zIndex: selectedCard?.id === card.id ? 2 : 1
                  }}
                  onClick={() => setSelectedCard(card)}
                >
                  <img
                    src={card.image_url}
                    alt={card.name}
                    style={{
                      width: '100%',
                      borderRadius: '4px',
                      boxShadow: selectedCard?.id === card.id ? '0 4px 12px rgba(0,0,0,0.5)' : '0 2px 5px rgba(0,0,0,0.3)',
                      border: selectedCard?.id === card.id ? '1px solid #888' : '1px solid #222'
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* COLUMNA DERECHA: PANEL DE DETALLES */}
      <div style={{ flex: 1, height: '100%', overflowY: 'auto', borderLeft: '1px solid #222' }}>
        {/* Padding superior aumentado para bajar el contenido */}
        <div style={{ padding: '60px 25px 25px 25px' }}>
          {selectedCard ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>

              {/* Box de info a la derecha de la imagen */}
              <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{ flex: '0 0 180px', position: 'relative' }}>
                  <img
                    src={selectedCard.image_url}
                    alt={selectedCard.name}
                    style={{
                      width: '100%',
                      borderRadius: '8px',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.7)',
                      cursor: 'zoom-in'
                    }}
                    onClick={() => setIsZoomed(true)}
                  />
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '5px',
                    marginTop: '10px',
                    color: '#555',
                    fontSize: '6.5pt',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px'
                  }}>
                    <IconZoom /> Click to inspect
                  </div>
                </div>

                {/* Box de Información (Monocromático, sin verde) */}
                <div style={{
                  flex: 1,
                  background: '#0a0a0a',
                  padding: '15px',
                  borderRadius: '6px',
                  color: '#dddddd',
                  fontFamily: '"Fira Code", monospace',
                  fontSize: '8pt',
                  border: '1px solid #222',
                  position: 'relative',
                  boxShadow: 'inset 0 0 15px rgba(0,0,0,0.5)',
                  minHeight: '220px'
                }}>
                  <button
                    onClick={() => handleCopyText(getFormattedCardText(selectedCard))}
                    style={{ position: 'absolute', top: '8px', right: '8px', padding: '5px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '4px', cursor: 'pointer', color: '#666' }}
                    title="Copy info"
                  >
                    <IconCopy />
                  </button>
                  <div style={{ color: '#444', fontSize: '7pt', marginBottom: '10px', fontWeight: 'bold' }}>DATA_OUTPUT_STDOUT</div>
                  <pre style={{ margin: 0, whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>
                    {getFormattedCardText(selectedCard)}
                  </pre>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '8pt', color: '#444', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid #222', paddingBottom: '5px' }}>
                  Featured In Decks
                </h3>

                {decks.length === 0 && !loading && (
                  <button
                    className="no-border-btn"
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: '#111',
                      border: '1px solid #333',
                      color: '#888',
                      fontSize: '7.5pt',
                      cursor: 'pointer',
                      borderRadius: '4px',
                      letterSpacing: '2px',
                      transition: 'all 0.2s'
                    }}
                    onClick={() => getMetaDecks(selectedCard.name)}
                    onMouseOver={(e) => e.currentTarget.style.borderColor = '#555'}
                    onMouseOut={(e) => e.currentTarget.style.borderColor = '#333'}
                  >
                    [ RUN_META_USAGE_SCAN ]
                  </button>
                )}

                {/* ESTADO DE CARGA */}
                {loading && (
                  <div style={{
                    padding: '20px',
                    textAlign: 'center',
                    color: '#81AAF2',
                    fontSize: '8pt',
                    fontFamily: 'monospace',
                    letterSpacing: '2px'
                  }}>
                    {">"} ANALYZING META-DATA...
                  </div>
                )}

                {!loading && decks.map((deck, index) => (
                  <div
                    key={index}
                    className={`rank-slot blocklink dark ${selectedAIDeck?.name === deck.name ? 'active' : ''}`}
                    onClick={() => setSelectedAIDeck(deck)}
                    style={{
                      cursor: 'pointer',
                      border: selectedAIDeck?.name === deck.name ? '1px solid #81AAF2' : '1px solid transparent',
                      marginBottom: '8px'
                    }}
                  >
                    <div className="rank-number">#{index + 1}</div>
                    <div className="rank-info">
                      <span className="rank-name">{deck.name}</span>
                      <span className="rank-meta">AI Suggestion • {deck.winrate} Winrate</span>
                    </div>
                    <div className="rank-icons">
                      {deck.icons.map((icon, i) => (
                        <span key={i} className={`picon ${icon}`}></span>
                      ))}
                    </div>
                  </div>
                ))}

                {/* NUEVO: PREVISUALIZACIÓN DEL MAZO SELECCIONADO */}
                {selectedAIDeck && (
                  <div style={{
                    marginTop: '20px',
                    padding: '15px',
                    background: '#050505',
                    border: '1px dashed #333',
                    borderRadius: '4px',
                    animation: 'fadeIn 0.3s ease'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', alignItems: 'center' }}>
                      <span style={{ color: '#81AAF2', fontSize: '7pt', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        DECKLIST_PREVIEW: {selectedAIDeck.name}
                      </span>
                      <button
                        onClick={() => {
                          const listText = selectedAIDeck.cards.map((c: any) => `${c.name} (ID: ${c.id}) x${c.quantity}`).join('\n');
                          handleCopyText(listText);
                        }}
                        style={{
                          background: '#111',
                          border: '1px solid #333',
                          color: '#666',
                          cursor: 'pointer',
                          fontSize: '6.5pt',
                          padding: '3px 8px',
                          borderRadius: '3px'
                        }}
                      >
                        COPY_LIST
                      </button>
                    </div>

                    <div style={{
                      maxHeight: '200px',
                      overflowY: 'auto',
                      fontFamily: '"Fira Code", monospace',
                      fontSize: '7.5pt',
                      color: '#888',
                      lineHeight: '1.6'
                    }}>
                      {selectedAIDeck.cards.map((card: any, i: number) => (
                        <div key={card.id || i} style={{ borderBottom: '1px solid #111', padding: '4px 0' }}>
                          <span style={{ color: '#444' }}>{String(i + 1).padStart(2, '0')}</span> {card.name} (ID: {card.id}) x{card.quantity}
                          {card.type && <span style={{ color: '#555', fontSize: '7pt' }}> | Type: {card.type}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div style={{ textAlign: 'center', marginTop: '100px', opacity: 0.15 }}>
              <IconSearch />
              <p style={{ marginTop: '10px', fontSize: '10pt', color: '#fff' }}>Select a card to view data</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
```
**PageIndex.tsx**
```typescript
import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../../components/common/navbar';
import { IndexHTML } from './IndexHTML';
import { supabase } from '../../lib/supabaseClient';

// --- INTERFACES ---
// Corregido: hp ahora es string para coincidir con IndexHTML y evitar el error 2719
interface Card {
  id: string;
  name: string;
  image_url: string;
  type?: string;
  rarity?: string;
  local_set?: string;
  hp?: string; // Cambiado de number a string para unificar tipos
  description?: string;
  stage?: string;
  attacks?: any[];
  weaknesses?: any[];
  retreat?: number;
  illustrator?: string;
  category?: string;
  abilities?: any[];
  effect?: string;
}

interface Deck {
  id: string;
  name: string;
  user_id: string;
  cards?: { card: Card, count: number }[];
  updated_at?: string;
  format?: string;
  folder_id?: string | null;
}

interface DeckGroup {
  id: string;
  name: string;
  decks: Deck[];
}

// --- CONSTANTES ---
const BACKGROUND_FILES = [
  { id: 'bg1', fileName: 'fondo1.png', displayName: 'Background 1' },
  { id: 'bg2', fileName: 'fondo2.png', displayName: 'Background 2' },
  { id: 'bg3', fileName: 'fondo3.jpg', displayName: 'Background 3' },
  { id: 'bg4', fileName: 'fondo4.jpg', displayName: 'Background 4' },
  { id: 'bg5', fileName: 'fondo5.jpg', displayName: 'Background 5' },
];

const BG_STORAGE_KEY = 'deckbuilder-pref-bg';

export default function PageDeckBuilder() {
  // --- ESTADOS DE LA LIBRERÍA ---
  const [libraryCards, setLibraryCards] = useState<Card[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // --- ESTADOS DE USUARIO Y MAZOS ---
  const [userId, setUserId] = useState<string>("");
  const [deckGroups, setDeckGroups] = useState<DeckGroup[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<string | null>('all');
  const [selectedDeckId, setSelectedDeckId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // --- ESTADOS DE FILTROS ---
  const [showFilter, setShowFilter] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStage, setSelectedStage] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedSet, setSelectedSet] = useState("");

  // --- CONFIGURACIÓN DE UI ---
  const [showConfig, setShowConfig] = useState(false);
  const configRef = useRef<HTMLDivElement>(null);
  const bgPath = '../../public-images/ui/backgrounds/';

  const [currentBgFile, setCurrentBgFile] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const savedBg = localStorage.getItem(BG_STORAGE_KEY);
      return savedBg || 'fondo4.jpg';
    }
    return 'fondo4.jpg';
  });

  const filterOptions = {
    categories: ["Pokémon", "Supporter", "Item", "Stadium", "Pokémon Tool"],
    stages: ["Basic", "Stage 1", "Stage 2"],
    types: ["Grass", "Fire", "Water", "Colorless", "Lightning", "Fighting", "Psychic", "Metal", "Dragon"],
    sets: ["B1", "A1", "A4", "A3", "B2", "A2", "A2b", "A3b", "A4a", "B1a", "A3a", "P-A", "A2a", "A1a", "A4b"]
  };

  // --- LÓGICA DE FILTRADO DE MAZOS PROPIOS ---
  const allDecks: Deck[] = deckGroups.flatMap((g) => g.decks);
  const filteredDecks: Deck[] = (selectedGroup === 'all'
    ? allDecks
    : deckGroups.find((g) => g.id === selectedGroup)?.decks || []
  ).filter((d) => d.name.toLowerCase().includes(searchTerm.toLowerCase()));

  // --- FETCH: CARTAS DE LA LIBRERÍA (cards_library) ---
  const fetchLibraryCards = async () => {
    setIsSearching(true);
    try {
      let query = supabase.from('cards_library').select('*');

      if (searchTerm) query = query.ilike('name', `%${searchTerm}%`);
      if (selectedCategory) query = query.eq('category', selectedCategory);
      if (selectedType) query = query.eq('type', selectedType);
      if (selectedStage) query = query.eq('stage', selectedStage);
      if (selectedSet) query = query.eq('local_set', selectedSet);

      const { data, error } = await query.limit(100);

      if (error) throw error;
      setLibraryCards(data || []);
    } catch (err) {
      console.error("Error fetching library:", err);
    } finally {
      setIsSearching(false);
    }
  };

  // --- EFECTOS ---
  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUserId(session.user.id);
        fetchDecksFromSupabase(session.user.id);
      }
    };
    init();

    const handleClickOutside = (e: MouseEvent) => {
      if (configRef.current && !configRef.current.contains(e.target as Node)) {
        setShowConfig(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLibraryCards();
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, selectedStage, selectedType, selectedSet]);

  // --- MANEJADORES DE DATOS ---
  const fetchDecksFromSupabase = async (uid: string) => {
    const { data: foldersData } = await supabase
      .from('folders')
      .select('*')
      .eq('user_id', uid)
      .order('name');

    const { data: decksData, error } = await supabase
      .from('decks')
      .select('*')
      .eq('user_id', uid)
      .order('updated_at', { ascending: false });

    if (!error && decksData) {
      const groups: DeckGroup[] = [];
      groups.push({
        id: 'main',
        name: 'Mis Mazos',
        decks: decksData.filter(d => !d.folder_id) as Deck[]
      });

      foldersData?.forEach(folder => {
        groups.push({
          id: folder.id,
          name: folder.name,
          decks: decksData.filter(d => d.folder_id === folder.id) as Deck[]
        });
      });
      setDeckGroups(groups);
    }
  };

  const handleBgChange = (fileName: string) => {
    setCurrentBgFile(fileName);
    localStorage.setItem(BG_STORAGE_KEY, fileName);
    setShowConfig(false);
  };

  const handleBackToList = () => {
    setSelectedDeckId(null);
    if (userId) fetchDecksFromSupabase(userId);
  };

  const handleCreateDeck = async () => {
    if (!userId) return alert("Inicia sesión para crear mazos");
    const folderId = (selectedGroup !== 'all' && selectedGroup !== 'main') ? selectedGroup : null;
    const { data, error } = await supabase.from('decks').insert([{
      user_id: userId,
      name: "Nuevo Mazo",
      cards: [],
      folder_id: folderId
    }]).select().single();

    if (error) alert(error.message);
    else {
      await fetchDecksFromSupabase(userId);
      setSelectedDeckId(data.id);
    }
  };

  const handleDeleteDeck = async (deckId: string) => {
    if (!window.confirm("¿Borrar mazo?")) return;
    const { error } = await supabase.from('decks').delete().eq('id', deckId);
    if (!error) {
      if (selectedDeckId === deckId) setSelectedDeckId(null);
      fetchDecksFromSupabase(userId);
    }
  };

  const icons = {
    Folder: ({ size = 20, style = {} }: any) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
      </svg>
    ),
    Edit: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>,
    Copy: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>,
    Trash: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
  };

  return (
    <div
      className="index-main-container"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${bgPath}${currentBgFile})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        transition: 'background-image 0.3s ease'
      }}
    >
      <Navbar />

      <div className="config-background-wrapper" ref={configRef}>
        <button className="sd-action-btn config-toggle-btn" onClick={() => setShowConfig(!showConfig)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
        </button>
        {showConfig && (
          <div className="config-dropdown-menu">
            <p className="menu-title">Select Background</p>
            {BACKGROUND_FILES.map((bg) => (
              <button key={bg.id} className={`menu-item-btn ${currentBgFile === bg.fileName ? 'active' : ''}`} onClick={() => handleBgChange(bg.fileName)}>
                <div className="bg-thumbnail" style={{ backgroundImage: `url(${bgPath}${bg.fileName})` }} />
                <span>{bg.displayName}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div style={inlineStyles.root}>
        <IndexHTML
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filteredDecks={filteredDecks}
          libraryCards={libraryCards}
          isSearching={isSearching}
          selectedDeckId={selectedDeckId}
          setSelectedDeckId={setSelectedDeckId}
          handleDeleteDeck={handleDeleteDeck}
          handleCreateDeck={handleCreateDeck}
          handleCopyDeck={() => { }}
          handleCreateFolder={() => { }}
          onBackToList={handleBackToList}
          selectedGroup={selectedGroup}
          handleSelectGroup={(id) => { setSelectedGroup(id); setSelectedDeckId(null); }}
          deckGroups={deckGroups}
          icons={icons}
          inlineStyles={inlineStyles}
          userId={userId}
          filterStates={{
            showFilter, setShowFilter,
            selectedCategory, setSelectedCategory,
            selectedStage, setSelectedStage,
            selectedType, setSelectedType,
            selectedSet, setSelectedSet
          }}
          filterOptions={filterOptions}
        />
      </div>
    </div>
  );
}

const inlineStyles: Record<string, React.CSSProperties> = {
  root: {
    display: 'flex', width: '100%', height: 'calc(100vh - 50px)',
    fontFamily: 'Verdana, sans-serif', color: '#DDD', overflow: 'hidden'
  },
  mainContainer: { display: 'flex', width: '100%', height: '100%' },
  folderPane: { width: '200px', height: '100%', background: '#484848', borderRight: '1px solid #888', display: 'flex', flexDirection: 'column', zIndex: 2 },
  centerPanel: { width: '600px', height: '100%', background: 'transparent', borderLeft: '1px solid rgba(136,136,136,0.3)', padding: '10px', display: 'flex', flexDirection: 'column', zIndex: 1, overflowY: 'auto' },
  centerHeader: { marginBottom: '15px' },
  headerTop: { display: 'flex', gap: '8px' },
  searchInput: { flex: 1, padding: '5px', borderRadius: '3px', border: '1px solid #444', background: 'rgba(34,34,34,0.7)', color: '#fff' },
  teampane: { flex: 1, height: '100%', background: 'transparent', borderLeft: '1px solid rgba(68,68,68,0.3)' }
};
```
##### ia_index
**ia_search.tsx**
```typescript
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
```
##### styles
**_components-ui.css**
```css
/* _components_ui.css (Versión INDEX) */

/* =======================================================================
   SELECTOR DE FONDO (ESTILO NEOBRUTALISTA A 125PX - INDEX)
   ======================================================================= */
.index-main-container .config-background-wrapper {
    position: absolute;
    top: 125px;
    right: 25px;
    z-index: 1000;
    display: flex;
    align-items: center;
    gap: 12px;
}

/* Forzado con mayor especificidad para que aplique el diseño Neo-brutalista en el index */
.index-main-container .config-background-wrapper button.sd-action-btn,
.index-main-container .config-background-wrapper .config-toggle-btn {
    width: 42px !important;
    height: 44px !important;
    padding: 0 !important;
    background: #ffffff !important;
    color: var(--black) !important;
    border: var(--border-thick) !important;
    box-shadow: 3px 3px 0px var(--black) !important;
    border-radius: 0px !important;
    outline: none;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease;
    cursor: pointer;
}

.index-main-container .config-background-wrapper button.sd-action-btn:hover,
.index-main-container .config-background-wrapper .config-toggle-btn:hover {
    background: var(--yellow) !important;
    transform: translate(1px, 1px) !important;
    box-shadow: 2px 2px 0px var(--black) !important;
}

.index-main-container .config-toggle-btn svg {
    width: 18px !important;
    height: 18px !important;
}

/* NOTIFICACIONES */
.index-main-container .notification-container {
    position: relative;
    display: inline-block;
}

.index-main-container .notification-badge {
    position: absolute;
    top: -6px;
    right: -6px;
    background: rgb(255, 68, 68);
    color: #ffffff;
    font-size: 10px;
    font-weight: 900;
    min-width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid var(--black);
    box-shadow: 1px 1px 0px var(--black);
    z-index: 5;
}

/* DROPDOWN MENU CONFIG */
.config-dropdown-menu {
    position: absolute;
    top: 50px;
    right: 0;
    background: #2b2c31;
    border: 1px solid #34373b;
    border-radius: 5px;
    width: 240px;
    padding: 10px;
    box-shadow: 0 5px 25px rgba(0, 0, 0, 0.8);
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.menu-title {
    font-size: 7.5pt;
    color: #888;
    margin: 0 0 4px 0;
    text-transform: uppercase;
    font-weight: bold;
    border-bottom: 1px solid #444;
    padding-bottom: 4px;
}

.menu-item-btn {
    background: #1a1b1f;
    border: 1px solid #444;
    color: #ccc;
    padding: 8px;
    text-align: left;
    cursor: pointer;
    font-size: 8.5pt;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;
}

.menu-item-btn:hover {
    background: #3e4149;
    border-color: #666;
    color: #fff;
}

.menu-item-btn.active {
    border: 1px solid #0066cc;
    background: rgba(0, 102, 204, 0.2);
    color: #fff;
}

.bg-thumbnail {
    width: 100%;
    height: 80px;
    border-radius: 3px;
    background-size: cover;
    background-position: center;
    border: 1px solid rgba(255, 255, 255, 0.1);
    flex-shrink: 0;
    background-color: #000;
}

/* BOTONES ESTILO SHOWDOWN / GENERALES */
#new-team-button,
.new-team-btn,
.btn-back-list,
.sd-action-btn,
.no-border-btn[style*="newTeamBtn"] {
    cursor: pointer;
    text-align: center;
    text-decoration: none;
    border-radius: 5px;
    font-family: Verdana, Helvetica, Arial, sans-serif;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 9pt;
    padding: 3px 10px;
    background: #2b2c31 !important;
    background: linear-gradient(to bottom, #393d46, #2b2c31) !important;
    box-shadow: 0.5px 1px 2px rgba(255, 255, 255, 0.45), inset 0.5px 1px 1px rgba(255, 255, 255, 0.5) !important;
    border: 1px solid #34373b !important;
    color: #F9F9F9 !important;
    text-shadow: none !important;
}

#new-team-button:hover,
.new-team-btn:hover,
.btn-back-list:hover,
.sd-action-btn:hover,
.no-border-btn[style*="newTeamBtn"]:hover {
    background: #3e4149 !important;
    background: linear-gradient(to bottom, #646877, #3e4149) !important;
    border-color: #50555b !important;
    color: #FFF !important;
}

.team-actions {
    display: flex;
    gap: 4px;
}

/* Estilo clásico de Showdown para botones de acción genéricos */
.index-main-container .sd-action-btn {
    padding: 4px;
    min-width: 30px;
    height: 30px;
}

.sd-action-btn svg {
    width: 14px;
    height: 14px;
}

.no-border-input {
    background: rgba(0, 0, 0, 0.5);
    border: 1px solid #444;
    border-radius: 5px;
    color: white;
    padding: 5px 10px;
    font-size: 9pt;
}

.no-border-btn:focus,
.no-border-input:focus {
    outline: none !important;
}
```
**_index-info.css**
```css
/* ==========================================
   RANKINGS, ACTUALIZACIONES Y ICONOS
   ========================================== */

/* Cabeceras */
.dynamic-header-title {
    display: flex;
    align-items: center;
    margin-bottom: 12px;
    color: #fff;
    text-shadow: 1px 1px 2px #000;
}

.title-text {
    margin: 0;
    font-size: 14pt;
    font-weight: bold;
}

.roomlist h3 {
    font-family: Verdana, sans-serif;
    font-size: 9pt;
    color: #81AAF2;
    margin: 10px 7px;
    text-transform: uppercase;
    letter-spacing: 1px;
    border-bottom: 1px solid rgba(82, 108, 135, 0.3);
    padding-bottom: 3px;
}

/* Enlaces de Bloque */
.blocklink {
    display: block;
    margin: 4px 7px;
    padding: 5px 8px;
    border: 1px solid #526c87;
    background: rgba(30, 40, 50, .5);
    border-radius: 4px;
    text-decoration: none;
    color: #7799BB;
    cursor: pointer;
    font-size: 10pt;
    transition: all 0.1s ease;
}

.blocklink:hover {
    border-color: #AACCEE;
    background: rgba(30, 40, 50, 1);
    color: #CCDDFF;
    text-decoration: none;
}

/* Tabla de Clasificaciones (Rankings) */
.rank-slot {
    display: flex;
    align-items: center;
    width: 348px;
    height: 45px;
    padding: 0 10px;
    margin-bottom: 6px;
    gap: 10px;
    overflow: hidden;
}

.rank-number {
    font-size: 12pt;
    font-weight: bold;
    color: #526c87;
    min-width: 25px;
}

.rank-info {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
}

.rank-name {
    font-weight: bold;
    color: #CCDDFF;
    font-size: 9pt;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.rank-meta {
    font-size: 7.5pt;
    color: #7799BB;
}

.rank-icons {
    display: flex;
    align-items: center;
    opacity: 0.9;
    margin-right: -5px;
}

.rank-slot .picon {
    width: 40px;
    height: 30px;
    margin-left: -15px;
}

.rank-slot .picon:first-child {
    margin-left: 0;
}

/* Contenedores de Actualizaciones (Updates) */
.update-container {
    width: 100%;
    max-width: 466px;
}

.update-box {
    min-height: 37px;
    width: 100%;
    max-width: 466px;
    height: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 12px;
    font-size: 8.5pt;
    line-height: 1.2;
    margin-bottom: 4px;
    white-space: normal;
}

.update-box strong {
    color: #81AAF2;
}

.update-date {
    font-size: 7.5pt;
    color: #526c87;
    margin-left: 10px;
    flex-shrink: 0;
}

/* Sprites de Pokémon Showdown Sheet */
.pokemon-icons-row-centered {
    display: flex;
    justify-content: center;
    align-items: center;
    scale: 0.85;
    margin-top: -4px;
}

.picon {
    width: 40px;
    height: 30px;
    display: inline-block;
    background: transparent url(https://play.pokemonshowdown.com/sprites/pokemonicons-sheet.png?v21) no-repeat;
    filter: drop-shadow(1px 1px 0px rgba(0, 0, 0, 0.5));
}

.p1 {
    background-position: -160px -450px;
}

.p2 {
    background-position: -400px -1170px;
}

.p3 {
    background-position: -200px -2520px;
}

.p4 {
    background-position: -120px -690px;
}

.p5 {
    background-position: -280px -1800px;
}

.p6 {
    background-position: -80px -2250px;
}
```
**_layout.css**
```css
/* ==========================================
   CONTENEDORES ESTRUCTURALES Y SCROLL
   ========================================== */
.index-main-container {
    min-height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    padding-top: 120px;
    background-size: cover;
    background-attachment: fixed;
    position: relative;
}

.index-main-container>*,
.trade-main-container>* {
    position: relative;
    z-index: 1;
}

/* Ubicación del Selector de Configuración */
.config-background-wrapper {
    position: absolute;
    top: 125px;
    right: 25px;
    z-index: 1000;
    display: flex;
    align-items: center;
    gap: 12px;
}

.trade-main-container .config-background-wrapper {
    top: 125px;
    right: 25px;
}

/* Estilos de Scrollbars */
.index-main-container *::-webkit-scrollbar {
    width: 6px;
    height: 6px;
}

.index-main-container *::-webkit-scrollbar-track {
    background: transparent;
}

.index-main-container *::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 10px;
    border: none;
}

.index-main-container *::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.4);
}

.index-main-container *::-webkit-scrollbar-corner {
    background: transparent;
}

.index-main-container * {
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.2) transparent;
}
```
**_responsive.css**
```css
/* ==========================================
   ADAPTABILIDAD Y MEDIA QUERIES
   ========================================== */

/* Puedes añadir tus reglas responsive aquí en el futuro, por ejemplo:
@media (max-width: 768px) {
  .config-background-wrapper {
    right: 10px;
  }
}
*/
```
**_variables.css**
```css
/* ==========================================
   VARIABLES, COLORES Y RESET GLOBAL
   ========================================== */
:root {
    --blue: #4b22ff;
    --pink: #ff85c1;
    --pink-light: #ffb6d9;
    --cream: #fff5f0;
    --yellow: #ffeb3b;
    --neon-green: #00e5a3;
    --black: #000000;
    --white: #ffffff;
    --grey-dark: #555555;
    --border-thick: 4px solid var(--black);
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    scroll-behavior: smooth;
    -webkit-tap-highlight-color: transparent;
}

body {
    color: white;
    font-size: 11pt;
    font-family: 'Space Grotesk', Verdana, Helvetica, Arial, sans-serif;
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
    loading || setLoading(true); // Evita doble click molesto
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
        // 1. Intentar el login tradicional
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (signInError) throw signInError;

        if (data.user) {
          // 2. 🛡️ ¡EL CANDADO DE CONTROL DE BANEOS!
          // Consultamos directamente su perfil en la tabla para ver su estado real
          const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('state')
            .eq('id', data.user.id)
            .single();

          if (profileError) throw profileError;

          // 3. Si el usuario está baneado, lo rebotamos de inmediato
          if (profile?.state === 'banned') {
            await supabase.auth.signOut(); // Borramos el token JWT recién guardado
            setError("ACCESO DENEGADO: ESTA CUENTA SE ENCUENTRA SUSPENDIDA.");
            setLoading(false);
            return; // Detenemos el flujo aquí para que NO navegue
          }

          // 4. Si está activo, le abrimos la puerta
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
/* ==========================================================================
   ESTILOS BASE GLOBALES Y CONFIGURACIÓN SHOWDOWN DARK MODE
   ========================================================================== */

element {}

body {
  color: white;
  font-size: 11pt;
  font-family: Verdana, Helvetica, Arial, sans-serif;
}

.dark {
  color-scheme: dark;
}

.dark .userlist,
.dark .pm-buttonbar button,
.dark .chat-log-add,
.dark .pm-window h3,
.dark .pm-log,
.dark .newsentry {
  border-color: #5A5A5A;
}

.dark .pm-log {
  color: #DDD;
}

.pm-log {
  color: black;
  word-wrap: break-word;
}

.newsentry {
  font-size: 9pt;
  padding: 1px 10px;
  border-bottom: 1px solid #AAAAAA;
  border-bottom-color: rgb(170, 170, 170);
}


/* ==========================================================================
   CONFIGURACIÓN BASE ESTILO SHOWDOWN (Bajo Navbar fija de 146px)
   ========================================================================== */

.sd-page-wrapper {
  background-color: transparent;
  height: calc(100vh - 146px);
  /* Ocupa exactamente el espacio restante */
  width: 100vw;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  color: #333333;
  overflow: hidden;
  /* Evita scrolls generales en la ventana */
  box-sizing: border-box;
}

.sd-main-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  /* Izquierda flexible, Derecha fija */
  width: 100%;
  max-width: 1200px;
  height: 100%;
  margin: 0 auto;
  gap: 15px;
  padding: 15px;
  box-sizing: border-box;
}

/* 
   Contenedor genérico estilo "Panel" modificado con soporte de fondos transparentes
   y filtros de desenfoque para máxima legibilidad.
*/
.sd-box {
  background: rgba(34, 34, 34, 0.85);
  /* Fondo oscuro translúcido */
  backdrop-filter: blur(4px);
  /* Efecto de cristal esmerilado */
  -webkit-backdrop-filter: blur(4px);
  /* Soporte para Safari */
  border: 1px solid #5a5a5a;
  border-radius: 5px;
  padding: 12px;
  margin-bottom: 15px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 2px 4px rgba(0, 0, 0, 0.2);
  color: #eeeeee;
  /* Texto claro para contrastar */
}


/* ==========================================================================
   COLUMNA IZQUIERDA: PERFIL Y BUSCADOR (Scroll independiente)
   ========================================================================== */

.sd-left-panel {
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  height: 100%;
  padding-right: 5px;
}

/* Mini bloque de Perfil */
.profile-mini-card {
  display: flex;
  gap: 15px;
  align-items: center;
}

.sd-avatar-wrapper {
  position: relative;
  width: 64px;
  height: 64px;
  border: 1px solid #5a5a5a;
  background: #222222;
  border-radius: 4px;
  flex-shrink: 0;
}

.sd-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.sd-camera-overlay {
  position: absolute;
  bottom: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.7);
  color: #ffffff;
  padding: 3px;
  cursor: pointer;
  border-top-left-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sd-profile-details {
  flex-grow: 1;
}

/* Inputs y Botones Estilo Clásico */
.sd-input-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sd-label {
  font-weight: bold;
  font-size: 13px;
  color: #dddddd;
}

.sd-input {
  background: #2a2a2a;
  border: 1px solid #5a5a5a;
  padding: 5px 8px;
  font-size: 13px;
  border-radius: 3px;
  color: #ffffff;
  outline: none;
}

.sd-input:focus {
  border-color: #66afe9;
  background: #333333;
}

.sd-btn {
  background: #3a3a3a;
  border: 1px solid #5a5a5a;
  padding: 4px 10px;
  font-size: 13px;
  border-radius: 3px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #eeeeee;
}

.sd-btn:hover {
  background: #4a4a4a;
  border-color: #777777;
}

.sd-btn-success {
  background: #228b22;
  color: white;
  border-color: #1c721c;
}

.sd-btn-success:hover {
  background: #1c721c;
}

.sd-user-status {
  margin: 5px 0 0 0;
  font-size: 11px;
  color: #aaaaaa;
  display: flex;
  align-items: center;
  gap: 4px;
}

.status-online {
  color: #22c55e;
  fill: #22c55e;
}

/* Buscador */
.sd-section-title {
  margin: 0 0 10px 0;
  font-size: 14px;
  font-weight: bold;
  border-bottom: 1px solid #5a5a5a;
  padding-bottom: 4px;
  color: #ffffff;
}

.sd-search-bar {
  display: flex;
  align-items: center;
  position: relative;
}

.sd-search-icon {
  position: absolute;
  left: 10px;
  color: #aaaaaa;
  display: flex;
  align-items: center;
}

.sd-input-search {
  width: 100%;
  padding: 6px 8px 6px 32px;
  background: #2a2a2a;
  border: 1px solid #5a5a5a;
  font-size: 13px;
  border-radius: 3px;
  color: #ffffff;
  outline: none;
}

/* Resultados de búsqueda en Lista compacta */
.sd-results-container {
  margin-top: 10px;
  background: #222222;
  border: 1px solid #5a5a5a;
  border-radius: 3px;
  padding: 8px;
}

.sd-results-meta {
  font-size: 11px;
  color: #aaaaaa;
  display: block;
  margin-bottom: 6px;
}

.sd-results-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sd-result-row {
  display: flex;
  align-items: center;
  padding: 6px;
  background: #2a2a2a;
  border: 1px solid #444444;
  border-radius: 3px;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}

.sd-result-row:hover {
  background: #34495e;
  border-color: #5dade2;
}

.sd-result-thumb {
  width: 30px;
  height: 42px;
  object-fit: contain;
  margin-right: 10px;
  background: #111111;
  border-radius: 2px;
}

.sd-result-name {
  font-size: 13px;
  font-weight: 500;
  color: #ffffff;
  flex-grow: 1;
}

.sd-btn-add {
  background: none;
  border: none;
  color: #5dade2;
  cursor: pointer;
  display: flex;
  align-items: center;
}


/* ==========================================================================
   COLUMNA DERECHA: SIDEBAR (Estilo Active Rooms Translúcido)
   ========================================================================== */

.sd-right-sidebar {
  background: rgba(34, 34, 34, 0.85);
  /* Adaptado a juego con las cajas (.sd-box) */
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  border: 1px solid #5a5a5a;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.sd-sidebar-header {
  background: rgba(17, 17, 17, 0.6);
  padding: 10px;
  border-bottom: 1px solid #5a5a5a;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
}

.sd-sidebar-header h4 {
  margin: 0;
  font-size: 12px;
  color: #dddddd;
  font-weight: bold;
  letter-spacing: 0.5px;
}

.sd-sidebar-content {
  padding: 10px;
  overflow-y: auto;
  flex-grow: 1;
}

.sd-empty-text {
  font-size: 12px;
  color: #888888;
  text-align: center;
  margin-top: 20px;
}

/* Rejilla interna para mostrar miniaturas de cartas deseadas */
.sd-whitelist-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.sd-card-item {
  position: relative;
  aspect-ratio: 2.5 / 3.5;
  background: #111111;
  border: 1px solid #444444;
  border-radius: 4px;
  overflow: hidden;
}

.sd-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Efectos hover en cartas laterales */
.sd-card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transition: opacity 0.2s;
}

.sd-card-item:hover .sd-card-overlay {
  opacity: 1;
}

.sd-btn-remove {
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
}

.sd-btn-remove:hover {
  background: #dc2626;
}


/* UTILS */
.sd-loading {
  text-align: center;
  padding: 50px;
  font-size: 14px;
  color: #ffffff;
}


/* ==========================================================================
   RESPONSIVE (Adaptación limpia a colapso vertical en móviles)
   ========================================================================== */

@media (max-width: 768px) {
  .sd-page-wrapper {
    height: auto;
    overflow-y: auto;
  }

  .sd-main-layout {
    grid-template-columns: 1fr;
    height: auto;
  }

  .sd-right-sidebar {
    height: 450px;
  }
}
```
**Profile.tsx**
```typescript
import React, { useEffect, useState, useCallback } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useNavigate, useParams } from 'react-router-dom';
import ProfileHTML from './profile_html';

const BG_STORAGE_KEY = 'deckbuilder-pref-bg';

interface SystemUser {
  id: string;
  username: string;
  avatar_url?: string;
  role: string;
}

interface CardItem {
  id: string;
  name: string;
  image_url: string;
}

interface MarketTrade {
  id: string;
  cards_library?: CardItem;
  looking_for_text?: string;
  status?: string;
  created_at: string;
  owner_name?: string;
}

interface CrmNote {
  id: string;
  note: string;
  created_at: string;
  author?: {
    username: string;
  };
}

interface UserTicket {
  id: string;
  subject: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status?: string;
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const { id: urlUserId } = useParams();

  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isOwnProfile, setIsOwnProfile] = useState(true);
  const [targetId, setTargetId] = useState<string>('');

  const [username, setUsername] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [systemUsers, setSystemUsers] = useState<SystemUser[]>([]);

  const [whitelist, setWhitelist] = useState<CardItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [libraryResults, setLibraryResults] = useState<CardItem[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);

  const [myOffers, setMyOffers] = useState<MarketTrade[]>([]);
  const [completedTrades, setCompletedTrades] = useState<MarketTrade[]>([]);
  const [publishedCards, setPublishedCards] = useState<MarketTrade[]>([]);

  const [selectedTradeContext, setSelectedTradeContext] = useState<string | null>(null);

  const [isAdmin, setIsAdmin] = useState(false);
  const [crmNotes, setCrmNotes] = useState<CrmNote[]>([]);
  const [newNote, setNewNote] = useState('');
  const [userTickets, setUserTickets] = useState<UserTicket[]>([]);

  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketDescription, setTicketDescription] = useState('');
  const [ticketPriority, setTicketPriority] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');

  const [hasActiveDisciplinaryWarning, setHasActiveDisciplinaryWarning] = useState(false);
  const [isCrmMenuOpen, setIsCrmMenuOpen] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const [currentBgFile] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const savedBg = localStorage.getItem(BG_STORAGE_KEY);
      return savedBg || 'fondo4.jpg';
    }
    return 'fondo4.jpg';
  });

  const bgPath = '../../public-images/ui/backgrounds/';

  const showFeedback = (text: string, type: 'success' | 'error' = 'success') => {
    setFeedbackMsg({ text, type });
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  const formatCrmNotes = (rawNotes: any[] | null): CrmNote[] => {
    if (!rawNotes) return [];
    return rawNotes.map(n => {
      const rawAuthor = n.author;
      const cleanAuthor = Array.isArray(rawAuthor) ? rawAuthor[0] : rawAuthor;
      return {
        id: n.id,
        note: n.note,
        created_at: n.created_at,
        author: cleanAuthor ? { username: cleanAuthor.username } : undefined
      };
    });
  };

  const fetchFullProfile = useCallback(async (targetUserId: string, currentSessionUserId: string) => {
    try {
      setLoading(true);
      const own = targetUserId === currentSessionUserId;
      setIsOwnProfile(own);
      setTargetId(targetUserId);

      // 1. Obtener datos del perfil solicitado
      const { data: prof, error: profError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', targetUserId)
        .maybeSingle();

      if (profError) throw profError;
      if (prof) {
        setUsername(prof.username || '');
        setAvatarUrl(prof.avatar_url || '');
      }

      // 2. Comprobar privilegios de Staff
      const { data: currentUserProf } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', currentSessionUserId)
        .single();

      const staffPrivileges = currentUserProf?.role === 'admin' || currentUserProf?.role === 'moderator';
      setIsAdmin(staffPrivileges);

      if (staffPrivileges) {
        const { data: allUsers } = await supabase
          .from('profiles')
          .select('id, username, role, avatar_url')
          .order('username', { ascending: true });
        setSystemUsers(allUsers || []);

        const { data: notes } = await supabase
          .from('crm_user_notes')
          .select('id, note, created_at, author:author_staff_id(username)')
          .eq('target_user_id', targetUserId)
          .order('created_at', { ascending: false });
        setCrmNotes(formatCrmNotes(notes));

        const { data: tickets } = await supabase
          .from('crm_tickets')
          .select('id, subject, description, priority, status')
          .eq('assigned_to', targetUserId)
          .order('created_at', { ascending: false });
        setUserTickets(tickets || []);
        setHasActiveDisciplinaryWarning(false);

      } else {
        const { data: publicNotes } = await supabase
          .from('crm_user_notes')
          .select('id, note, created_at, author:author_staff_id(username)')
          .eq('target_user_id', targetUserId)
          .order('created_at', { ascending: false });
        setCrmNotes(formatCrmNotes(publicNotes));

        const { data: standardTickets } = await supabase
          .from('crm_tickets')
          .select('id, subject, description, priority, status')
          .eq('assigned_to', targetUserId)
          .order('created_at', { ascending: false });
        setUserTickets(standardTickets || []);

        const hasCritical = standardTickets?.some(
          t => t.priority === 'critical' && ['open', 'in_progress'].includes(t.status || '')
        );
        setHasActiveDisciplinaryWarning(!!hasCritical);
      }

      // 3. Cargar Whitelist
      const { data: wlData, error: wlError } = await supabase
        .from('user_whitelist')
        .select('list')
        .eq('user_id', targetUserId)
        .maybeSingle();

      if (wlError) throw wlError;
      setWhitelist(wlData && Array.isArray(wlData.list) ? wlData.list : []);

    } catch (err) {
      console.error("Error al cargar el perfil y módulos CRM:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchUserTrades = useCallback(async (targetUserId: string) => {
    try {
      const { data: offers } = await supabase
        .from('trades')
        .select('*, cards_library(name, image_url)')
        .eq('interested_id', targetUserId)
        .in('status', ['open', 'pending']);
      setMyOffers(offers || []);

      const { data: completed } = await supabase
        .from('trades')
        .select('*, cards_library(name, image_url)')
        .eq('status', 'completed')
        .or(`owner_id.eq.${targetUserId},interested_id.eq.${targetUserId}`);
      setCompletedTrades(completed || []);

      const { data: published } = await supabase
        .from('trades')
        .select('*, cards_library(name, image_url)')
        .eq('owner_id', targetUserId)
        .eq('status', 'open');
      setPublishedCards(published || []);
    } catch (err) {
      console.error("Error al cargar trades:", err);
    }
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate('/login');
      } else {
        setCurrentUser(session.user);
        const activeId = urlUserId || session.user.id;
        fetchFullProfile(activeId, session.user.id);
        fetchUserTrades(activeId);
      }
    });
  }, [navigate, urlUserId, fetchFullProfile, fetchUserTrades]);

  const handleAddCrmNote = async () => {
    if (!newNote.trim() || !currentUser) return;
    const realTargetUserId = urlUserId || currentUser.id;

    try {
      const { data: ticketData, error: ticketError } = await supabase
        .from('crm_tickets')
        .insert({
          reporter_id: currentUser.id,
          assigned_to: realTargetUserId,
          subject: '⚠️ ADVERTENCIA ADMINISTRATIVA: Ajuste de 24 Horas',
          description: newNote.trim(),
          status: 'open',
          priority: 'critical'
        })
        .select('id')
        .single();

      if (ticketError) throw new Error("Error al insertar en crm_tickets: " + ticketError.message);
      if (!ticketData) throw new Error("No se retornaron datos del ticket creado.");

      const nuevoTicketId = ticketData.id;

      const { error: noteError } = await supabase
        .from('crm_user_notes')
        .insert({
          target_user_id: realTargetUserId,
          author_staff_id: currentUser.id,
          note: newNote.trim(),
          ticket_id: nuevoTicketId
        });

      if (noteError) throw new Error("Error al insertar en crm_user_notes: " + noteError.message);

      setNewNote('');
      showFeedback("Aviso enviado y Ticket Disciplinario activado.");

      const { data: notes } = await supabase
        .from('crm_user_notes')
        .select('id, note, created_at, author:author_staff_id(username)')
        .eq('target_user_id', realTargetUserId)
        .order('created_at', { ascending: false });
      setCrmNotes(formatCrmNotes(notes));

      const { data: tickets } = await supabase
        .from('crm_tickets')
        .select('id, subject, description, priority, status')
        .eq('assigned_to', realTargetUserId)
        .order('created_at', { ascending: false });
      setUserTickets(tickets || []);

    } catch (err: any) {
      console.error(err);
      showFeedback(err.message, "error");
    }
  };

  const handleCreateManualTicket = async () => {
    if (!ticketSubject.trim() || !ticketDescription.trim() || !currentUser) {
      showFeedback("Por favor, rellena el asunto y la descripción.", "error");
      return;
    }
    const realTargetUserId = urlUserId || currentUser.id;

    try {
      const { data: manualTicketData, error: ticketError } = await supabase
        .from('crm_tickets')
        .insert({
          reporter_id: currentUser.id,
          assigned_to: realTargetUserId,
          subject: ticketSubject.trim(),
          description: ticketDescription.trim(),
          status: 'open',
          priority: ticketPriority
        })
        .select('id')
        .single();

      if (ticketError) throw ticketError;

      if (manualTicketData) {
        await supabase.from('crm_user_notes').insert({
          target_user_id: realTargetUserId,
          author_staff_id: currentUser.id,
          note: `[Ticket Oficial Abierto - Asunto: ${ticketSubject.trim()}]`,
          ticket_id: manualTicketData.id
        });
      }

      setTicketSubject('');
      setTicketDescription('');
      showFeedback(`Ticket oficial (${ticketPriority.toUpperCase()}) guardado correctamente.`);

      const { data: notes } = await supabase
        .from('crm_user_notes')
        .select('id, note, created_at, author:author_staff_id(username)')
        .eq('target_user_id', realTargetUserId)
        .order('created_at', { ascending: false });
      setCrmNotes(formatCrmNotes(notes));

      const { data: tickets } = await supabase
        .from('crm_tickets')
        .select('id, subject, description, priority, status')
        .eq('assigned_to', realTargetUserId)
        .order('created_at', { ascending: false });
      setUserTickets(tickets || []);

    } catch (err: any) {
      showFeedback("Error al escribir ticket en DB: " + err.message, "error");
    }
  };

  // 🔥 NUEVA FUNCIÓN: Eliminar Ticket (Borra el ticket y Postgres limpia la nota sola en Cascada)
  const handleDeleteTicket = async (ticketId: string) => {
    if (!isAdmin) return; // Protección extra a nivel de función de React
    const realTargetUserId = urlUserId || currentUser?.id;

    try {
      const { error } = await supabase
        .from('crm_tickets')
        .delete()
        .eq('id', ticketId);

      if (error) throw error;

      showFeedback("Ticket y su registro de historial eliminados correctamente.");

      // Forzar recarga inmediata de ambos paneles para reflejar la desaparición en Cascada
      const { data: notes } = await supabase
        .from('crm_user_notes')
        .select('id, note, created_at, author:author_staff_id(username)')
        .eq('target_user_id', realTargetUserId)
        .order('created_at', { ascending: false });
      setCrmNotes(formatCrmNotes(notes));

      const { data: tickets } = await supabase
        .from('crm_tickets')
        .select('id, subject, description, priority, status')
        .eq('assigned_to', realTargetUserId)
        .order('created_at', { ascending: false });
      setUserTickets(tickets || []);

    } catch (err: any) {
      showFeedback("Error al eliminar el ticket: " + err.message, "error");
    }
  };

  const handleModerateProfile = async (field: 'username' | 'avatar') => {
    if (!currentUser) return;
    const realTargetUserId = urlUserId || currentUser.id;

    try {
      const updates: any = {};
      let logMessage = '';
      let ticketSubjectLine = '';

      if (field === 'username') {
        updates.username = 'Trainer_Inapropiado_' + Math.floor(Math.random() * 1000);
        logMessage = `Nombre de usuario inadecuado restablecido por seguridad por el staff.`;
        ticketSubjectLine = '⚠️ REORGANIZACIÓN: Nombre de usuario inapropiado';
        setUsername(updates.username);
      }
      if (field === 'avatar') {
        updates.avatar_url = `https://api.dicebear.com/7.x/initials/svg?seed=Reset`;
        logMessage = `Imagen de avatar inapropiada eliminada y restablecida a estado inicial.`;
        ticketSubjectLine = '⚠️ REORGANIZACIÓN: Imagen de perfil inapropiada';
        setAvatarUrl(updates.avatar_url);
      }

      const { error: updateError } = await supabase.from('profiles').update(updates).eq('id', realTargetUserId);
      if (updateError) throw updateError;

      const { data: automaticTicket, error: ticketError } = await supabase
        .from('crm_tickets')
        .insert({
          reporter_id: currentUser.id,
          assigned_to: realTargetUserId,
          subject: ticketSubjectLine,
          description: `${logMessage} Dispones de un plazo de 24 horas para establecer datos conformes a los términos de servicio.`,
          status: 'open',
          priority: 'critical'
        })
        .select('id')
        .single();

      if (ticketError) throw ticketError;

      if (automaticTicket) {
        await supabase.from('crm_user_notes').insert({
          target_user_id: realTargetUserId,
          author_staff_id: currentUser.id,
          note: logMessage,
          ticket_id: automaticTicket.id
        });
      }

      showFeedback(`Moderación aplicada. Ticket crítico generado automáticamente.`, 'success');

      const { data: notes } = await supabase
        .from('crm_user_notes')
        .select('id, note, created_at, author:author_staff_id(username)')
        .eq('target_user_id', realTargetUserId)
        .order('created_at', { ascending: false });
      setCrmNotes(formatCrmNotes(notes));

      const { data: tickets } = await supabase
        .from('crm_tickets')
        .select('id, subject, description, priority, status')
        .eq('assigned_to', realTargetUserId)
        .order('created_at', { ascending: false });
      setUserTickets(tickets || []);

    } catch (err: any) {
      showFeedback("Error en moderación automática: " + err.message, 'error');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !currentUser) return;
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${currentUser.id}/${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from('avatars').upload(fileName, file, { upsert: true });
      if (uploadError) throw uploadError;
      const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(fileName);
      await supabase.from('profiles').update({ avatar_url: publicUrl }).eq('id', currentUser.id);
      setAvatarUrl(publicUrl);
      showFeedback("¡Avatar actualizado!");
    } catch (err: any) { showFeedback(err.message, 'error'); }
  };

  const searchCards = useCallback(async (text: string) => {
    const cleanText = text.trim();
    if (!cleanText) { setLibraryResults([]); return; }
    setSearchLoading(true);
    try {
      const { data, error } = await supabase.from('cards_library').select('*').ilike('name', `%${cleanText}%`).limit(15);
      if (error) throw error;
      setLibraryResults(data || []);
    } catch (err) { console.error(err); } finally { setSearchLoading(false); }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => { searchCards(searchTerm); }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, searchCards]);

  const handleSaveProfile = async () => {
    if (!currentUser) return;
    const { error } = await supabase.from('profiles').update({ username }).eq('id', currentUser.id);
    if (error) showFeedback("Error al guardar.", 'error');
    else showFeedback("¡Nombre actualizado!");
  };

  const addToWhitelist = async (card: any) => {
    if (whitelist.some(c => c.id === card.id)) { showFeedback("Ya está en tus deseos", 'error'); return; }
    const updatedList = [...whitelist, card];
    const { error } = await supabase.from('user_whitelist').upsert({ user_id: targetId, list: updatedList }, { onConflict: 'user_id' });
    if (error) showFeedback(error.message, 'error');
    else { setWhitelist(updatedList); setSearchTerm(''); setLibraryResults([]); showFeedback(`¡Añadida!`); }
  };

  const removeFromWhitelist = async (cardId: string) => {
    const updatedList = whitelist.filter(c => c.id !== cardId);
    const { error } = await supabase.from('user_whitelist').upsert({ user_id: targetId, list: updatedList }, { onConflict: 'user_id' });
    if (!error) setWhitelist(updatedList);
  };

  const handleCancelOffer = async (tradeId: string) => {
    try {
      await supabase.from('trades').update({ interested_id: null, status: 'open' }).eq('id', tradeId);
      showFeedback("Oferta retirada");
      fetchUserTrades(targetId);
    } catch (err: any) { showFeedback(err.message, "error"); }
  };

  const handleDeleteFromHistory = async (tradeId: string) => {
    try {
      await supabase.from('trades').delete().eq('id', tradeId);
      showFeedback("Registro eliminado del historial");
      fetchUserTrades(targetId);
    } catch (err: any) { showFeedback(err.message, "error"); }
  };

  return (
    <ProfileHTML
      loading={loading}
      isOwnProfile={isOwnProfile}
      isAdmin={isAdmin}
      targetId={targetId}
      username={username}
      avatarUrl={avatarUrl}
      systemUsers={systemUsers}
      whitelist={whitelist}
      searchTerm={searchTerm}
      libraryResults={libraryResults}
      searchLoading={searchLoading}
      myOffers={myOffers}
      completedTrades={completedTrades}
      publishedCards={publishedCards}
      selectedTradeContext={selectedTradeContext}
      crmNotes={crmNotes}
      newNote={newNote}
      userTickets={userTickets}
      ticketSubject={ticketSubject}
      ticketDescription={ticketDescription}
      ticketPriority={ticketPriority}
      hasActiveDisciplinaryWarning={hasActiveDisciplinaryWarning}
      isCrmMenuOpen={isCrmMenuOpen}
      feedbackMsg={feedbackMsg}
      currentBgFile={currentBgFile}
      bgPath={bgPath}
      setUsername={setUsername}
      setSearchTerm={setSearchTerm}
      setNewNote={setNewNote}
      setTicketSubject={setTicketSubject}
      setTicketDescription={setTicketDescription}
      setTicketPriority={setTicketPriority}
      setIsCrmMenuOpen={setIsCrmMenuOpen}
      setSelectedTradeContext={setSelectedTradeContext}
      handleSaveProfile={handleSaveProfile}
      handleImageUpload={handleImageUpload}
      handleModerateProfile={handleModerateProfile}
      addToWhitelist={addToWhitelist}
      removeFromWhitelist={removeFromWhitelist}
      handleCancelOffer={handleCancelOffer}
      handleDeleteFromHistory={handleDeleteFromHistory}
      handleAddCrmNote={handleAddCrmNote}
      handleCreateManualTicket={handleCreateManualTicket}
      handleDeleteTicket={handleDeleteTicket} // Transmitido con éxito al HTML
      navigate={navigate}
    />
  );
}
```
**profile_html.tsx**
```typescript
import React from 'react';
import { Camera, Save, Search, User, Disc, Shield, AlertTriangle, Layers, ChevronDown, ChevronUp, Ticket, Clock, Trash2, Users, FileText } from 'lucide-react';
import './Profile.css';
import Navbar from '../../components/common/navbar';

// Interfaces de tipado TypeScript para mejor robustez y autocompletado
interface SystemUser {
    id: string;
    username: string;
    avatar_url?: string;
    role: string;
}

interface CardItem {
    id: string;
    name: string;
    image_url: string;
}

interface MarketTrade {
    id: string;
    cards_library?: CardItem;
    looking_for_text?: string;
    status?: string;
    created_at: string;
    owner_name?: string;
}

interface CrmNote {
    id: string;
    note: string;
    created_at: string;
    author?: {
        username: string;
    };
}

interface UserTicket {
    id: string;
    subject: string;
    description: string;
    priority: 'low' | 'medium' | 'high' | 'critical';
}

interface ProfileHTMLProps {
    loading: boolean;
    isOwnProfile: boolean;
    isAdmin: boolean;
    targetId: string;
    username: string;
    avatarUrl: string;
    systemUsers: SystemUser[];
    whitelist: CardItem[];
    searchTerm: string;
    libraryResults: CardItem[];
    searchLoading: boolean;
    myOffers: MarketTrade[];
    completedTrades: MarketTrade[];
    publishedCards: MarketTrade[];
    selectedTradeContext: string | null;
    crmNotes: CrmNote[];
    newNote: string;
    userTickets: UserTicket[];
    ticketSubject: string;
    ticketDescription: string;
    ticketPriority: 'low' | 'medium' | 'high' | 'critical';
    hasActiveDisciplinaryWarning: boolean;
    isCrmMenuOpen: boolean;
    feedbackMsg: { text: string; type: 'success' | 'error' } | null;
    currentBgFile: string;
    bgPath: string;
    setUsername: (val: string) => void;
    setSearchTerm: (val: string) => void;
    setNewNote: (val: string) => void;
    setTicketSubject: (val: string) => void;
    setTicketDescription: (val: string) => void;
    setTicketPriority: (val: 'low' | 'medium' | 'high' | 'critical') => void;
    setIsCrmMenuOpen: (val: boolean) => void;
    setSelectedTradeContext: (val: string | null) => void;
    handleSaveProfile: () => void;
    handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleModerateProfile: (field: 'username' | 'avatar') => void;
    addToWhitelist: (card: CardItem) => void;
    removeFromWhitelist: (cardId: string) => void;
    handleCancelOffer: (id: string) => void;
    handleDeleteFromHistory: (id: string) => void;
    handleAddCrmNote: () => void;
    handleCreateManualTicket: () => void;
    handleDeleteTicket: (id: string) => void;
    navigate: (path: string) => void;
}

export default function ProfileHTML({
    loading,
    isOwnProfile,
    isAdmin,
    targetId,
    username,
    avatarUrl,
    systemUsers,
    whitelist,
    searchTerm,
    libraryResults,
    searchLoading,
    myOffers,
    completedTrades,
    publishedCards,
    selectedTradeContext,
    crmNotes,
    newNote,
    userTickets,
    ticketSubject,
    ticketDescription,
    ticketPriority,
    hasActiveDisciplinaryWarning,
    isCrmMenuOpen,
    feedbackMsg,
    currentBgFile,
    bgPath,
    setUsername,
    setSearchTerm,
    setNewNote,
    setTicketSubject,
    setTicketDescription,
    setTicketPriority,
    setIsCrmMenuOpen,
    setSelectedTradeContext,
    handleSaveProfile,
    handleImageUpload,
    handleModerateProfile,
    addToWhitelist,
    removeFromWhitelist,
    handleCancelOffer,
    handleDeleteFromHistory,
    handleAddCrmNote,
    handleCreateManualTicket,
    handleDeleteTicket,
    navigate,
}: ProfileHTMLProps) {
    return (
        <div
            className="sd-layout-container"
            style={{
                paddingTop: '146px',
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${bgPath}${currentBgFile})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '100vh'
            }}
        >
            <Navbar />

            {feedbackMsg && (
                <div style={{ position: 'fixed', top: '20px', right: '20px', backgroundColor: feedbackMsg.type === 'success' ? '#10b981' : '#ef4444', color: '#fff', padding: '12px 24px', borderRadius: '6px', zIndex: 5000, fontWeight: 'bold', fontSize: '13px' }}>
                    {feedbackMsg.text}
                </div>
            )}

            {loading ? (
                <div className="sd-loading" style={{ color: '#fff', textAlign: 'center', marginTop: '40px' }}>
                    Cargando expediente...
                </div>
            ) : (
                <div className="sd-page-wrapper" style={{ maxWidth: '1600px', margin: '0 auto', padding: '0 20px' }}>

                    {/* ALERTA DISCIPLINARIA */}
                    {!isAdmin && hasActiveDisciplinaryWarning && (
                        <div style={{ background: 'linear-gradient(90deg, #b91c1c 0%, #7f1d1d 100%)', border: '1px solid #ef4444', color: '#fff', padding: '14px 20px', borderRadius: '8px', marginBottom: '18px', display: 'flex', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Clock size={20} style={{ color: '#fca5a5' }} />
                                <div>
                                    <h4 style={{ margin: 0, fontSize: '13px', fontWeight: 'bold', color: '#fca5a5' }}>⚠️ NOTIFICACIÓN DISCIPLINARIA: Ventana de Ajuste de 24 Horas</h4>
                                    <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#f3f4f6' }}>
                                        Tu perfil se encuentra actualmente bajo revisión del staff. Realice los cambios necesarios antes del cese de actividades de la cuenta.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* GRID DE COLUMNAS */}
                    <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 320px', gap: '24px', alignItems: 'start' }}>

                        {/* COLUMNA IZQUIERDA ADAPTATIVA */}
                        <aside style={{ background: '#11141a', border: '1px solid #222630', borderRadius: '8px', padding: '16px', maxHeight: '85vh', overflowY: 'auto' }}>
                            {isAdmin ? (
                                <>
                                    {/* SECCIÓN 1: ÍNDICE DE USUARIOS */}
                                    <h3 style={{ fontSize: '12px', color: '#3b82f6', fontWeight: 'bold', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                        <Users size={14} /> Índice de Usuarios ({systemUsers.length})
                                    </h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '250px', overflowY: 'auto', marginBottom: '20px', paddingRight: '4px' }}>
                                        {systemUsers.map((u) => {
                                            const isSelected = u.id === targetId;
                                            return (
                                                <div
                                                    key={u.id}
                                                    onClick={() => navigate(`/profile/${u.id}`)}
                                                    style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '10px',
                                                        padding: '8px',
                                                        borderRadius: '6px',
                                                        cursor: 'pointer',
                                                        backgroundColor: isSelected ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                                                        border: isSelected ? '1px solid #3b82f6' : '1px solid transparent',
                                                        transition: 'all 0.2s ease'
                                                    }}
                                                >
                                                    <img
                                                        src={u.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${u.username}`}
                                                        alt="avatar"
                                                        style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }}
                                                    />
                                                    <div style={{ flex: 1, overflow: 'hidden' }}>
                                                        <p style={{ margin: 0, fontSize: '12px', color: isSelected ? '#3b82f6' : '#fff', fontWeight: isSelected ? 'bold' : 'normal', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                                                            {u.username || 'Sin nombre'}
                                                        </p>
                                                        <span style={{ fontSize: '9px', color: u.role === 'admin' ? '#ef4444' : '#666', display: 'block', textTransform: 'uppercase' }}>
                                                            {u.role}
                                                        </span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* SECCIÓN 2: FORMULARIO DE APERTURA DE TICKET */}
                                    <div style={{ background: 'rgba(255,255,255,0.01)', padding: '12px 0', borderTop: '1px solid #222630' }}>
                                        <h4 style={{ fontSize: '12px', color: '#f59e0b', margin: '0 0 10px 0', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                            <Ticket size={13} /> Apertura de Ticket Oficial
                                        </h4>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            <input
                                                type="text"
                                                className="sd-input"
                                                placeholder="Asunto del caso..."
                                                value={ticketSubject}
                                                onChange={(e) => setTicketSubject(e.target.value)}
                                                style={{ fontSize: '12px', width: '100%' }}
                                            />
                                            <select
                                                value={ticketPriority}
                                                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setTicketPriority(e.target.value as 'low' | 'medium' | 'high' | 'critical')}
                                                style={{ background: '#11141a', color: '#fff', border: '1px solid #222630', borderRadius: '6px', padding: '0 8px', fontSize: '12px', height: '38px', width: '100%' }}
                                            >
                                                <option value="low">Prioridad: Baja</option>
                                                <option value="medium">Prioridad: Media</option>
                                                <option value="high">Prioridad: Alta</option>
                                                <option value="critical">Prioridad: Crítica (Alerta 24h)</option>
                                            </select>
                                            <textarea
                                                className="sd-input"
                                                placeholder="Detalles del reporte formal..."
                                                value={ticketDescription}
                                                onChange={(e) => setTicketDescription(e.target.value)}
                                                style={{ fontSize: '12px', minHeight: '60px', resize: 'vertical', padding: '10px', width: '100%' }}
                                            />
                                            <button className="sd-btn" onClick={handleCreateManualTicket} style={{ background: '#f59e0b', color: '#000', fontWeight: 'bold', fontSize: '11px', padding: '8px 12px', width: '100%', cursor: 'pointer' }}>
                                                Abrir Ticket Custom
                                            </button>
                                        </div>
                                    </div>

                                    {/* SECCIÓN 3: LISTADO DE TICKETS EN CURSO */}
                                    <div style={{ borderTop: '1px solid #222630', paddingTop: '12px', marginTop: '10px' }}>
                                        <h4 style={{ fontSize: '12px', color: '#f59e0b', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '5px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                            <Ticket size={12} /> Tickets en Curso
                                        </h4>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '200px', overflowY: 'auto' }}>
                                            {userTickets.length === 0 ? (
                                                <p style={{ color: '#555', fontSize: '11px', margin: '5px 0' }}>No hay tickets en curso.</p>
                                            ) : (
                                                userTickets.map(ticket => (
                                                    <div key={ticket.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px', background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '4px', border: '1px solid #222630', fontSize: '11px' }}>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                            <span style={{ color: '#ddd', fontWeight: 'bold', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden', maxWidth: '140px' }}>{ticket.subject}</span>
                                                            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                                                                <span style={{ padding: '2px 6px', borderRadius: '4px', background: ticket.priority === 'critical' ? '#ef4444' : '#f59e0b', color: '#fff', fontSize: '8px', fontWeight: 'bold' }}>
                                                                    {ticket.priority?.toUpperCase()}
                                                                </span>
                                                                {/* CORRECCIÓN: Botón añadido para consumir la función 'handleDeleteTicket' */}
                                                                <button
                                                                    onClick={() => handleDeleteTicket(ticket.id)}
                                                                    style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center' }}
                                                                    title="Eliminar ticket"
                                                                >
                                                                    <Trash2 size={12} />
                                                                </button>
                                                            </div>
                                                        </div>
                                                        <span style={{ color: '#777', fontSize: '10px', lineHeight: '1.2' }}>{ticket.description}</span>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    {/* VISTA PARA CUANDO NO ES ADMIN */}
                                    <h3 style={{ fontSize: '12px', color: '#ef4444', fontWeight: 'bold', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                        <FileText size={14} /> Notas de Moderación
                                    </h3>
                                    {crmNotes.length === 0 ? (
                                        <p style={{ color: '#555', fontSize: '11px', textAlign: 'center', margin: '20px 0' }}>Tu expediente está limpio de advertencias.</p>
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            {crmNotes.map(note => (
                                                <div key={note.id} style={{ background: 'rgba(0,0,0,0.3)', padding: '10px', borderRadius: '6px', fontSize: '11px', borderLeft: '3px solid #ef4444' }}>
                                                    <p style={{ margin: '0 0 6px 0', color: '#fca5a5', lineHeight: '1.4' }}>{note.note}</p>
                                                    <span style={{ fontSize: '9px', color: '#666', display: 'block' }}>Emitido: {new Date(note.created_at).toLocaleDateString()}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </>
                            )}
                        </aside>

                        {/* COLUMNA CENTRAL */}
                        <main className="sd-left-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxHeight: '85vh', overflowY: 'auto', paddingRight: '6px' }}>

                            {/* CARD DE PERFIL */}
                            <section className="sd-box profile-mini-card">
                                <div className="sd-avatar-wrapper">
                                    <img src={avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${targetId}`} alt="Avatar" className="sd-avatar-img" />
                                    {isOwnProfile && (
                                        <label className="sd-camera-overlay">
                                            <Camera size={14} />
                                            <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                                        </label>
                                    )}
                                </div>

                                <div className="sd-profile-details">
                                    <div className="sd-input-group">
                                        <span className="sd-label"><User size={14} /> Trainer:</span>
                                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} disabled={!isOwnProfile} className="sd-input" />
                                        {isOwnProfile && (
                                            <button className="sd-btn sd-btn-success" onClick={handleSaveProfile}>
                                                <Save size={14} /> Save
                                            </button>
                                        )}
                                    </div>

                                    {!isOwnProfile && isAdmin && (
                                        <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                                            <button onClick={() => handleModerateProfile('username')} style={{ background: '#db2777', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <AlertTriangle size={12} /> Reset Name
                                            </button>
                                            <button onClick={() => handleModerateProfile('avatar')} style={{ background: '#7c3aed', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <Camera size={12} /> Reset Avatar
                                            </button>
                                        </div>
                                    )}
                                    <p className="sd-user-status" style={{ marginTop: '6px' }}>
                                        <Disc size={12} className="status-online" style={{ color: '#10b981', marginRight: '4px' }} />
                                        {isOwnProfile ? "Tu Cuenta Conectada" : "Visualizando Registro"}
                                    </p>
                                </div>
                            </section>

                            {/* BUSCADOR */}
                            {(isOwnProfile || isAdmin) && (
                                <section className="sd-box sd-search-section">
                                    <h3 className="sd-section-title">{isOwnProfile ? "Añadir a mis Deseos" : "Gestionar Deseos (Admin)"}</h3>
                                    <div className="sd-search-bar">
                                        <Search size={16} className="sd-search-icon" />
                                        <input type="text" placeholder="Buscar carta..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="sd-input sd-input-search" />
                                    </div>
                                    {searchTerm.length > 0 && (
                                        <div className="sd-results-container">
                                            <span style={{ fontSize: '11px', color: '#888', display: 'block', margin: '4px 0' }}>
                                                {searchLoading ? "Buscando..." : "Resultados:"}
                                            </span>
                                            <div className="sd-results-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', padding: '10px 0' }}>
                                                {libraryResults.map(card => (
                                                    <div key={card.id} onClick={() => addToWhitelist(card)} style={{ cursor: 'pointer', borderRadius: '6px', overflow: 'hidden' }}>
                                                        <img src={card.image_url} alt={card.name} style={{ width: '100%', display: 'block' }} />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </section>
                            )}

                            {/* PUBLICACIONES DE MERCADO */}
                            <section className="sd-box">
                                <h3 className="sd-section-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <Layers size={16} color="#3b82f6" />
                                    <span>Cartas Publicadas en el Mercado ({publishedCards.length})</span>
                                </h3>
                                {publishedCards.length === 0 ? (
                                    <p style={{ color: '#777', fontSize: '12px' }}>Sin publicaciones activas.</p>
                                ) : (
                                    <div>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginTop: '10px' }}>
                                            {publishedCards.map(trade => (
                                                <div
                                                    key={trade.id}
                                                    onClick={() => setSelectedTradeContext(selectedTradeContext === trade.id ? null : trade.id)}
                                                    style={{
                                                        background: 'rgba(255,255,255,0.02)',
                                                        padding: '6px',
                                                        borderRadius: '6px',
                                                        border: selectedTradeContext === trade.id ? '1px solid #3b82f6' : '1px solid #2d3139',
                                                        textAlign: 'center',
                                                        cursor: 'pointer',
                                                        transition: 'all 0.2s'
                                                    }}
                                                >
                                                    <img src={trade.cards_library?.image_url} alt="Card" style={{ width: '100%', borderRadius: '4px' }} />
                                                    <span style={{ fontSize: '10px', color: '#3b82f6', display: 'block', marginTop: '4px' }}>Ver contexto</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* CONTEXTO DEL INTERCAMBIO */}
                                        {publishedCards.map(trade => {
                                            if (selectedTradeContext !== trade.id) return null;
                                            return (
                                                <div key={`context-${trade.id}`} style={{ marginTop: '12px', padding: '12px', background: '#161920', border: '1px solid #3b82f6', borderRadius: '6px' }}>
                                                    <h4 style={{ margin: '0 0 6px 0', fontSize: '12px', color: '#3b82f6', fontWeight: 'bold' }}>📄 CONTEXTO DEL TRADE ({trade.cards_library?.name})</h4>
                                                    <p style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#fff' }}>
                                                        <strong>Busca:</strong> {trade.looking_for_text || "No especificado (Abierto a ofertas)"}
                                                    </p>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#666' }}>
                                                        <span><strong>Estado:</strong> {trade.status?.toUpperCase()}</span>
                                                        <span><strong>Publicado el:</strong> {new Date(trade.created_at).toLocaleString()}</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </section>

                            {/* INTERCAMBIOS */}
                            <section className="sd-box sd-trades-management">
                                <h3 className="sd-section-title">Ofertas de Intercambio Enviadas</h3>
                                {myOffers.length === 0 ? (
                                    <p style={{ color: '#777', fontSize: '12px' }}>No hay ofertas activas.</p>
                                ) : (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        {myOffers.map(trade => (
                                            <div key={trade.id} style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '6px', border: '1px solid #383b42' }}>
                                                <img src={trade.cards_library?.image_url} alt="Card" style={{ width: '45px' }} />
                                                <div style={{ flex: 1 }}>
                                                    <p style={{ margin: 0, fontSize: '12px' }}>Hacia: {trade.owner_name}</p>
                                                </div>
                                                {isOwnProfile && <button onClick={() => handleCancelOffer(trade.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer' }}>Retirar</button>}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <hr style={{ border: '0', borderTop: '1px solid #383b42', margin: '20px 0' }} />

                                <h3 className="sd-section-title">Historial Completo</h3>
                                {completedTrades.length === 0 ? (
                                    <p style={{ color: '#777', fontSize: '12px' }}>Sin transacciones pasadas.</p>
                                ) : (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        {completedTrades.map(trade => (
                                            <div key={trade.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(16,185,129,0.02)', padding: '8px 12px', borderRadius: '6px', border: '1px solid #10b981' }}>
                                                <div style={{ fontSize: '12px', color: '#fff' }}>
                                                    🏁 Trato finalizado • <span style={{ color: '#a7f3d0' }}>{trade.cards_library?.name}</span>
                                                </div>
                                                {isAdmin && (
                                                    <button onClick={() => handleDeleteFromHistory(trade.id)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                                        <Trash2 size={13} />
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </section>

                            {/* PANEL DE CONTROL CRM REDUCIDO */}
                            {isAdmin && (
                                <section className="sd-box crm-staff-section" style={{ border: '1px dashed #3b82f6', background: 'rgba(59, 130, 246, 0.02)', borderRadius: '8px', padding: 0, overflow: 'hidden' }}>
                                    <div onClick={() => setIsCrmMenuOpen(!isCrmMenuOpen)} style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', background: 'rgba(59, 130, 246, 0.08)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Shield size={16} color="#3b82f6" />
                                            <span style={{ color: '#93c5fd', fontWeight: 'bold', fontSize: '13px' }}>
                                                Módulo de Expedición e Historial CRM ({crmNotes.length})
                                            </span>
                                        </div>
                                        {isCrmMenuOpen ? <ChevronUp size={16} color="#93c5fd" /> : <ChevronDown size={16} color="#93c5fd" />}
                                    </div>

                                    {isCrmMenuOpen && (
                                        <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

                                            {/* TEXTO DIRECTO / AVISO AUTOMÁTICO */}
                                            <div style={{ background: 'rgba(255,255,255,0.01)', padding: '12px', borderRadius: '6px', border: '1px solid #222630' }}>
                                                <h4 style={{ fontSize: '12px', color: '#3b82f6', margin: '0 0 4px 0', fontWeight: 'bold' }}>Enviar Aviso con Alerta Automática de 24h</h4>
                                                <p style={{ margin: '0 0 8px 0', fontSize: '11px', color: '#666' }}>Escribir aquí guardará una nota y abrirá inmediatamente un Ticket de Prioridad Crítica visible para el usuario.</p>
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <input
                                                        type="text"
                                                        className="sd-input"
                                                        placeholder="Ej: Modifica tus cartas falsas o suspenderemos la cuenta..."
                                                        value={newNote}
                                                        onChange={(e) => setNewNote(e.target.value)}
                                                        style={{ flex: 1, fontSize: '12px' }}
                                                    />
                                                    <button className="sd-btn" onClick={handleAddCrmNote} style={{ background: '#3b82f6', color: '#fff', fontSize: '12px', padding: '0 16px' }}>
                                                        Enviar Alerta
                                                    </button>
                                                </div>
                                            </div>

                                            {/* HISTORIAL CRM INTERNO */}
                                            <div>
                                                <h4 style={{ fontSize: '12px', color: '#93c5fd', margin: '0 0 8px 0' }}>Expediente Histórico del CRM</h4>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                    {crmNotes.map(note => (
                                                        <div key={note.id} style={{ background: 'rgba(0,0,0,0.2)', padding: '8px', borderRadius: '4px', borderLeft: '3px solid #3b82f6', fontSize: '11px' }}>
                                                            <p style={{ margin: '0 0 4px 0', color: '#ddd' }}>"{note.note}"</p>
                                                            <span style={{ color: '#555' }}>Por: {note.author?.username || 'Staff'}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                        </div>
                                    )}
                                </section>
                            )}
                        </main>

                        {/* COLUMNA DERECHA: WHITELIST */}
                        <aside className="sd-right-sidebar">
                            <div className="sd-sidebar-header">
                                <h4>ACTIVE WISHES ({whitelist.length})</h4>
                            </div>
                            <div className="sd-sidebar-content">
                                <div className="sd-whitelist-grid">
                                    {whitelist.map(card => (
                                        <div key={card.id} className="sd-card-item" style={{ position: 'relative' }}>
                                            <img src={card.image_url} alt={card.name} className="sd-card-img" />
                                            <div className="sd-card-overlay">
                                                <button
                                                    style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(0,0,0,0.6)', border: 'none', padding: '8px', borderRadius: '50%', cursor: 'pointer' }}
                                                    onClick={() => removeFromWhitelist(card.id)}
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12" /></svg>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </aside>

                    </div>
                </div>
            )}
        </div>
    );
}
```
#### trade
**PageTrade.tsx**
```typescript
/* PageTrade.tsx */
import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../../components/common/navbar';
import { DeckBuilderHTML } from './TradeHTML';
import { supabase } from '../../lib/supabaseClient';
import { Notifications } from '../../components/panel/notifications';
import { ChatComponent } from '../../components/chat_global/chat_component';

interface Card {
  id: string;
  name: string;
  image_url: string;
  type?: string;
  rarity?: string;
  local_set?: string;
  hp?: number;
  stage?: string;
  category?: string;
  effect?: string;
  attacks?: any[];
  abilities?: any[];
}

interface TradeOffer {
  id: string;
  owner_name: string;
  looking_for_text: string;
  created_at: string;
  owner_id: string;
  offering_card_id: string;
  status?: string;
  profiles?: {
    username: string;
    avatar_url: string;
    user_whitelist?: {
      list: Card[];
    } | null;
  };
}

const BACKGROUND_FILES = [
  { id: 'bg1', fileName: 'fondo1.png', displayName: 'Background 1' },
  { id: 'bg2', fileName: 'fondo2.png', displayName: 'Background 2' },
  { id: 'bg3', fileName: 'fondo3.jpg', displayName: 'Background 3' },
  { id: 'bg4', fileName: 'fondo4.jpg', displayName: 'Background 4' },
  { id: 'bg5', fileName: 'fondo5.jpg', displayName: 'Background 5' },
];

const BG_STORAGE_KEY = 'deckbuilder-pref-bg';

export default function PageTrade() {
  const [userId, setUserId] = useState<string>("");
  const [cards, setCards] = useState<Card[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // ESTADOS PARA TRADES
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [tradeOffers, setTradeOffers] = useState<TradeOffer[]>([]);
  const [isWhitelisted, setIsWhitelisted] = useState(false);

  // ESTADO PARA EL CHAT
  const [showChat, setShowChat] = useState(false);
  const [chatTargetUser, setChatTargetUser] = useState<any>(null);

  // ESTADOS MODAL POST OFFER
  const [showPostModal, setShowPostModal] = useState(false);
  const [modalSearch, setModalSearch] = useState('');
  const [modalFilteredCards, setModalFilteredCards] = useState<Card[]>([]);
  const [offerSelectedCard, setOfferSelectedCard] = useState<Card | null>(null);
  const [lookingForText, setLookingForText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [filters, setFilters] = useState({
    category: '',
    stage: '',
    type: '',
    set: ''
  });

  const [currentBgFile, setCurrentBgFile] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const savedBg = localStorage.getItem(BG_STORAGE_KEY);
      return savedBg || 'fondo4.jpg';
    }
    return 'fondo4.jpg';
  });

  const [showConfig, setShowConfig] = useState(false);
  const configRef = useRef<HTMLDivElement>(null);
  const bgPath = '../../public-images/ui/backgrounds/';

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) setUserId(session.user.id);
      fetchFilteredCards();
    };
    init();

    const handleClickOutside = (e: MouseEvent) => {
      if (configRef.current && !configRef.current.contains(e.target as Node)) {
        setShowConfig(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchFilteredCards();
    }, 400);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm, filters]);

  useEffect(() => {
    setTradeOffers([]);
    if (selectedCardId) {
      fetchTradeOffers(selectedCardId);
      checkWhitelist(selectedCardId);
    } else {
      setIsWhitelisted(false);
    }
  }, [selectedCardId]);

  useEffect(() => {
    const fetchModalCards = async () => {
      if (modalSearch.length < 2) {
        setModalFilteredCards([]);
        return;
      }
      const { data } = await supabase.from('cards_library')
        .select('*')
        .ilike('name', `%${modalSearch}%`)
        .limit(10);
      setModalFilteredCards(data || []);
    };
    const timer = setTimeout(fetchModalCards, 300);
    return () => clearTimeout(timer);
  }, [modalSearch]);

  const fetchFilteredCards = async () => {
    try {
      let query = supabase.from('cards_library').select('*');
      if (searchTerm) query = query.ilike('name', `%${searchTerm}%`);
      if (filters.category) query = query.eq('category', filters.category);
      if (filters.stage) query = query.eq('stage', filters.stage);
      if (filters.type) query = query.eq('type', filters.type);
      if (filters.set) query = query.eq('local_set', filters.set);

      const { data } = await query.order('name', { ascending: true }).limit(100);
      if (data) setCards(data as Card[]);
    } catch (err) {
      console.error("Error fetching cards:", err);
    }
  };

  const fetchTradeOffers = async (cardId: string) => {
    try {
      const { data } = await supabase
        .from('trades')
        .select('*, profiles:owner_id (username, avatar_url, user_whitelist(list))')
        .eq('offering_card_id', cardId)
        // 👇 FILTRO CRUCIAL: Solo traer ofertas activas (Abiertas o En revisión)
        // En cuanto el estado pasa a 'completed' o cualquier otro, desaparece de aquí automáticamente
        .in('status', ['open', 'pending'])
        .order('created_at', { ascending: false });

      const formattedTrades = (data || []).map((trade: any) => {
        let profileWhitelist = null;
        if (trade.profiles?.user_whitelist) {
          const whitelistArray = trade.profiles.user_whitelist;
          const whitelistData = Array.isArray(whitelistArray) && whitelistArray.length > 0
            ? whitelistArray[0]
            : whitelistArray;

          if (whitelistData && whitelistData.list) {
            profileWhitelist = { list: whitelistData.list };
          }
        }
        return {
          ...trade,
          profiles: trade.profiles ? {
            ...trade.profiles,
            user_whitelist: profileWhitelist || { list: [] }
          } : undefined
        };
      });

      setTradeOffers(formattedTrades);
    } catch (err) {
      console.error("Error fetching trades:", err);
    }
  };

  const checkWhitelist = async (cardId: string) => {
    if (!userId) return;
    try {
      const { data } = await supabase
        .from('user_whitelist')
        .select('list')
        .eq('user_id', userId)
        .maybeSingle();

      if (data && Array.isArray(data.list)) {
        const found = data.list.some((c: any) => c.id === cardId);
        setIsWhitelisted(found);
      } else {
        setIsWhitelisted(false);
      }
    } catch (err) {
      console.error("Error checking whitelist:", err);
    }
  };

  const toggleWhitelist = async () => {
    if (!userId || !selectedCardId) return;
    try {
      const { data } = await supabase
        .from('user_whitelist')
        .select('list')
        .eq('user_id', userId)
        .maybeSingle();

      let currentList: any[] = data && Array.isArray(data.list) ? data.list : [];
      const cardToToggle = cards.find(c => c.id === selectedCardId);

      if (isWhitelisted) {
        currentList = currentList.filter((c: any) => c.id !== selectedCardId);
      } else {
        if (cardToToggle && !currentList.some((c: any) => c.id === selectedCardId)) {
          currentList.push(cardToToggle);
        }
      }

      const { error } = await supabase
        .from('user_whitelist')
        .upsert(
          { user_id: userId, list: currentList },
          { onConflict: 'user_id' }
        );

      if (!error) {
        setIsWhitelisted(!isWhitelisted);
        fetchTradeOffers(selectedCardId);
      }
    } catch (err) {
      console.error("Error toggling whitelist:", err);
    }
  };

  const handleNotificationClick = (relatedId: string) => {
    console.log("Notificación interactuada desde Marketplace. ID:", relatedId);
    setShowChat(true);
  };

  const handleSubmitOffer = async () => {
    if (!offerSelectedCard || !userId || !lookingForText) return;
    setIsSubmitting(true);
    try {
      const { data: profile } = await supabase.from('profiles').select('username').eq('id', userId).single();
      const { error } = await supabase.from('trades').insert({
        owner_id: userId,
        owner_name: profile?.username || 'Anonymous',
        offering_card_id: offerSelectedCard.id,
        looking_for_text: lookingForText,
      });

      if (!error) {
        setShowPostModal(false);
        setOfferSelectedCard(null);
        setLookingForText('');
        setModalSearch('');
        if (selectedCardId === offerSelectedCard.id) fetchTradeOffers(selectedCardId);
      }
    } catch (err) {
      console.error("Error submitting trade:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- CENTRALIZADO Y CORREGIDO DE TRADES ---
  const updateTradeStatus = async (tradeId: string, newStatus: 'open' | 'pending' | 'accepted' | 'completed') => {
    try {
      // 1. Actualizamos el estado del trade
      const { error: updateError } = await supabase
        .from('trades')
        .update({ status: newStatus })
        .eq('id', tradeId);

      if (updateError) throw updateError;

      // 2. Obtenemos los datos frescos del trade para asegurar que tenemos el interested_id
      const { data: trade, error: fetchError } = await supabase
        .from('trades')
        .select('*')
        .eq('id', tradeId)
        .single();

      if (fetchError) throw fetchError;

      // 3. LÓGICA DE NOTIFICACIONES DIRIGIDAS AL OFERTANTE
      const interesadoId = trade.interested_id;

      if (interesadoId) {
        // Si el dueño presiona "Decline" (el estado vuelve a 'open')
        if (newStatus === 'open') {
          await supabase.from('notifications').insert({
            user_id: interesadoId,
            type: 'trade_rejected',
            // CORREGIDO: Usamos 'content' que sí existe en tu DB, y le concatenamos el tipo de alerta de forma visual
            content: `[RECHAZADA] Tu propuesta de intercambio con ${trade.owner_name} ha sido rechazada y la carta vuelve a estar disponible.`,
            related_id: tradeId,
            is_read: false
          });
        }
        // Si el dueño presiona "Accept" (el estado pasa a 'accepted')
        else if (newStatus === 'accepted') {
          await supabase.from('notifications').insert({
            user_id: interesadoId,
            type: 'trade_accepted',
            // CORREGIDO: Usamos 'content'
            content: `[ACEPTADA] ¡Buenas noticias! ${trade.owner_name} ha ACEPTADO tu propuesta de intercambio. Hablen por el chat para finalizarlo.`,
            related_id: tradeId,
            is_read: false
          });
        }
      }

      if (selectedCardId) {
        fetchTradeOffers(selectedCardId);
      }
    } catch (error) {
      console.error("Error al actualizar el estado del trade o enviar notificación:", error);
    }
  };

  // Escucha en Tiempo Real mediante Supabase Realtime
  useEffect(() => {
    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'trades'
        },
        (payload) => {
          console.log('Cambio detectado en tiempo real:', payload);
          if (selectedCardId) {
            fetchTradeOffers(selectedCardId);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedCardId]);

  const handleOpenChat = async (offer: TradeOffer) => {
    if (!userId) return alert("Inicia sesión para proponer un intercambio");
    if (offer.owner_id === userId) return;

    try {
      const selectedCard = cards.find(c => c.id === offer.offering_card_id);
      const cardName = selectedCard ? selectedCard.name : "una carta";

      const { data: profile } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', userId)
        .single();

      const senderName = profile?.username || "Un usuario";

      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      const validRelatedId = uuidRegex.test(offer.id) ? offer.id : null;

      if (!validRelatedId) {
        console.warn(`Alerta: El ID de la oferta (${offer.id}) no es un UUID válido. Enviando como NULL.`);
      }

      // 🔥 SOLUCIÓN CRÍTICA: Guardamos en la tabla 'trades' quién es el usuario interesado 
      // antes de cambiar el estado a 'pending'
      const { error: tradeUpdateError } = await supabase
        .from('trades')
        .update({
          status: 'pending',
          interested_id: userId // 👈 Registramos al ofertante aquí
        })
        .eq('id', offer.id);

      if (tradeUpdateError) throw tradeUpdateError;

      // Enviamos la notificación inicial al dueño de la carta ("En revisión")
      const { error } = await supabase
        .from('notifications')
        .insert({
          user_id: offer.owner_id,
          type: 'trade_message',
          content: `¡Interés en tu oferta! ${senderName} quiere negociar por tu carta: ${cardName}. Estado: [En revisión]`,
          related_id: validRelatedId,
          is_read: false
        });

      if (error) {
        console.error("ERROR DE ESCRITURA EN TABLA NOTIFICATIONS:", error.message);
        alert(`Error al generar la notificación: ${error.message}`);
        return;
      }

      setChatTargetUser({
        id: offer.owner_id,
        username: offer.profiles?.username || offer.owner_name
      });
      setShowChat(true);

    } catch (err) {
      console.error("Error al procesar la interacción del intercambio:", err);
      setChatTargetUser({
        id: offer.owner_id,
        username: offer.profiles?.username || offer.owner_name
      });
      setShowChat(true);
    }
  };

  const handleBgChange = (fileName: string) => {
    setCurrentBgFile(fileName);
    localStorage.setItem(BG_STORAGE_KEY, fileName);
    setShowConfig(false);
  };

  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const icons = { Folder: () => null, Edit: () => null, Copy: () => null, Trash: () => null };

  return (
    <div
      className="trade-main-container"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${bgPath}${currentBgFile})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        transition: 'background-image 0.3s ease'
      }}
    >
      <Navbar />

      <div className="config-background-wrapper" ref={configRef} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {userId && (
          <Notifications
            userId={userId}
            onNotificationClick={handleNotificationClick}
          />
        )}

        <button
          className="sd-action-btn chat-toggle-btn"
          onClick={() => {
            setChatTargetUser(null);
            setShowChat(!showChat);
          }}
          title="Chat"
          style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '20px', display: 'flex', alignItems: 'center' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>

        <button
          className="sd-action-btn config-toggle-btn"
          onClick={() => setShowConfig(!showConfig)}
          title="Configurar Fondo"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
        </button>

        {showConfig && (
          <div className="config-dropdown-menu">
            <p className="menu-title">Select Background</p>
            {BACKGROUND_FILES.map((bg) => (
              <button
                key={bg.id}
                className={`menu-item-btn ${currentBgFile === bg.fileName ? 'active' : ''}`}
                onClick={() => handleBgChange(bg.fileName)}
              >
                <div className="bg-thumbnail" style={{ backgroundImage: `url(${bgPath}${bg.fileName})` }} />
                <span>{bg.displayName}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* --- MODAL POST OFFER --- */}
      <div style={{
        position: 'fixed', top: 0, left: showPostModal ? 0 : '-450px',
        width: '400px', height: '100%', background: '#111', zIndex: 2000,
        boxShadow: '5px 0 15px rgba(0,0,0,0.8)', transition: 'left 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        padding: '25px', display: 'flex', flexDirection: 'column', borderRight: '1px solid #333'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ color: '#fff', margin: 0, fontSize: '18px' }}>Post Trade Offer</h2>
          <button onClick={() => setShowPostModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '20px' }}>✕</button>
        </div>

        <label style={{ fontSize: '11px', color: '#888', marginBottom: '8px', display: 'block' }}>SEARCH CARD TO OFFER</label>
        <input
          type="text" placeholder="Pikachu, Mewtwo..."
          value={modalSearch} onChange={(e) => setModalSearch(e.target.value)}
          style={{ ...inlineStyles.searchInput, flex: 'none', marginBottom: '10px' }}
        />

        <div style={{ flex: 1, overflowY: 'auto', marginBottom: '15px', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', padding: '5px' }}>
          {modalFilteredCards.map(card => (
            <div
              key={card.id}
              onClick={() => setOfferSelectedCard(card)}
              style={{
                display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', cursor: 'pointer',
                borderRadius: '4px', marginBottom: '4px',
                background: offerSelectedCard?.id === card.id ? '#222' : 'transparent',
                border: offerSelectedCard?.id === card.id ? '1px solid #555' : '1px solid transparent'
              }}
            >
              <img src={card.image_url} alt="" style={{ width: '30px' }} />
              <span style={{ fontSize: '12px', color: '#fff' }}>{card.name}</span>
            </div>
          ))}
        </div>

        <label style={{ fontSize: '11px', color: '#888', marginBottom: '8px', display: 'block' }}> WHAT ARE YOU LOOKING FOR?</label>
        <textarea
          placeholder="I want Charizard ex, or any Art Rare card..."
          value={lookingForText} onChange={(e) => setLookingForText(e.target.value)}
          style={{
            width: '100%', height: '100px', background: '#222', color: '#fff', border: '1px solid #444',
            borderRadius: '4px', padding: '10px', fontSize: '12px', resize: 'none', marginBottom: '20px'
          }}
        />

        <button
          disabled={!offerSelectedCard || !lookingForText || isSubmitting}
          onClick={handleSubmitOffer}
          style={{
            ...inlineStyles.newTeamBtn, width: '100%', padding: '12px',
            backgroundColor: (offerSelectedCard && lookingForText) ? '#eee' : '#444',
            cursor: (offerSelectedCard && lookingForText) ? 'pointer' : 'default'
          }}
        >
          {isSubmitting ? 'Submitting...' : 'SUBMIT TRADE'}
        </button>
      </div>

      <div style={inlineStyles.root}>
        <DeckBuilderHTML
          currentFolderName="Trade Marketplace"
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filteredDecks={cards}
          selectedDeckId={selectedCardId}
          setSelectedDeckId={setSelectedCardId}
          deckGroups={tradeOffers}
          userId={userId}
          icons={icons}
          inlineStyles={inlineStyles}
          onFilterChange={handleFilterChange}
          handleDeleteDeck={() => { }}
          handleCreateDeck={() => setShowPostModal(true)}
          handleCopyDeck={() => { }}
          handleCreateFolder={() => { }}
          onBackToList={() => setSelectedCardId(null)}
          selectedGroup={isWhitelisted ? "whitelisted" : null}
          handleSelectGroup={toggleWhitelist}
          onChatClick={handleOpenChat}
          updateTradeStatus={updateTradeStatus}
        />
      </div>

      {userId && (
        <ChatComponent
          userId={userId}
          isOpen={showChat}
          onClose={() => setShowChat(false)}
          initialUser={chatTargetUser}
        />
      )}
    </div>
  );
}

const inlineStyles: Record<string, React.CSSProperties> = {
  root: { display: 'flex', width: '100%', height: 'calc(100vh - 50px)', fontFamily: 'Verdana, sans-serif', color: '#DDD', overflow: 'hidden' },
  mainContainer: { display: 'flex', width: '100%', height: '100%' },
  centerPanel: { width: '600px', height: '100%', background: 'transparent', borderLeft: '1px solid rgba(136,136,136,0.3)', padding: '10px', display: 'flex', flexDirection: 'column', zIndex: 1, overflowY: 'auto' },
  centerHeader: { marginBottom: '15px' },
  headerTop: { display: 'flex', gap: '8px' },
  newTeamBtn: { padding: '5px 10px', background: '#eee', borderRadius: '4px', color: '#000', border: '1px solid #888', fontWeight: 'bold', cursor: 'pointer' },
  searchInput: { flex: 1, padding: '5px', borderRadius: '3px', border: '1px solid #444', background: 'rgba(34,34,34,0.7)', color: '#fff' },
  teampane: { flex: 1, height: '100%', background: 'transparent', borderLeft: '1px solid rgba(68,68,68,0.3)' },
};
```
**Trade.css**
```css
/* DeckBuilder.css */
@import './styles/_variables.css';
@import './styles/_layout.css';
@import './styles/_components-ui.css';
@import './styles/_trade-and-share.css';
@import './styles/_responsive.css';
```
**TradeHTML.tsx**
```typescript
/* TradeHTML.tsx */
import React, { useState, useEffect } from 'react';
import './Trade.css';
import { supabase } from '../../lib/supabaseClient';

interface DeckBuilderHTMLProps {
  currentFolderName: string;
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  filteredDecks: any[];
  selectedDeckId: string | null;
  setSelectedDeckId: (id: string | null) => void;
  handleDeleteDeck: (id: string) => void;
  handleCreateDeck: () => void;
  handleCopyDeck: (deck: any) => void;
  handleCreateFolder: () => void;
  onBackToList: () => void;
  selectedGroup: string | null;
  handleSelectGroup: (id: string) => void;
  deckGroups: any[];
  userId: string;
  icons: {
    Folder: any;
    Edit: any;
    Copy: any;
    Trash: any;
  };
  inlineStyles: any;
  handleFilter?: () => void;
  onFilterChange: (filterType: string, value: string) => void;
  onChatClick: (offer: any) => void;
  updateTradeStatus: (tradeId: string, newStatus: 'open' | 'pending' | 'accepted' | 'completed') => Promise<void>;
}

export const DeckBuilderHTML: React.FC<DeckBuilderHTMLProps> = (props) => {
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  // ESTADOS PARA EL MODAL INTERNO
  const [showInternalModal, setShowInternalModal] = useState(false);
  const [modalSearch, setModalSearch] = useState('');
  const [modalFilteredCards, setModalFilteredCards] = useState<any[]>([]);
  const [offerSelectedCard, setOfferSelectedCard] = useState<any>(null);
  const [lookingForText, setLookingForText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Estado local para evitar "flasheos" de ofertas viejas al cambiar de carta
  const [isChangingCard, setIsChangingCard] = useState(false);

  const selectedCard = props.filteredDecks.find(c => c.id === props.selectedDeckId);

  // CLEANER EFECTO: Cuando el mazo/carta seleccionado cambia, marcamos momentáneamente como cargando
  useEffect(() => {
    setIsChangingCard(true);
    const timer = setTimeout(() => setIsChangingCard(false), 150);
    return () => clearTimeout(timer);
  }, [props.selectedDeckId]);

  // Lógica de búsqueda para el modal interno
  useEffect(() => {
    const fetchModalCards = async () => {
      if (modalSearch.length < 2) {
        setModalFilteredCards([]);
        return;
      }
      const { data } = await supabase.from('cards_library')
        .select('*')
        .ilike('name', `%${modalSearch}%`)
        .limit(8);
      setModalFilteredCards(data || []);
    };
    const timer = setTimeout(fetchModalCards, 300);
    return () => clearTimeout(timer);
  }, [modalSearch]);

  const handleSelectCardInModal = (card: any) => {
    setOfferSelectedCard(card);
    setModalSearch('');
    setModalFilteredCards([]);
  };

  // PUBLICAR TRATO DESDE EL MODAL INTERNO + DISPARO DE NOTIFICACIÓN DE CREACIÓN
  const handleSubmitTrade = async () => {
    if (!offerSelectedCard || !lookingForText || !props.userId) return;
    setIsSubmitting(true);
    try {
      const { data: profile } = await supabase.from('profiles').select('username').eq('id', props.userId).single();

      const { data: tradeData, error } = await supabase.from('trades').insert({
        owner_id: props.userId,
        owner_name: profile?.username || 'Anonymous',
        offering_card_id: offerSelectedCard.id,
        looking_for_text: lookingForText,
        status: 'open'
      }).select().single();

      if (error) throw error;

      await supabase.from('notifications').insert({
        user_id: props.userId,
        type: 'trade_created',
        title: 'Oferta Publicada',
        message: `Tu oferta para intercambiar a ${offerSelectedCard.name} ha sido lanzada al Marketplace con éxito.`,
        related_id: tradeData?.id || null,
        is_read: false
      });

      setShowInternalModal(false);
      setOfferSelectedCard(null);
      setLookingForText('');
      setModalSearch('');

    } catch (err) {
      console.error("Error publicando trade desde DeckBuilderHTML:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCleanFilterChange = (filterType: string, value: string) => {
    props.setSelectedDeckId(null);
    props.onFilterChange(filterType, value);
  };

  // ESTILOS DE ACUERDO A TUS REGLAS CSS SUMINISTRADAS
  const classicBtnStyle: React.CSSProperties = {
    cursor: 'pointer',
    textAlign: 'center',
    textDecoration: 'none',
    borderRadius: '5px',
    fontFamily: 'Verdana, Helvetica, Arial, sans-serif',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '9pt',
    padding: '4px 12px',
    background: 'linear-gradient(to bottom, #393d46, #2b2c31)',
    boxShadow: '0.5px 1px 2px rgba(255, 255, 255, 0.45), inset 0.5px 1px 1px rgba(255, 255, 255, 0.5)',
    border: '1px solid #34373b',
    color: '#F9F9F9',
    textShadow: 'none',
    gap: '6px'
  };

  const filterSelectStyle: React.CSSProperties = {
    background: '#1a1a1a',
    color: '#ccc',
    border: '1px solid #333',
    padding: '4px 8px',
    borderRadius: '2px',
    fontSize: '12px',
    outline: 'none',
    cursor: 'pointer',
    minWidth: '110px'
  };

  const renderStatusBadge = (status: string) => {
    let bgColor = '#333';
    let textColor = '#fff';
    let textDisplay = status.toUpperCase();

    if (status === 'open') { bgColor = 'rgba(0, 255, 204, 0.15)'; textColor = '#00ffcc'; textDisplay = 'Available'; }
    if (status === 'pending') { bgColor = 'rgba(234, 179, 8, 0.15)'; textColor = '#eab308'; textDisplay = 'In Discussion'; }
    if (status === 'accepted') { bgColor = 'rgba(34, 197, 94, 0.15)'; textColor = '#22c55e'; textDisplay = 'Accepted'; }
    if (status === 'completed') { bgColor = 'rgba(14, 116, 144, 0.3)'; textColor = '#a5f3fc'; textDisplay = 'Completed 🔒'; }

    return (
      <span style={{
        fontSize: '9px',
        fontWeight: 'bold',
        padding: '2px 6px',
        borderRadius: '4px',
        backgroundColor: bgColor,
        color: textColor,
        textTransform: 'uppercase',
        display: 'inline-block',
        alignSelf: 'flex-start',
        marginTop: '2px',
        border: `1px solid ${textColor}22`
      }}>
        {textDisplay}
      </span>
    );
  };

  return (
    <div style={{ ...props.inlineStyles.mainContainer, height: '100%', position: 'relative', overflow: 'hidden' }}>

      {/* --- MODAL POST OFFER --- */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: showInternalModal ? 0 : '-420px',
        width: '380px',
        height: '100%',
        background: '#121212',
        zIndex: 1100,
        boxShadow: '10px 0 30px rgba(0,0,0,0.9)',
        transition: 'left 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        padding: '30px',
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid #333',
        fontFamily: 'Verdana, sans-serif'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <h2 style={{ color: '#fff', margin: 0, fontSize: '18px', fontWeight: 'bold' }}>New Trade Request</h2>
          <button
            onClick={() => setShowInternalModal(false)}
            style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px' }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 1 L1 13 M1 1 L13 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <p style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', marginBottom: '8px' }}>Offer a card</p>
        <input
          type="text" placeholder="Search card..."
          value={modalSearch} onChange={(e) => setModalSearch(e.target.value)}
          style={{ ...props.inlineStyles.searchInput, flex: 'none', marginBottom: '15px', width: '100%' }}
        />

        {modalFilteredCards.length > 0 && (
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px',
            maxHeight: '250px', overflowY: 'auto', marginBottom: '20px', padding: '10px', justifyItems: 'center'
          }}>
            {modalFilteredCards.map(card => (
              <div key={card.id} onClick={() => handleSelectCardInModal(card)} style={{ cursor: 'pointer' }} className="card-hover-mini">
                <img src={card.image_url} alt={card.name} style={{ width: '120px', height: 'auto', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))' }} />
              </div>
            ))}
          </div>
        )}

        {offerSelectedCard && !modalSearch && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <img src={offerSelectedCard.image_url} alt="" style={{ width: '130px', height: 'auto', filter: 'drop-shadow(0 0 12px rgba(255,255,255,0.15))' }} />
            <button onClick={() => setOfferSelectedCard(null)} style={{ background: 'none', border: 'none', color: '#ff4444', fontSize: '11px', cursor: 'pointer', textDecoration: 'underline' }}>Change selection</button>
          </div>
        )}

        <p style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', marginBottom: '8px' }}>What do you want?</p>
        <textarea
          placeholder="Example: 2x Gardevoir ex..."
          value={lookingForText} onChange={(e) => setLookingForText(e.target.value)}
          style={{ width: '100%', height: '100px', background: '#222', color: '#fff', border: '1px solid #444', borderRadius: '6px', padding: '12px', fontSize: '13px', resize: 'none', marginBottom: '25px', outline: 'none' }}
        />

        <button
          disabled={!offerSelectedCard || !lookingForText || isSubmitting}
          onClick={handleSubmitTrade}
          style={{ ...props.inlineStyles.newTeamBtn, width: '100%', padding: '15px', backgroundColor: (offerSelectedCard && lookingForText) ? '#fff' : '#444', color: '#000' }}
        >
          {isSubmitting ? 'SENDING...' : 'PUBLISH OFFER'}
        </button>
      </div>

      {/* --- COLUMNA IZQUIERDA: PANEL DE OFERTAS --- */}
      <div style={{
        ...props.inlineStyles.teampane,
        height: '100%',
        overflowY: 'auto',
        width: '750px',
        borderRight: '1px solid rgba(136,136,136,0.2)',
        backgroundColor: 'rgba(0, 0, 0, 0.2)'
      }}>
        <div style={{ padding: '20px' }}>
          <h3 style={{ borderBottom: '2px solid #444', paddingBottom: '10px', marginBottom: '20px', color: '#fff' }}>
            {props.selectedDeckId ? `Market: ${selectedCard?.name || 'Loading...'}` : 'Active Trade Requests'}
          </h3>

          {isChangingCard ? (
            <div style={{ textAlign: 'center', color: '#888', marginTop: '40px' }}>Updating market offers...</div>
          ) : props.selectedDeckId ? (
            props.deckGroups.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
                {props.deckGroups.map((offer) => {
                  const ownerWishlist = offer.profiles?.user_whitelist?.list || [];
                  const tradeStatus = offer.status || 'open';

                  return (
                    <div key={offer.id} style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'between',
                      background: 'rgba(30, 30, 35, 0.6)',
                      backdropFilter: 'blur(10px)',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
                      transition: 'border-color 0.2s ease'
                    }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', height: '100%' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'start' }}>
                          {selectedCard && (
                            <img src={selectedCard.image_url} alt="card-offer"
                              style={{ width: '85px', height: 'auto', filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.6))' }}
                            />
                          )}
                          {renderStatusBadge(tradeStatus)}
                        </div>

                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                          <div style={{ fontWeight: 'bold', color: '#fff', fontSize: '13px', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {offer.profiles?.username || 'ANONYMOUS'}
                          </div>

                          <div style={{ color: '#888', fontSize: '10px', textTransform: 'uppercase', marginBottom: '2px' }}>Looking for:</div>
                          <div style={{ color: '#00ffcc', fontWeight: '600', fontSize: '12px', lineHeight: '1.3', minHeight: '32px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {offer.looking_for_text}
                          </div>

                          <div style={{ fontSize: '9px', marginTop: '6px', color: '#666', marginBottom: '10px' }}>
                            {new Date(offer.created_at).toLocaleDateString()}
                          </div>

                          {/* --- BOTONERA CONDICIONAL DEL CRM --- */}
                          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '6px' }}>

                            {/* Acción del Visitante: Mandar mensaje si está open o pending */}
                            {offer.owner_id !== props.userId && (tradeStatus === 'open' || tradeStatus === 'pending') && (
                              <button
                                className="new-team-btn"
                                style={{ ...classicBtnStyle, width: '100%', padding: '6px 10px', fontSize: '8.5pt' }}
                                onClick={() => props.onChatClick(offer)}
                              >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19 19.5304 3.21071 20.0391 3.58579 20.4142C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                Send Message
                              </button>
                            )}

                            {/* Acción del Dueño: Aceptar o Rechazar cuando está en 'pending' */}
                            {offer.owner_id === props.userId && tradeStatus === 'pending' && (
                              <div style={{ display: 'flex', gap: '6px', width: '100%' }}>
                                <button
                                  style={{ ...classicBtnStyle, flex: 1, padding: '6px 4px', background: 'linear-gradient(to bottom, #16a34a, #15803d)', border: '1px solid #166534' }}
                                  onClick={() => props.updateTradeStatus(offer.id, 'accepted')}
                                >
                                  ✓ Accept
                                </button>
                                <button
                                  style={{ ...classicBtnStyle, flex: 1, padding: '6px 4px', background: 'linear-gradient(to bottom, #dc2626, #b91c1c)', border: '1px solid #991b1b' }}
                                  onClick={() => props.updateTradeStatus(offer.id, 'open')} // Al rechazar, vuelve a estar disponible para todos ('open')
                                >
                                  ✕ Decline
                                </button>
                              </div>
                            )}

                            {/* Acción de Cierre: Completar el intercambio una vez aceptado */}
                            {tradeStatus === 'accepted' && (
                              <button
                                style={{ ...classicBtnStyle, width: '100%', padding: '6px 10px', background: 'linear-gradient(to bottom, #2563eb, #1d4ed8)', border: '1px solid #1e40af' }}
                                onClick={() => props.updateTradeStatus(offer.id, 'completed')}
                              >
                                🔒 Mark Completed
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* --- LISTA DE DESEADOS (WHITELIST) --- */}
                      {ownerWishlist.length > 0 && (
                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '8px', marginTop: '8px' }}>
                          <div style={{ fontSize: '9px', color: '#aaa', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.3px' }}>
                            Wishlist:
                          </div>
                          <div style={{ display: 'flex', gap: '2px', overflowX: 'auto', paddingBottom: '3px' }}>
                            {ownerWishlist.map((wantedCard: any) => (
                              <div key={wantedCard.id} style={{ flexShrink: 0, position: 'relative', marginRight: '4px' }} title={wantedCard.name}>
                                <img
                                  src={wantedCard.image_url}
                                  alt={wantedCard.name}
                                  style={{
                                    width: '72px',
                                    height: 'auto',
                                    borderRadius: '4px',
                                    border: '1px solid #444',
                                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.6))'
                                  }}
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: '#888', marginTop: '40px' }}>No active offers found for this card.</div>
            )
          ) : (
            <div style={{ textAlign: 'center', color: '#666', marginTop: '50px', padding: '0 20px' }}>
              <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'center' }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12H16L14 15H10L8 12H2" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5.45 5.11L2 12V18C2 18.5304 2.21071 19.0391 2.58579 19.4142C2.96086 19.7893 3.46957 20 4 20H20C20.5304 20 21.0391 19.7893 21.4142 19.4142C21.7893 19.0391 22 18.5304 22 18V12L18.55 5.11C18.3844 4.77618 18.1292 4.49679 17.813 4.3034C17.4967 4.11001 17.1312 4.00949 16.76 4H7.24C6.86878 4.00949 6.50327 4.11001 6.18704 4.3034C5.87081 4.49679 5.6156 4.77618 5.45 5.11V5.11Z" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Select a card from the marketplace to view trade offers.
            </div>
          )}
        </div>
      </div>

      {/* --- PANEL CENTRAL: MARKETPLACE --- */}
      <div style={{ ...props.inlineStyles.centerPanel, flex: 1, height: '100%', overflowY: 'auto' }}>
        <div style={{ ...props.inlineStyles.centerHeader, marginRight: '50px' }}>
          <div className="dynamic-header-title">
            <h2 className="title-text">{props.currentFolderName}</h2>
          </div>
          <div style={{ ...props.inlineStyles.headerTop, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              className="new-team-btn"
              style={classicBtnStyle}
              onClick={() => setShowInternalModal(true)}
            >
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Post Offer
            </button>
            <button
              className="new-team-btn"
              style={{ ...classicBtnStyle, backgroundColor: showFilterPanel ? '#3e4149' : undefined }}
              onClick={() => setShowFilterPanel(!showFilterPanel)}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Filter
            </button>
            <input
              type="text" placeholder="Search by name..."
              value={props.searchTerm}
              onChange={(e) => {
                props.setSelectedDeckId(null);
                props.setSearchTerm(e.target.value);
              }}
              style={{ ...props.inlineStyles.searchInput, width: '100%' }}
            />
          </div>
        </div>

        {showFilterPanel && (
          <div style={{ margin: '0 50px 15px 0', padding: '12px', background: 'rgba(0, 0, 0, 0.2)', borderRadius: '4px', display: 'flex', flexWrap: 'wrap', gap: '10px', borderBottom: '1px solid #333' }}>
            <select style={filterSelectStyle} onChange={(e) => handleCleanFilterChange('category', e.target.value)}>
              <option value="">Category (All)</option>
              {["Pokémon", "Supporter", "Item", "Stadium", "Pokémon Tool"].map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select style={filterSelectStyle} onChange={(e) => handleCleanFilterChange('stage', e.target.value)}>
              <option value="">Stage (All)</option>
              {["Basic", "Stage1", "Stage2"].map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select style={filterSelectStyle} onChange={(e) => handleCleanFilterChange('type', e.target.value)}>
              <option value="">Type (All)</option>
              {["Grass", "Fire", "Water", "Colorless", "Lightning", "Fighting", "Psychic", "Metal", "Dragon"].map(t => <option key={t} value={t}>{t}</option>)}
            </select>

            <select style={filterSelectStyle} onChange={(e) => handleCleanFilterChange('set', e.target.value)}>
              <option value="">Set (All)</option>
              {["B1", "A1", "A4", "A3", "B2", "A2", "A2b", "A3b", "A4a", "B1a", "A3a", "P-A", "A2a", "A1a", "A4b"].map(set => <option key={set} value={set}>{set}</option>)}
            </select>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '12px', paddingRight: '50px', paddingBottom: '20px' }}>
          {props.filteredDecks.length > 0 ? (
            props.filteredDecks.map((card) => (
              <div
                key={card.id}
                style={{
                  cursor: 'pointer',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  transition: 'transform 0.2s cubic-bezier(0.2, 0, 0.2, 1), box-shadow 0.2s ease, border-color 0.2s ease',
                  border: props.selectedDeckId === card.id ? '2px solid #00ffcc' : '2px solid rgba(255,255,255,0.05)',
                  transform: props.selectedDeckId === card.id ? 'scale(1.05) translateY(-4px)' : 'none',
                  boxShadow: props.selectedDeckId === card.id
                    ? '0 10px 20px rgba(0, 255, 210, 0.25), 0 0 12px rgba(0, 255, 210, 0.4)'
                    : '0 4px 6px rgba(0,0,0,0.3)',
                  zIndex: props.selectedDeckId === card.id ? 10 : 1,
                  backgroundColor: '#151515'
                }}
                onClick={() => props.setSelectedDeckId(card.id)}
              >
                <img
                  src={card.image_url}
                  alt={card.name}
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    transition: 'filter 0.2s ease',
                    filter: props.selectedDeckId === card.id ? 'brightness(1.1)' : 'brightness(0.95)'
                  }}
                />
              </div>
            ))
          ) : (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', color: '#666', marginTop: '40px' }}>No cards match search.</div>
          )}
        </div>
      </div>
    </div>
  );
};
```
##### styles
**_components-ui.css**
```css
/* _components_ui.css */

/* =======================================================================
   SELECTOR DE FONDO (ESTILO NEOBRUTALISTA A 125PX)
   ======================================================================= */
.trade-main-container .config-background-wrapper {
    position: absolute;
    top: 125px;
    right: 25px;
    z-index: 1000;
    display: flex;
    align-items: center;
    gap: 12px;
}

.trade-main-container .config-background-wrapper button.sd-action-btn,
.trade-main-container .config-background-wrapper .config-toggle-btn {
    width: 42px !important;
    height: 44px !important;
    padding: 0 !important;
    background: #ffffff !important;
    color: var(--black) !important;
    border: var(--border-thick) !important;
    box-shadow: 3px 3px 0px var(--black) !important;
    border-radius: 0px !important;
    outline: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease;
    cursor: pointer;
}

.trade-main-container .config-background-wrapper button.sd-action-btn:hover,
.trade-main-container .config-background-wrapper .config-toggle-btn:hover {
    background: var(--yellow) !important;
    transform: translate(1px, 1px) !important;
    box-shadow: 2px 2px 0px var(--black) !important;
}

.trade-main-container .config-toggle-btn svg {
    width: 18px !important;
    height: 18px !important;
}

/* NOTIFICACIONES */
.trade-main-container .notification-container {
    position: relative;
    display: inline-block;
}

.trade-main-container .notification-badge {
    position: absolute;
    top: -6px;
    right: -6px;
    background: rgb(255, 68, 68);
    color: #ffffff;
    font-size: 10px;
    font-weight: 900;
    min-width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid var(--black);
    box-shadow: 1px 1px 0px var(--black);
    z-index: 5;
}

/* DROPDOWN MENU CONFIG */
.config-dropdown-menu {
    position: absolute;
    top: 50px;
    right: 0;
    background: #2b2c31;
    border: 1px solid #34373b;
    border-radius: 5px;
    width: 240px;
    padding: 10px;
    box-shadow: 0 5px 25px rgba(0, 0, 0, 0.8);
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.menu-title {
    font-size: 7.5pt;
    color: #888;
    margin: 0 0 4px 0;
    text-transform: uppercase;
    font-weight: bold;
    border-bottom: 1px solid #444;
    padding-bottom: 4px;
}

.menu-item-btn {
    background: #1a1b1f;
    border: 1px solid #444;
    color: #ccc;
    padding: 8px;
    text-align: left;
    cursor: pointer;
    font-size: 8.5pt;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;
}

.menu-item-btn:hover {
    background: #3e4149;
    border-color: #666;
    color: #fff;
}

.menu-item-btn.active {
    border: 1px solid #0066cc;
    background: rgba(0, 102, 204, 0.2);
    color: #fff;
}

.bg-thumbnail {
    width: 100%;
    height: 80px;
    border-radius: 3px;
    background-size: cover;
    background-position: center;
    border: 1px solid rgba(255, 255, 255, 0.1);
    flex-shrink: 0;
    background-color: #000;
}

/* BOTONES ESTILO SHOWDOWN / GENERALES */
#new-team-button,
.new-team-btn,
.btn-back-list,
.sd-action-btn,
.no-border-btn[style*="newTeamBtn"] {
    cursor: pointer;
    text-align: center;
    text-decoration: none;
    border-radius: 5px;
    font-family: Verdana, Helvetica, Arial, sans-serif;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 9pt;
    padding: 3px 10px;
    background: #2b2c31 !important;
    background: linear-gradient(to bottom, #393d46, #2b2c31) !important;
    box-shadow: 0.5px 1px 2px rgba(255, 255, 255, 0.45), inset 0.5px 1px 1px rgba(255, 255, 255, 0.5) !important;
    border: 1px solid #34373b !important;
    color: #F9F9F9 !important;
    text-shadow: none !important;
}

#new-team-button:hover,
.new-team-btn:hover,
.btn-back-list:hover,
.sd-action-btn:hover,
.no-border-btn[style*="newTeamBtn"]:hover {
    background: #3e4149 !important;
    background: linear-gradient(to bottom, #646877, #3e4149) !important;
    border-color: #50555b !important;
    color: #FFF !important;
}

.team-actions {
    display: flex;
    gap: 4px;
}

.sd-action-btn {
    padding: 4px;
    min-width: 30px;
    height: 30px;
}

.sd-action-btn svg {
    width: 14px;
    height: 14px;
}

.no-border-input {
    background: rgba(0, 0, 0, 0.5);
    border: 1px solid #444;
    border-radius: 5px;
    color: white;
    padding: 5px 10px;
    font-size: 9pt;
}

.no-border-btn:focus,
.no-border-input:focus {
    outline: none !important;
}
```
**_layout.css**
```css
/* _layout.css */

.trade-main-container {
    min-height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    padding-top: 120px;
    background-size: cover;
    background-attachment: fixed;
    position: relative;
}

.trade-main-container>* {
    position: relative;
    z-index: 1;
}

/* SCROLLBAR PERSONALIZADO DEL LAYOUT */
.trade-main-container div::-webkit-scrollbar {
    width: 8px;
}

.trade-main-container div::-webkit-scrollbar-thumb {
    background: #393d46;
    border-radius: 4px;
}

.trade-main-container div::-webkit-scrollbar-thumb:hover {
    background: #4a4f5a;
}

/* =======================================================================
   CORRECCIÓN ESTRUCTURAL DEL CHAT (FIJO AL LAYOUT DE LA PANTALLA)
   ======================================================================= */
.global-chat-root,
div[class*="chat_component"],
div[class*="chat-container"] {
    position: fixed !important;
    top: 0 !important;
    right: 0 !important;
    height: 100vh !important;
    max-height: 100vh !important;
    z-index: 9999 !important;
    /* Por encima de todo el layout */
    display: flex !important;
    flex-direction: column !important;
    overflow: hidden !important;
    /* Evita que el contenedor del chat use el scroll del trade */
}

/* La cabecera (donde está la X) se queda clavada arriba */
.global-chat-root .chat-header,
div[class*="chat-header"] {
    position: sticky !important;
    top: 0 !important;
    flex-shrink: 0 !important;
    z-index: 10 !important;
}

/* El scroll pertenece únicamente a los mensajes */
.global-chat-root .chat-messages,
div[class*="chat-messages"],
div[class*="messages-container"] {
    flex: 1 !important;
    overflow-y: auto !important;
}

/* La barra de escritura se queda abajo */
.global-chat-root .chat-input-bar,
div[class*="chat-input"] {
    flex-shrink: 0 !important;
}
```
**_responsive.css**
```css
/* _responsive.css */

@media (max-width: 768px) {

    /* Ajuste para que el chat ocupe todo el ancho en móviles si es necesario */
    .global-chat-root,
    div[class*="chat_component"] {
        width: 100% !important;
    }

    .trade-main-container .config-background-wrapper {
        right: 10px;
        top: 100px;
    }
}
```
**_trade-and-share.css**
```css
/* _trade-and-share.css */

/* =======================================================================
   ESTILOS DE SLOTS Y CARTAS/MAZOS
   ======================================================================= */
.dynamic-header-title {
    display: flex;
    align-items: center;
    margin-bottom: 12px;
    color: #fff;
    text-shadow: 1px 1px 2px #000;
}

.title-text {
    margin: 0;
    font-size: 14pt;
    font-weight: bold;
}

.teamlist {
    list-style: none;
    padding: 0;
    margin: 0;
}

.team-li {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
    gap: 8px;
}

.team-slot-compact {
    width: 350px;
    height: 49px;
    background: #eef2ff !important;
    border: 2px solid #1a1f35 !important;
    border-radius: 0px !important;
    box-shadow: 5px 5px 0px #1a2a5e !important;
    cursor: pointer;
    color: #1a1f35 !important;
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: none;
    transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease;
    overflow: hidden;
}

.team-slot-compact:hover {
    background: #dde4ff !important;
    transform: translate(2px, 2px) !important;
    box-shadow: 3px 3px 0px #1a2a5e !important;
}

.team-slot-compact.active {
    border: 2px solid #1a2a5e !important;
    background: #dde4ff !important;
}

.team-slot-compact:focus {
    outline: none !important;
}

.slot-inner-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
}

.slot-labels strong {
    font-size: 9pt;
    text-shadow: 1px 1px 1px #000;
}

/* ICONOS DE POKEMON SHOWDOWN */
.pokemon-icons-row-centered {
    display: flex;
    justify-content: center;
    align-items: center;
    scale: 0.85;
    margin-top: -4px;
}

.picon {
    width: 40px;
    height: 30px;
    display: inline-block;
    background: transparent url(https://play.pokemonshowdown.com/sprites/pokemonicons-sheet.png?v21) no-repeat;
    filter: drop-shadow(1px 1px 0px rgba(0, 0, 0, 0.5));
}

.p1 {
    background-position: -160px -450px;
}

.p2 {
    background-position: -400px -1170px;
}

.p3 {
    background-position: -200px -2520px;
}

.p4 {
    background-position: -120px -690px;
}

.p5 {
    background-position: -280px -1800px;
}

.p6 {
    background-position: -80px -2250px;
}

/* =======================================================================
   SECCIÓN: RANKING Y ACTUALIZACIONES DE INTERCAMBIOS
   ======================================================================= */
.blocklink {
    display: block;
    margin: 4px 7px;
    padding: 5px 8px;
    border: 1px solid #526c87;
    background: rgba(30, 40, 50, .5);
    border-radius: 4px;
    text-decoration: none;
    color: #7799BB;
    cursor: pointer;
    font-size: 10pt;
    transition: all 0.1s ease;
}

.blocklink:hover {
    border-color: #AACCEE;
    background: rgba(30, 40, 50, 1);
    color: #CCDDFF;
    text-decoration: none;
}

.roomlist h3 {
    font-family: Verdana, sans-serif;
    font-size: 9pt;
    color: #81AAF2;
    margin: 10px 7px;
    text-transform: uppercase;
    letter-spacing: 1px;
    border-bottom: 1px solid rgba(82, 108, 135, 0.3);
    padding-bottom: 3px;
}

.rank-slot {
    display: flex;
    align-items: center;
    width: 348px;
    height: 45px;
    padding: 0 10px;
    margin-bottom: 6px;
    gap: 10px;
    overflow: hidden;
}

.rank-number {
    font-size: 12pt;
    font-weight: bold;
    color: #526c87;
    min-width: 25px;
}

.rank-info {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
}

.rank-name {
    font-weight: bold;
    color: #CCDDFF;
    font-size: 9pt;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.rank-meta {
    font-size: 7.5pt;
    color: #7799BB;
}

.rank-icons {
    display: flex;
    align-items: center;
    opacity: 0.9;
    margin-right: -5px;
}

.rank-slot .picon {
    width: 40px;
    height: 30px;
    margin-left: -15px;
}

.rank-slot .picon:first-child {
    margin-left: 0;
}

.update-container {
    width: 100%;
    max-width: 466px;
}

.update-box {
    min-height: 37px;
    width: 100%;
    max-width: 466px;
    height: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 12px;
    font-size: 8.5pt;
    line-height: 1.2;
    margin-bottom: 4px;
    white-space: normal;
}

.update-box strong {
    color: #81AAF2;
}

.update-date {
    font-size: 7.5pt;
    color: #526c87;
    margin-left: 10px;
    flex-shrink: 0;
}
```
**_variables.css**
```css
/* _variables.css */

* {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
}

/* Nota: Asegúrate de que las variables como --black, --border-thick y --yellow 
   estén declaradas aquí o en tu archivo global de temas si usas :root */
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
## supabase
### .temp
### functions
#### pokemon-meta-analyzer
**index.ts**
```typescript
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
```