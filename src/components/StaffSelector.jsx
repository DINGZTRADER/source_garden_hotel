import React, { useState, useEffect } from 'react';
import { UserCheck, ChevronDown, ShieldCheck, MapPin } from 'lucide-react';

/**
 * Staff Selector Component (SambaPOS Style)
 * Allows service staff to identify themselves for transaction attribution.
 * State is strictly isolated by Department ID to prevent cross-terminal contamination.
 */

const STAFF_OPTIONS = [
    { id: 'staff_a', name: 'Service Staff A', center: 'bar_main' },
    { id: 'staff_b', name: 'Service Staff B', center: 'bar_main' },
    { id: 'staff_c', name: 'Service Staff C', center: 'bar_main' },
    { id: 'riverside_a', name: 'Riverside Staff A', center: 'bar_river' },
    { id: 'riverside_b', name: 'Riverside Staff B', center: 'bar_river' },
    { id: 'pool_staff', name: 'Pool Attendant', center: 'pool' },
    { id: 'health_staff', name: 'Health Club Attendant', center: 'health_club' },
    { id: 'kitchen_staff', name: 'Kitchen Staff', center: 'kitchen' },
];

const StaffSelector = ({ onStaffSelected, currentDepartment, className = '' }) => {
    const [selectedStaff, setSelectedStaff] = useState(null);
    const [showSelector, setShowSelector] = useState(false);

    // Isolation Key: Ensure staff selection is unique to THIS service area
    const storageKey = `pos_staff_selection_${currentDepartment?.id || 'default'}`;

    // Load saved selection on mount (Scoped to department)
    useEffect(() => {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
            try {
                const staff = JSON.parse(saved);
                setSelectedStaff(staff);
                onStaffSelected?.(staff);
            } catch (e) {
                console.error('Failed to parse saved staff:', e);
            }
        } else {
            setShowSelector(true);
        }
    }, [storageKey]);

    const handleSelectStaff = (staff) => {
        setSelectedStaff(staff);
        localStorage.setItem(storageKey, JSON.stringify(staff));
        onStaffSelected?.(staff);
        setShowSelector(false);
    };

    const handleChangeStaff = () => {
        setShowSelector(true);
    };

    // Filter staff by current department if provided
    const availableStaff = currentDepartment
        ? STAFF_OPTIONS.filter(s => s.center === currentDepartment.id)
        : STAFF_OPTIONS;

    // Show selector modal if no staff selected
    if (showSelector || !selectedStaff) {
        return (
            <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-6 transition-all duration-300">
                <div className="bg-slate-900 border border-slate-700 rounded-[2rem] shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in duration-300">
                    <div className="p-8 bg-gradient-to-br from-blue-600 to-indigo-900 text-white relative">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <ShieldCheck size={120} />
                        </div>
                        <div className="relative z-10">
                            <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                                <UserCheck size={32} />
                            </div>
                            <h3 className="text-3xl font-black uppercase tracking-tight">Identity Required</h3>
                            <p className="text-blue-200 font-medium">Please select your name for terminal attribution</p>
                        </div>
                    </div>

                    <div className="p-8 bg-slate-900">
                        <div className="flex items-center gap-2 mb-6 text-slate-400 text-xs font-black uppercase tracking-widest">
                            <MapPin size={14} className="text-blue-500" />
                            Active Terminal: <span className="text-slate-200">{currentDepartment?.name || 'GENERIC'}</span>
                        </div>

                        <div className="grid grid-cols-1 gap-3 max-h-[24rem] overflow-y-auto pr-2 custom-scrollbar">
                            {availableStaff.map(staff => (
                                <button
                                    key={staff.id}
                                    onClick={() => handleSelectStaff(staff)}
                                    className="group flex items-center justify-between p-5 bg-slate-800 hover:bg-blue-600 border border-slate-700 hover:border-blue-400 rounded-2xl transition-all active:scale-[0.98]"
                                >
                                    <div className="text-left">
                                        <div className="font-black text-slate-100 group-hover:text-white transition-colors">{staff.name}</div>
                                        <div className="text-[10px] text-slate-500 group-hover:text-blue-200 font-bold uppercase tracking-widest mt-1">
                                            {staff.center.replace('_', ' ')}
                                        </div>
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-slate-700 group-hover:bg-blue-500 flex items-center justify-center transition-all">
                                        <ChevronDown size={18} className="text-slate-400 group-hover:text-white -rotate-90" />
                                    </div>
                                </button>
                            ))}
                        </div>

                        {availableStaff.length === 0 && (
                            <div className="text-center py-12">
                                <p className="text-slate-500 font-bold mb-6">No staff registered for {currentDepartment?.name}</p>
                                <button
                                    onClick={() => handleSelectStaff({ id: 'guest', name: 'Temporary Staff', center: currentDepartment?.id })}
                                    className="px-8 py-4 bg-slate-800 text-blue-400 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-700"
                                >
                                    Initialize Guest Session
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    // Show current staff badge (Integrated into POS Layout)
    return (
        <button
            onClick={handleChangeStaff}
            className={`flex items-center gap-3 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-all group ${className}`}
        >
            <div className="w-8 h-8 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <UserCheck size={16} />
            </div>
            <div className="text-left">
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-tighter leading-none mb-1">Active Staff</div>
                <div className="font-black text-sm text-slate-200 leading-none">{selectedStaff.name}</div>
            </div>
            <ChevronDown size={14} className="text-slate-600 ml-1" />
        </button>
    );
};

export default StaffSelector;
