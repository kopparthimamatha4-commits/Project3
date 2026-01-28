import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Phone, User } from 'lucide-react';

interface Driver {
    id: string;
    name: string;
    rating: number;
    trips: number;
    image?: string;
    vehicle: {
        model: string;
        number: string;
        color: string;
    };
    phone: string;
}

interface ChatModuleProps {
    isOpen: boolean;
    onClose: () => void;
    driver: Driver;
}

export const ChatModule: React.FC<ChatModuleProps> = ({ isOpen, onClose, driver }) => {
    const [messages, setMessages] = useState<{ text: string, sender: 'me' | 'driver', time: string }[]>([
        { text: "I'm on my way!", sender: 'driver', time: 'Now' }
    ]);
    const [input, setInput] = useState('');
    const endRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages([...messages, { text: input, sender: 'me', time: 'Now' }]);
        setInput('');

        // Sim reply
        setTimeout(() => {
            setMessages(prev => [...prev, { text: "Ok, see you soon.", sender: 'driver', time: 'Now' }]);
        }, 2000);
    };

    if (!isOpen) return null;

    return (
        <div className="absolute inset-x-0 bottom-0 top-20 z-50 flex flex-col pointer-events-none justify-end font-sans transition-colors duration-300">
            <div className="w-full bg-white dark:bg-slate-900 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.2)] flex flex-col h-[500px] pointer-events-auto border-t border-slate-100 dark:border-slate-800 animate-in slide-in-from-bottom duration-300">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            {/* @ts-ignore */}
                            <img src={driver.image || "/rider-app-assets/standard-driver.png"} alt={driver.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white">{driver.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Toyota Etios • TS09 EA 4421</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2 text-slate-400 dark:text-slate-500 hover:text-green-600 dark:hover:text-green-400 bg-slate-50 dark:bg-slate-800 rounded-full transition-colors">
                            <Phone size={20} />
                        </button>
                        <button onClick={onClose} className="p-2 text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-800 rounded-full transition-colors">
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`
                                max-w-[80%] p-3 rounded-2xl text-sm font-medium
                                ${msg.sender === 'me'
                                    ? 'bg-[#2D4A53] dark:bg-teal-600 text-white rounded-br-none'
                                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-bl-none shadow-sm'}
                            `}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    <div ref={endRef} />
                </div>

                {/* Input */}
                <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                    {/* Quick Replies */}
                    <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-3 pb-1">
                        {["I'm here", "Where are you?", "On my way", "Be there in 2 mins"].map(txt => (
                            <button key={txt} onClick={() => setInput(txt)} className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-bold text-slate-600 dark:text-slate-300 whitespace-nowrap hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                                {txt}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 bg-slate-50 dark:bg-slate-800 h-12 rounded-full px-5 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none border border-transparent focus:border-[#2D4A53] dark:focus:border-teal-500 transition-all"
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim()}
                            className="w-12 h-12 bg-[#2D4A53] dark:bg-teal-600 hover:bg-[#1f353b] dark:hover:bg-teal-700 text-white rounded-full flex items-center justify-center transition-all disabled:opacity-50 disabled:scale-95"
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
