'use client';
import { useAuthStore } from '@/lib/auth-store';
import { useRouter, usePathname } from 'next/navigation';
import { LogOut, LayoutDashboard, FileText, ShieldAlert, ChevronRight } from 'lucide-react';
import api from '@/lib/api';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Sidebar() {
  const { logout } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    try { await api.post('/logout'); } catch {}
    logout();
    router.push('/login');
  };

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/violations', label: 'Pelanggaran', icon: FileText },
  ];

  return (
    <aside className="w-72 bg-slate-950 min-h-screen flex flex-col border-r border-slate-800/50">
      {/* Branding */}
      <div className="p-8 flex items-center gap-4">
        <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/20">
          <ShieldAlert className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-white font-bold text-xl tracking-tight leading-none">SisTilang</h2>
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1 block">Security System</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1.5">
        <p className="text-slate-500 text-[11px] font-bold uppercase tracking-[0.2em] px-4 mb-4">
          Main Menu
        </p>
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'group flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200',
                active
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/25 ring-1 ring-blue-500/50'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className={cn("h-5 w-5 transition-transform group-hover:scale-110", active ? "text-white" : "text-slate-500 group-hover:text-slate-300")} />
                {label}
              </div>
              {active && <ChevronRight className="h-4 w-4 opacity-50" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout Section */}
      <div className="p-4 mt-auto">
        <div className="bg-slate-900/50 rounded-2xl p-4 border border-slate-800/50">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-3 w-full py-3 rounded-xl text-sm font-bold text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all border border-transparent hover:border-red-500/20"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}