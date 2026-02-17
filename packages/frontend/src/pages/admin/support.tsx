import React, { useState } from 'react';
import Head from 'next/head';
import {
    Headphones,
    MessageCircle,
    Clock,
    AlertCircle,
    CheckCircle2,
    Search,
    Filter,
    Send,
    User,
    ArrowLeft,
    MoreVertical,
    Phone,
    MapPin,
    CreditCard,
    ShieldAlert,
    CornerUpRight,
    Ban,
    Archive
} from 'lucide-react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import { motion, AnimatePresence } from 'framer-motion';

// --- Enhanced Mock Data ---
const MOCK_TICKETS = [
    {
        id: 'TKT-1024',
        user: 'Rahul Kumar',
        userId: 'USR-8821',
        role: 'Rider',
        subject: 'Refund for Trip #BK-9912',
        status: 'open',
        priority: 'high',
        time: '20m ago',
        tripId: 'BK-9912',
        tripDate: 'Today, 10:30 AM',
        tripAmount: '₹450',
        userRating: 4.8,
        totalRides: 124,
        messages: [
            { id: 1, sender: 'user', text: 'I was charged ₹450 but the driver cancelled the ride before picking me up. Please refund immediately.', time: '10:30 AM' }
        ]
    },
    {
        id: 'TKT-1025',
        user: 'Suresh Reddy',
        userId: 'DRV-9921',
        role: 'Driver',
        subject: 'Payout not received',
        status: 'pending',
        priority: 'medium',
        time: '1h ago',
        tripId: null,
        userRating: 4.9,
        totalRides: 1540,
        messages: [
            { id: 1, sender: 'user', text: 'Requested payout of ₹2500 on Friday but it is still showing pending in my wallet. When will this be processed?', time: '09:15 AM' },
            { id: 2, sender: 'admin', text: 'Hi Suresh, let me check the status of your payout request. Please hold on.', time: '09:20 AM' }
        ]
    },
    {
        id: 'TKT-1026',
        user: 'Anjali Shah',
        userId: 'USR-1120',
        role: 'Rider',
        subject: 'App crashing on booking',
        status: 'open',
        priority: 'medium',
        time: '3h ago',
        tripId: null,
        userRating: 4.5,
        totalRides: 22,
        messages: [
            { id: 1, sender: 'user', text: 'Every time I try to set the drop-off location, the app closes automatically. I tried reinstalling but same issue.', time: '07:45 AM' }
        ]
    },
    {
        id: 'TKT-1027',
        user: 'Vikram Singh',
        userId: 'DRV-3321',
        role: 'Driver',
        subject: 'Vehicle registration error',
        status: 'closed',
        priority: 'low',
        time: '1d ago',
        tripId: null,
        userRating: 4.7,
        totalRides: 890,
        messages: [
            { id: 1, sender: 'user', text: 'I cannot upload my new insurance document. Error code 500. Please assist.', time: 'Yesterday' },
            { id: 2, sender: 'admin', text: 'Hi Vikram, this was a temporary server issue. Please try uploading again now.', time: 'Yesterday' },
            { id: 3, sender: 'user', text: 'It worked now. Thanks!', time: 'Yesterday' }
        ]
    },
    {
        id: 'TKT-1028',
        user: 'Priya Sharma',
        userId: 'USR-4421',
        role: 'Rider',
        subject: 'Driver was rude',
        status: 'escalated',
        priority: 'high',
        time: '2d ago',
        tripId: 'BK-8821',
        tripDate: 'Yesterday, 06:45 PM',
        tripAmount: '₹220',
        userRating: 4.9,
        totalRides: 45,
        messages: [
            { id: 1, sender: 'user', text: 'The driver was very rude and drove rashly. I felt unsafe.', time: 'Yesterday' },
            { id: 2, sender: 'admin', text: 'We take this very seriously, Priya. Can you share more details?', time: 'Yesterday' }
        ]
    }
];

const MOCK_STATS = [
    { label: 'Open Tickets', value: 12, color: 'text-red-600', bg: 'bg-red-50', icon: AlertCircle },
    { label: 'Pending Response', value: 5, color: 'text-amber-600', bg: 'bg-amber-50', icon: Clock },
    { label: 'Resolved Today', value: 28, color: 'text-emerald-600', bg: 'bg-emerald-50', icon: CheckCircle2 },
    { label: 'Escalated', value: 3, color: 'text-indigo-600', bg: 'bg-indigo-50', icon: ShieldAlert },
];

export default function AdminSupportPage() {
    // Initialize state with the mock data so we can update it
    const [tickets, setTickets] = useState(MOCK_TICKETS);
    const [selectedTicket, setSelectedTicket] = useState<any>(null);
    const [replyText, setReplyText] = useState('');
    const [internalNote, setInternalNote] = useState('');
    const [activeInputTab, setActiveInputTab] = useState<'reply' | 'note'>('reply');
    const [filterPriority, setFilterPriority] = useState('all');
    const [filterRole, setFilterRole] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');

    // --- Actions ---
    const handleSendInput = () => {
        if (!selectedTicket) return;

        if (activeInputTab === 'reply') {
            if (!replyText.trim()) return;
            const newMessage = {
                id: Date.now(),
                sender: 'admin',
                text: replyText,
                time: 'Just now'
            };
            const updatedTicket = {
                ...selectedTicket,
                messages: [...selectedTicket.messages, newMessage]
            };
            setSelectedTicket(updatedTicket);
            setTickets(tickets.map(t => t.id === updatedTicket.id ? updatedTicket : t));
            setReplyText('');
        } else {
            if (!internalNote.trim()) return;
            // In a real app, this would save to a separate notes array
            const systemNote = {
                id: Date.now(),
                sender: 'system',
                text: `Internal Note: ${internalNote}`,
                time: 'Just now'
            };
            const updatedTicket = {
                ...selectedTicket,
                messages: [...selectedTicket.messages, systemNote]
            };
            setSelectedTicket(updatedTicket);
            setTickets(tickets.map(t => t.id === updatedTicket.id ? updatedTicket : t));
            setInternalNote('');
        }
    };

    const handleTicketAction = (action: string) => {
        if (!selectedTicket) return;
        let updates: any = {};
        let systemMessage: string | null = null;

        switch (action) {
            case 'resolve':
                updates = { status: 'closed' };
                systemMessage = 'Ticket marked as resolved by Admin.';
                break;
            case 'escalate':
                updates = { status: 'escalated', priority: 'high' };
                systemMessage = 'Ticket escalated to Senior Support Team.';
                break;
            case 'refund':
                systemMessage = `Refund of ${selectedTicket.tripAmount || 'amount'} initiated successfully.`;
                break;
            case 'block':
                systemMessage = 'User has been blocked from the platform.';
                break;
        }

        const updatedTicket = {
            ...selectedTicket,
            ...updates,
            messages: systemMessage ? [
                ...selectedTicket.messages,
                { id: Date.now(), sender: 'system', text: systemMessage, time: 'Just now' }
            ] : selectedTicket.messages
        };

        setSelectedTicket(updatedTicket);
        setTickets(tickets.map(t => t.id === updatedTicket.id ? updatedTicket : t));
    };

    const handleQuickReply = (template: string) => {
        let text = '';
        switch (template) {
            case 'Check Refund Status':
                text = "I'm checking the status of your refund right now. Please give me a moment.";
                break;
            case 'Request More Info':
                text = "Could you please provide more details or a screenshot of the error you're seeing?";
                break;
            case 'Mark as Resolved':
                text = "I'm glad we could help! I'll be marking this ticket as resolved now. Have a great day!";
                break;
            case 'Verify Account':
                text = "To proceed, I need to verify your account details. Can you please confirm your registered phone number?";
                break;
            default:
                text = template;
        }
        setReplyText(text);
    };

    // --- Helpers ---
    const getPriorityBadge = (priority: string) => {
        const styles: any = {
            high: 'bg-red-50 text-red-600 border-red-100',
            medium: 'bg-amber-50 text-amber-600 border-amber-100',
            low: 'bg-blue-50 text-blue-600 border-blue-100',
        };
        return (
            <span className={`text-[10px] font-bold px-2 py-1 rounded-lg border ${styles[priority] || 'bg-slate-50 text-slate-500'}`}>
                {priority}
            </span>
        );
    };

    const getStatusBadge = (status: string) => {
        const styles: any = {
            open: 'bg-blue-50 text-blue-600',
            closed: 'bg-emerald-50 text-emerald-600',
            pending: 'bg-amber-50 text-amber-600',
            escalated: 'bg-purple-50 text-purple-600',
        };
        return (
            <span className={`w-2 h-2 rounded-full ${styles[status]?.replace('text', 'bg').replace('50', '500')} mr-2`}></span>
        );
    };

    // Filter Logic
    const filteredTickets = tickets.filter(ticket => {
        if (filterPriority !== 'all' && ticket.priority !== filterPriority) return false;
        if (filterRole !== 'all' && ticket.role.toLowerCase() !== filterRole) return false;
        if (filterStatus !== 'all') {
            if (filterStatus === 'open' && ticket.status !== 'open') return false;
            // For 'pending', we might loosely define it or map to mock data status
            if (filterStatus === 'pending' && ticket.status !== 'pending') return false;
            // For 'resolved', mock data uses 'closed'
            if (filterStatus === 'closed' && ticket.status !== 'closed') return false;
            // For 'escalated'
            if (filterStatus === 'escalated' && ticket.status !== 'escalated') return false;
        }
        return true;
    });

    const stats = [
        { label: 'Open Tickets', value: tickets.filter(t => t.status === 'open').length, color: 'text-red-600', bg: 'bg-red-50', icon: AlertCircle, filter: 'open' },
        { label: 'Pending Response', value: tickets.filter(t => t.status === 'pending').length, color: 'text-amber-600', bg: 'bg-amber-50', icon: Clock, filter: 'pending' },
        { label: 'Resolved Today', value: tickets.filter(t => t.status === 'closed').length, color: 'text-emerald-600', bg: 'bg-emerald-50', icon: CheckCircle2, filter: 'closed' },
        { label: 'Escalated', value: tickets.filter(t => t.status === 'escalated').length, color: 'text-indigo-600', bg: 'bg-indigo-50', icon: ShieldAlert, filter: 'escalated' },
    ];

    return (
        <AdminLayout>
            <Head>
                <title>Support Management | Admin Portal</title>
            </Head>

            <div className="h-[calc(100vh-100px)] flex flex-col gap-6 animate-in fade-in duration-500 pb-6">

                {/* 1. Top Stats Row (Clean & Focused) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 shrink-0">
                    {stats.map((stat, idx) => (
                        <div
                            key={idx}
                            onClick={() => setFilterStatus(filterStatus === stat.filter ? 'all' : stat.filter)}
                            className={`bg-white dark:bg-slate-900 border p-4 rounded-xl flex items-center justify-between shadow-sm cursor-pointer transition-all hover:shadow-md ${filterStatus === stat.filter
                                ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-50/10'
                                : 'border-slate-100 dark:border-slate-800 hover:border-blue-200'
                                }`}
                        >
                            <div>
                                <p className="text-xs text-slate-500 font-bold">{stat.label}</p>
                                <h3 className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</h3>
                            </div>
                            <div className={`p-2.5 rounded-lg ${stat.bg} ${stat.color}`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* 2. Main Workflow Grid */}
                <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">

                    {/* LEFT PANEL: Ticket Queue (Col 3) */}
                    <div className="col-span-12 lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden shadow-sm">
                        {/* Queue Header */}
                        <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 space-y-3">
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                    <MessageCircle className="w-4 h-4 text-slate-500" /> Ticket Queue
                                </h3>
                                <div className="text-xs font-bold text-slate-400">{filteredTickets.length} Pending</div>
                            </div>
                            {/* Search & Filter */}
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search tickets..."
                                    className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium focus:outline-none focus:ring-2 focus:ring-slate-200"
                                />
                            </div>
                            <div className="flex gap-2">
                                <select
                                    className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 rounded-lg py-1.5 focus:outline-none"
                                    onChange={(e) => setFilterRole(e.target.value)}
                                >
                                    <option value="all">All Roles</option>
                                    <option value="rider">Rider</option>
                                    <option value="driver">Driver</option>
                                </select>
                                <select
                                    className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 rounded-lg py-1.5 focus:outline-none"
                                    onChange={(e) => setFilterPriority(e.target.value)}
                                >
                                    <option value="all">All Priority</option>
                                    <option value="high">High</option>
                                    <option value="medium">Medium</option>
                                    <option value="low">Low</option>
                                </select>
                            </div>
                        </div>

                        {/* Ticket List */}
                        <div className="flex-1 overflow-y-auto p-2 space-y-2">
                            {filteredTickets.map((ticket) => (
                                <div
                                    key={ticket.id}
                                    onClick={() => setSelectedTicket(ticket)}
                                    className={`p-3 rounded-xl border cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group ${selectedTicket?.id === ticket.id
                                        ? 'bg-blue-50/50 border-blue-200 shadow-sm ring-1 ring-blue-100'
                                        : 'bg-white dark:bg-slate-900 border-transparent hover:border-slate-200'
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-1.5">
                                        <div className="flex items-center gap-2">
                                            {getStatusBadge(ticket.status)}
                                            <span className="text-[10px] font-mono font-bold text-slate-400">{ticket.id}</span>
                                        </div>
                                        <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap">{ticket.time}</span>
                                    </div>
                                    <h4 className="font-bold text-slate-800 dark:text-white text-sm line-clamp-1 mb-1 group-hover:text-blue-600 transition-colors">
                                        {ticket.subject}
                                    </h4>
                                    <div className="flex items-center justify-between mt-2">
                                        <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                                            <User className="w-3 h-3" /> {ticket.user}
                                        </span>
                                        {getPriorityBadge(ticket.priority)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* MIDDLE PANEL: Ticket Details (Col 6) */}
                    <div className="col-span-12 lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col shadow-sm relative overflow-hidden">
                        {selectedTicket ? (
                            <>
                                {/* Header */}
                                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-white dark:bg-slate-900 z-10">
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setSelectedTicket(null)}
                                            className="lg:hidden p-2 hover:bg-slate-100 rounded-full"
                                        >
                                            <ArrowLeft className="w-4 h-4" />
                                        </button>
                                        <div>
                                            <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                                {selectedTicket.subject}
                                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${selectedTicket.status === 'open' ? 'bg-blue-100 text-blue-700' :
                                                    selectedTicket.status === 'closed' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'
                                                    }`}>
                                                    {selectedTicket.status}
                                                </span>
                                            </h2>
                                            <p className="text-xs text-slate-500 mt-0.5">Ticket ID: {selectedTicket.id}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Conversation Area */}
                                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30 dark:bg-slate-950/30">
                                    {/* Issue Messages (Chat Flow) */}
                                    {selectedTicket.messages?.map((msg: any) => (
                                        <div key={msg.id} className={`flex gap-4 ${msg.sender === 'admin' ? 'justify-end' : msg.sender === 'system' ? 'justify-center' : ''}`}>
                                            {msg.sender === 'user' && (
                                                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 shrink-0">
                                                    <User className="w-5 h-5" />
                                                </div>
                                            )}

                                            <div className={`max-w-[80%] ${msg.sender === 'admin' ? 'flex flex-col items-end' : msg.sender === 'system' ? 'w-full' : ''}`}>
                                                {msg.sender !== 'system' && (
                                                    <div className={`flex items-baseline gap-2 mb-1 ${msg.sender === 'admin' ? 'flex-row-reverse' : ''}`}>
                                                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                                                            {msg.sender === 'admin' ? 'You' : selectedTicket.user}
                                                        </span>
                                                        <span className="text-xs text-slate-400">{msg.time}</span>
                                                    </div>
                                                )}
                                                <div className={`p-4 rounded-2xl shadow-sm border ${msg.sender === 'admin'
                                                    ? 'bg-blue-600 text-white rounded-tr-sm border-blue-500'
                                                    : msg.sender === 'system'
                                                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-500 italic text-center w-full border-transparent mb-2'
                                                        : 'bg-white dark:bg-slate-900 rounded-tl-none border-slate-200 dark:border-slate-800'
                                                    }`}>
                                                    <p className={`text-sm leading-relaxed ${msg.sender === 'admin' ? 'text-white' :
                                                        msg.sender === 'system' ? 'text-slate-500 text-xs text-center' :
                                                            'text-slate-600 dark:text-slate-300'
                                                        }`}>
                                                        {msg.text}
                                                    </p>
                                                </div>
                                            </div>

                                            {msg.sender === 'admin' && (
                                                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 shrink-0">
                                                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Input & Actions */}
                                <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 pb-6">
                                    <div className="flex gap-4 mb-3">
                                        <button
                                            onClick={() => setActiveInputTab('reply')}
                                            className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${activeInputTab === 'reply' ? 'bg-blue-100 text-blue-700' : 'text-slate-500 hover:bg-slate-100'}`}
                                        >
                                            Reply to User
                                        </button>
                                        <button
                                            onClick={() => setActiveInputTab('note')}
                                            className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${activeInputTab === 'note' ? 'bg-amber-100 text-amber-700' : 'text-slate-500 hover:bg-slate-100'}`}
                                        >
                                            Internal Note
                                        </button>
                                    </div>

                                    {activeInputTab === 'reply' && (
                                        <div className="flex gap-2 mb-3 overflow-x-auto pb-2 scrollbar-none">
                                            {['Check Refund Status', 'Request More Info', 'Mark as Resolved', 'Verify Account'].map(action => (
                                                <button
                                                    key={action}
                                                    onClick={() => handleQuickReply(action)}
                                                    className="whitespace-nowrap px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 transition-colors"
                                                >
                                                    {action}
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    <div className={`relative rounded-xl border p-1 ${activeInputTab === 'note' ? 'bg-amber-50/50 border-amber-200' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'}`}>
                                        <textarea
                                            value={activeInputTab === 'reply' ? replyText : internalNote}
                                            onChange={(e) => activeInputTab === 'reply' ? setReplyText(e.target.value) : setInternalNote(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' && !e.shiftKey) {
                                                    e.preventDefault();
                                                    handleSendInput();
                                                }
                                            }}
                                            placeholder={activeInputTab === 'reply' ? "Write a reply..." : "Add a private note for the team..."}
                                            className="w-full bg-transparent px-4 py-3 text-sm focus:outline-none min-h-[100px] resize-none"
                                        />
                                        <div className="flex justify-end p-2">
                                            <button
                                                onClick={handleSendInput}
                                                disabled={activeInputTab === 'reply' ? !replyText.trim() : !internalNote.trim()}
                                                className={`px-4 py-2 text-white rounded-lg text-xs font-bold shadow-lg flex items-center gap-2 transition-all ${activeInputTab === 'reply'
                                                    ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20'
                                                    : 'bg-amber-600 hover:bg-amber-700 shadow-amber-600/20'
                                                    } disabled:opacity-50`}
                                            >
                                                {activeInputTab === 'reply' ? <Send className="w-3.5 h-3.5" /> : <div className="w-3.5 h-3.5 rounded-full bg-white/20" />}
                                                {activeInputTab === 'reply' ? 'Send Reply' : 'Add Note'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                                <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                                    <Headphones className="w-8 h-8 text-slate-300" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Select a Ticket</h3>
                                <p className="text-sm text-slate-500 max-w-xs mt-2">Choose a ticket from the queue to view details and take action.</p>
                            </div>
                        )}
                    </div>

                    {/* RIGHT PANEL: Actions & Context (Col 3) - NEW! */}
                    <div className="col-span-12 lg:col-span-3 space-y-4">
                        {selectedTicket ? (
                            <div className="animate-in slide-in-from-right-4 duration-500 space-y-4">

                                {/* 1. Quick Actions Card */}
                                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
                                    <h4 className="font-bold text-slate-900 dark:text-white text-xs mb-4">Quick Actions</h4>

                                    {/* Assignment Section */}
                                    <div className="mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                                        <label className="text-[10px] font-bold text-slate-400 block mb-2">Assign Agent</label>
                                        <select className="w-full text-xs font-medium p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none">
                                            <option>Unassigned</option>
                                            <option>Sarah Johnson</option>
                                            <option>Mike Chen</option>
                                            <option>Alex Doe</option>
                                        </select>
                                    </div>

                                    {/* Ticket Actions */}
                                    <div className="space-y-2">
                                        <button
                                            onClick={() => handleTicketAction('resolve')}
                                            className="w-full py-2.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-xl text-xs font-bold hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <CheckCircle2 className="w-4 h-4" /> Resolve Ticket
                                        </button>
                                        <button
                                            onClick={() => handleTicketAction('escalate')}
                                            className="w-full py-2.5 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-xl text-xs font-bold hover:bg-indigo-100 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <CornerUpRight className="w-4 h-4" /> Escalate Issue
                                        </button>
                                        {selectedTicket.tripAmount && (
                                            <button
                                                onClick={() => handleTicketAction('refund')}
                                                className="w-full py-2.5 bg-slate-50 text-slate-600 border border-slate-200 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
                                            >
                                                <CreditCard className="w-4 h-4" /> Issue Refund
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleTicketAction('block')}
                                            className="w-full py-2.5 bg-red-50 text-red-600 border border-red-100 rounded-xl text-xs font-bold hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <Ban className="w-4 h-4" /> Block User
                                        </button>
                                    </div>
                                </div>

                                {/* 2. Context Info: User & Trip */}
                                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                                    <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                                        <h4 className="font-bold text-slate-900 dark:text-white text-xs">Ticket Context</h4>
                                    </div>

                                    <div className="p-4 space-y-6">
                                        {/* User Info */}
                                        <div>
                                            <label className="text-[10px] font-bold text-slate-400">User Details</label>
                                            <div className="mt-2 flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs">
                                                    {selectedTicket.user.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm text-slate-900 dark:text-white">{selectedTicket.user}</p>
                                                    <p className="text-xs text-slate-500">{selectedTicket.userId} • ⭐ {selectedTicket.userRating}</p>
                                                </div>
                                            </div>
                                            <div className="mt-3 flex gap-2">
                                                <button className="flex-1 py-1.5 text-xs font-bold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">View Profile</button>
                                                <button className="flex-1 py-1.5 text-xs font-bold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">History</button>
                                            </div>
                                        </div>

                                        {/* Trip Info (Conditional) */}
                                        {selectedTicket.tripId && (
                                            <>
                                                <div className="h-px bg-slate-100 dark:bg-slate-800"></div>
                                                <div>
                                                    <label className="text-[10px] font-bold text-slate-400">Related Trip</label>
                                                    <div className="mt-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3 border border-slate-100 dark:border-slate-700">
                                                        <div className="flex justify-between items-start mb-2">
                                                            <span className="font-mono font-bold text-xs text-slate-900 dark:text-white">{selectedTicket.tripId}</span>
                                                            <span className="text-xs font-bold text-slate-900 dark:text-white">{selectedTicket.tripAmount}</span>
                                                        </div>
                                                        <div className="text-xs text-slate-500 mb-2">{selectedTicket.tripDate}</div>
                                                        <button className="w-full py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-blue-600 hover:text-blue-700">
                                                            View Trip Details
                                                        </button>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>

                                {/* 3. SLA Timer */}
                                <div className="bg-amber-50 rounded-2xl border border-amber-100 p-4 shadow-sm flex items-start gap-3">
                                    <Clock className="w-5 h-5 text-amber-600 mt-0.5" />
                                    <div>
                                        <p className="text-xs font-bold text-amber-800">SLA Warning</p>
                                        <p className="text-xs text-amber-700 mt-1">Ticket overdue by 45 mins. Please respond immediately.</p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            // Empty State Helper for Right Column
                            <div className="h-full bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center p-6 text-center text-slate-400">
                                <Archive className="w-8 h-8 mb-2 opacity-50" />
                                <p className="text-xs font-bold">No Ticket Selected</p>
                                <p className="text-xs mt-1">Select a ticket to see actions</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </AdminLayout>
    );
}
