
import React, { useState } from 'react';
import { Plus, Users, Clock, ArrowRight, LayoutGrid, ChevronLeft, CreditCard, Ticket, Zap } from 'lucide-react';
import { useOpenFolios } from '../../hooks/useV2Folio';
import { createOpenBarFolio } from '../../services/folioService';


const TicketSelectionScreen = ({ db, appId, department, staffName, onSelectTicket, onBack }) => {
    const { folios, loading } = useOpenFolios(db, appId, department?.id);
    const [isCreating, setIsCreating] = useState(false);
    const [newTicketName, setNewTicketName] = useState('');

    const handleCreateTicket = async (e) => {
        if (e) e.preventDefault();
        if (!newTicketName.trim()) return;

        setIsCreating(true);
        try {
            const newFolio = await createOpenBarFolio(db, appId, {
                serviceCenter: department.id,
                staffId: 'staff_id_ph',
                staffName: staffName,
                tableOrLabel: newTicketName
            });

            if (newFolio) {
                onSelectTicket(newFolio); // Navigate to POS with this folio
            }
        } catch (error) {
            console.error("Failed to create ticket", error);
            alert("Error creating ticket");
        } finally {
            setIsCreating(false);
        }
    };

    const handleQuickWalkin = () => {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const label = `Walk-in ${time}`;
        setIsCreating(true);
        createOpenBarFolio(db, appId, {
            serviceCenter: department.id,
            staffId: 'staff_id_ph',
            staffName: staffName,
            tableOrLabel: label
        }).then(newFolio => {
            if (newFolio) onSelectTicket(newFolio);
        }).finally(() => setIsCreating(false));
    };

    return (
        <div className="h-full flex flex-col bg-slate-950 text-white overflow-hidden font-sans">
            {/* Dark Premium Header */}
            <div className="bg-slate-900/50 backdrop-blur-md p-6 border-b border-slate-800 flex justify-between items-center shadow-2xl relative z-10">
                <div className="flex items-center gap-6">
                    <button 
                        onClick={onBack} 
                        className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all border border-slate-700 active:scale-95"
                    >
                        <ChevronLeft size={18} className="text-blue-400" />
                        <span className="text-xs font-black uppercase tracking-widest">Dashboard</span>
                    </button>
                    <div className="h-8 w-px bg-slate-800 px-0"></div>
                    <div>
                        <h1 className="text-2xl font-black text-slate-100 flex items-center gap-3 tracking-tighter uppercase font-sans">
                            <div className="bg-blue-600/20 p-2 rounded-lg">
                                <LayoutGrid size={24} className="text-blue-400" />
                            </div>
                            {department?.name} <span className="text-slate-500">• Open Tickets</span>
                        </h1>
                    </div>
                </div>
                <div className="flex items-center gap-4 bg-slate-800/50 px-4 py-2 rounded-2xl border border-slate-700/50">
                    <Users size={16} className="text-emerald-500" />
                    <span className="text-xs font-black uppercase text-slate-400 tracking-widest">{staffName}</span>
                </div>
            </div>

            <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
                <div className="max-w-7xl mx-auto space-y-12">
                    {/* Action Bar: New Ticket Entry */}
                    <div className="flex flex-col lg:flex-row gap-6 items-stretch">
                        <form onSubmit={handleCreateTicket} className="flex-1 flex gap-3 p-2 bg-slate-900 rounded-3xl border border-slate-800 shadow-xl focus-within:border-blue-500/50 transition-all">
                            <input
                                type="text"
                                placeholder="Enter Table or Customer Name..."
                                className="flex-1 bg-transparent px-6 py-4 rounded-2xl outline-none text-xl font-bold placeholder:text-slate-600 tracking-tight"
                                value={newTicketName}
                                onChange={(e) => setNewTicketName(e.target.value)}
                                autoFocus
                            />
                            <button
                                type="submit"
                                disabled={isCreating || !newTicketName}
                                className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-500 disabled:opacity-20 flex items-center gap-3 shadow-lg shadow-blue-900/40 transition-all active:scale-95 whitespace-nowrap"
                            >
                                <Plus size={20} className="text-blue-200" strokeWidth={3} />
                                Create Ticket
                            </button>
                        </form>

                        <div className="flex gap-3">
                            <button
                                onClick={handleQuickWalkin}
                                disabled={isCreating}
                                className="flex-1 lg:flex-none bg-slate-800 hover:bg-emerald-900/30 text-emerald-400 px-8 py-5 rounded-3xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 border border-slate-700 hover:border-emerald-500/50 transition-all active:scale-95"
                            >
                                <Zap size={20} className="fill-emerald-400" />
                                Quick Walk-in
                            </button>
                        </div>
                    </div>

                    {/* Open Tickets Grid Section */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <Ticket size={20} className="text-blue-500" />
                            <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">Open Sessions</h2>
                            <div className="flex-1 h-px bg-slate-800"></div>
                            {folios.length > 0 && (
                                <div className="bg-slate-800 px-3 py-1 rounded-full text-[10px] font-black text-blue-400 pulse">
                                    {folios.length} ACTIVE
                                </div>
                            )}
                        </div>

                        {loading ? (
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                                {[1,2,3,4,5].map(i => (
                                    <div key={i} className="h-44 bg-slate-900 rounded-3xl animate-pulse border border-slate-800"></div>
                                ))}
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                                {folios.length === 0 ? (
                                    <div className="col-span-full py-20 px-6 rounded-[3rem] border-2 border-dashed border-slate-800 bg-slate-900/30 flex flex-col items-center justify-center text-center opacity-40 grayscale hover:grayscale-0 hover:opacity-100 hover:bg-slate-900/50 transition-all duration-700 group">
                                        <div className="bg-slate-800 p-8 rounded-full mb-6 group-hover:scale-110 group-hover:bg-slate-700 transition-all">
                                            <LayoutGrid size={64} strokeWidth={1} className="text-slate-600 group-hover:text-blue-500" />
                                        </div>
                                        <h3 className="text-xl font-black uppercase tracking-widest text-slate-500 group-hover:text-slate-200">No Open Tickets</h3>
                                        <p className="max-w-xs text-slate-600 font-bold mt-2">Initialize a new table or customer session to begin service.</p>
                                    </div>
                                ) : (
                                    folios.map(folio => (
                                        <button
                                            key={folio.id}
                                            onClick={() => onSelectTicket(folio)}
                                            className="group relative bg-slate-900 p-6 rounded-[2rem] border-2 border-slate-800/80 hover:border-blue-500 transition-all shadow-lg hover:shadow-blue-900/20 text-left h-48 flex flex-col justify-between overflow-hidden active:scale-95"
                                        >
                                            {/* Decorative Background Icon */}
                                            <div className="absolute -top-6 -right-6 p-4 opacity-[0.03] group-hover:opacity-10 group-hover:scale-125 transition-all duration-500">
                                                <Users size={120} />
                                            </div>

                                            <div>
                                                <div className="flex justify-between items-start mb-2">
                                                    <span className="font-black text-xl text-slate-100 break-words w-full pr-4 leading-[1.1] group-hover:text-blue-400 transition-colors uppercase tracking-tighter">
                                                        {folio.ownerName}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="bg-slate-800 text-slate-400 text-[9px] font-black px-2 py-0.5 rounded tracking-widest uppercase">
                                                        {folio.folioNumber}
                                                    </div>
                                                    <div className="text-[10px] text-slate-500 font-black flex items-center gap-1 uppercase tracking-tighter">
                                                        <Clock size={10} className="text-slate-600" />
                                                        {new Date(folio.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mt-4 pt-4 border-t border-slate-800/50 flex justify-between items-end relative z-10">
                                                <div className="space-y-0.5">
                                                    <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Balance</div>
                                                    <div className="font-black text-2xl text-blue-500 tabular-nums leading-none">
                                                        {(folio.grandTotal || 0).toLocaleString()}
                                                    </div>
                                                </div>
                                                <div className="bg-slate-800 text-slate-400 p-2.5 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all transform translate-x-1 group-hover:translate-x-0 shadow-inner">
                                                    <ArrowRight size={20} strokeWidth={3} />
                                                </div>
                                            </div>

                                            {folio.status === 'PART_PAID' && (
                                                <div className="absolute top-2 right-2 flex gap-1">
                                                    <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
                                                    <span className="text-[8px] font-black text-amber-500 uppercase tracking-widest">PARTIAL</span>
                                                </div>
                                            )}
                                        </button>
                                    ))
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TicketSelectionScreen;
