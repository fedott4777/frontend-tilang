'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { FileText, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

export default function DashboardPage() {
  const [stats, setStats] = useState({ total: 0, proses: 0, lunas: 0, banding: 0 });

  useEffect(() => {
    api.get('/violations').then((res) => {
      const data = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
      setStats({
        total: data.length,
        proses: data.filter((v: any) => v.status === 'proses').length,
        lunas: data.filter((v: any) => v.status === 'lunas').length,
        banding: data.filter((v: any) => v.status === 'banding').length,
      });
    });
  }, []);

  const cards = [
    { title: 'Total Pelanggaran', value: stats.total, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Sedang Diproses', value: stats.proses, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
    { title: 'Sudah Lunas', value: stats.lunas, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Sedang Banding', value: stats.banding, icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="space-y-10 p-2">
      <div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Ringkasan Data</h2>
        <p className="text-slate-500 font-medium mt-1">Pantau statistik pelanggaran secara real-time.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.title} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
            <div className={`${card.bg} ${card.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-6`}>
              <card.icon className="h-6 w-6" />
            </div>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">{card.title}</p>
            <h3 className="text-4xl font-black text-slate-900 mt-1">{card.value}</h3>
          </div>
        ))}
      </div>

      <div className="max-w-4xl bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
         <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-50 pb-4">Persentase Penyelesaian</h3>
         <div className="space-y-6">
           {['proses', 'lunas', 'banding'].map((key) => {
              const val = stats[key as keyof typeof stats];
              const pct = stats.total > 0 ? (val / stats.total) * 100 : 0;
              const color = key === 'lunas' ? 'bg-emerald-500' : key === 'proses' ? 'bg-blue-500' : 'bg-amber-500';
              return (
                <div key={key}>
                  <div className="flex justify-between text-xs font-bold mb-2 uppercase tracking-wide">
                    <span className="text-slate-600">{key}</span>
                    <span className="text-slate-400">{Math.round(pct)}%</span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${color} rounded-full transition-all duration-1000`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
           })}
         </div>
      </div>
      {/* Kotak Bantuan Sudah Dihapus */}
    </div>
  );
}