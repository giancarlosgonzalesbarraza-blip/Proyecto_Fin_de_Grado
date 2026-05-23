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