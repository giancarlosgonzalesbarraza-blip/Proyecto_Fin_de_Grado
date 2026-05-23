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