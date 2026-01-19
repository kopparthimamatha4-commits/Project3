import React, { useState, useRef, useEffect } from 'react';
import { FaArrowLeft, FaPhone, FaPaperPlane } from 'react-icons/fa';

interface ChatPanelProps {
    driver: {
        name: string;
        image: string;
        phoneNumber: string;
    };
    onBack: () => void;
    onCall: () => void;
}

export const ChatPanel: React.FC<ChatPanelProps> = ({ driver, onBack, onCall }) => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi, I'm on my way to the pickup point.", sender: 'driver', time: 'Now' },
        { id: 2, text: "The traffic is a bit heavy, might take an extra 2 mins.", sender: 'driver', time: 'Now' }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const suggestions = [
        "Where are you?",
        "I'm here",
        "Please hurry",
        "Okay, thanks"
    ];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    // Auto-scroll on mount to simulate "opening down"
    useEffect(() => {
        setTimeout(scrollToBottom, 300);
    }, []);

    const handleSend = (text: string = input) => {
        if (!text.trim()) return;

        const newMsg = { id: Date.now(), text: text, sender: 'user', time: 'Now' };
        setMessages(prev => [...prev, newMsg]);
        setInput('');

        // Fake auto-reply
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: "Got it!",
                sender: 'driver',
                time: 'Now'
            }]);
        }, 2000);
    };

    return (
        <div className="flex flex-col h-full w-full bg-white dark:bg-slate-900 overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-500">
            {/* Header */}
            <div className="flex items-center gap-3 p-4 border-b border-slate-100 dark:border-slate-800 shrink-0 bg-white dark:bg-slate-900 z-10">
                <button
                    onClick={onBack}
                    className="p-2 -ml-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-500"
                >
                    <FaArrowLeft />
                </button>

                <div className="relative">
                    <img src={driver.image} alt={driver.name} className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700" />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
                </div>

                <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 dark:text-white truncate">{driver.name}</h3>
                    <p className="text-xs text-slate-500 font-mono">{driver.phoneNumber}</p>
                </div>

                <button
                    onClick={onCall}
                    className="p-2.5 bg-green-50 text-green-600 hover:bg-green-100 dark:bg-green-900/20 dark:text-green-400 rounded-full transition-colors"
                >
                    <FaPhone size={14} />
                </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950/50 scroll-smooth">
                <div className="text-center text-xs text-slate-400 my-4">Today</div>

                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.sender === 'user'
                                ? 'bg-black text-white rounded-br-none shadow-sm'
                                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-none shadow-sm border border-slate-100 dark:border-slate-700'
                                }`}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
                {/* Suggestions */}
                <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-3 px-1">
                    {suggestions.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => handleSend(s)}
                            className="whitespace-nowrap px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        >
                            {s}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-full border border-slate-200 dark:border-slate-700">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type a message..."
                        className="flex-1 bg-transparent px-4 py-2 text-sm outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
                    />
                    <button
                        onClick={() => handleSend()}
                        className={`p-2.5 rounded-full transition-all ${input.trim()
                            ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                            }`}
                        disabled={!input.trim()}
                    >
                        <FaPaperPlane size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
};
