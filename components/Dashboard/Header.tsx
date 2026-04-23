'use client';
import { useAuthStore } from '@/lib/auth-store';

export default function Header() {
  const { user } = useAuthStore();

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 flex items-center justify-between sticky top-0 z-20">
      <div>
        <h1 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Dashboard Overview</h1>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Kolom Cari dan Ikon Notifikasi telah dihapus */}
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-slate-900 leading-none">{user?.name || 'Admin Utama'}</p>
            <p className="text-[10px] font-medium text-slate-500 mt-1">Administrator</p>
          </div>
          <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md shadow-blue-200">
            {user?.name?.charAt(0) || 'A'}
          </div>
        </div>
      </div>
    </header>
  );
}