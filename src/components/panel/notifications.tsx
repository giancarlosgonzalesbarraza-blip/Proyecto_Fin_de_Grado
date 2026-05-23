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