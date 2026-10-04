// src/pages/coach/CoachBookings.tsx
import React, { useState } from 'react';
import { useGymData } from '../../context/GymDataContext';
import { api } from '../../services/api';
import { Calendar, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

export const CoachBookings: React.FC = () => {
  const { bookings, refreshAll } = useGymData();
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const handleUpdateStatus = async (bookingId: string, status: 'CONFIRMED' | 'CANCELLED' | 'COMPLETED') => {
    try {
      await api.updateBooking(bookingId, { status });
      await refreshAll();
      setActionNotice(`APPOINTMENT UPDATED // Status changed to ${status}`);
      setTimeout(() => setActionNotice(null), 4000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-mono text-[#E1601B] uppercase tracking-widest block mb-1">
          OPERATIONAL APPOINTMENT LOGS
        </span>
        <h1 className="font-display text-3xl font-bold uppercase text-white tracking-tight">
          SESSION APPOINTMENT MANAGEMENT
        </h1>
        <p className="text-xs text-zinc-400">
          Confirm, complete, or reschedule athlete 1-on-1 private coaching blocks.
        </p>
      </div>

      {actionNotice && (
        <div className="p-4 bg-emerald-950/50 border border-emerald-500 rounded-xl flex items-center gap-3 text-emerald-300 font-mono text-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      <div className="bg-[#14151C] border border-[#27272A] rounded-xl overflow-hidden">
        <div className="p-4 border-b border-[#27272A] flex items-center justify-between font-mono text-xs text-zinc-400">
          <span>ALL APPOINTMENTS ({bookings.length})</span>
        </div>

        <div className="divide-y divide-[#27272A]/50 font-mono text-xs">
          {bookings.map(b => (
            <div key={b.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[10px] mb-1">
                  <span className={`px-2 py-0.5 rounded font-bold uppercase ${
                    b.status === 'CONFIRMED'
                      ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30'
                      : b.status === 'COMPLETED'
                      ? 'bg-blue-950/60 text-blue-400 border border-blue-500/30'
                      : 'bg-red-950/60 text-red-400 border border-red-500/30'
                  }`}>
                    {b.status}
                  </span>
                  <span className="text-zinc-500">•</span>
                  <span className="text-[#E1601B]">{b.date}</span>
                  <span className="text-zinc-500">•</span>
                  <span className="text-zinc-300">{b.time_slot}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white uppercase">
                  ATHLETE: {b.member_name}
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">{b.notes}</p>
              </div>

              <div className="flex items-center gap-2">
                {b.status !== 'CONFIRMED' && (
                  <button
                    onClick={() => handleUpdateStatus(b.id, 'CONFIRMED')}
                    className="px-3 py-1.5 bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/50 text-emerald-300 rounded text-xs uppercase"
                  >
                    CONFIRM
                  </button>
                )}
                {b.status !== 'COMPLETED' && (
                  <button
                    onClick={() => handleUpdateStatus(b.id, 'COMPLETED')}
                    className="px-3 py-1.5 bg-blue-950/40 hover:bg-blue-900/60 border border-blue-500/50 text-blue-300 rounded text-xs uppercase"
                  >
                    COMPLETE
                  </button>
                )}
                {b.status !== 'CANCELLED' && (
                  <button
                    onClick={() => handleUpdateStatus(b.id, 'CANCELLED')}
                    className="px-3 py-1.5 bg-red-950/40 hover:bg-red-900/60 border border-red-500/50 text-red-300 rounded text-xs uppercase"
                  >
                    CANCEL
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
