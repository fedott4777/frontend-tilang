'use client';
import { useAuthStore } from '@/lib/auth-store';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LogOut, LayoutDashboard, FileText, Users } from 'lucide-react';
import api from '@/lib/api';
import Link from 'next/link';

export default function Sidebar() {
  const { logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = async () => {
    try { await api.post('/logout'); } catch {}
    logout();
    router.push('/login');
  };

  return (
    <aside className="w-64 border-r bg-card min-h-screen p-4 flex flex-col">
      <div className="flex items-center gap-2 mb-8 px-2">
        <FileText className="h-6 w-6 text-blue-600" />
        <h2 className="text-xl font-semibold">SisTilang</h2>
      </div>
      <nav className="flex-1 space-y-1">
        <Button variant="ghost" className="w-full justify-start" asChild>
          <Link href="/dashboard">
            <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
          </Link>
        </Button>
        <Button variant="ghost" className="w-full justify-start" asChild>
          <Link href="/violations">
            <FileText className="mr-2 h-4 w-4" /> Pelanggaran
          </Link>
        </Button>
        <Button variant="ghost" className="w-full justify-start" asChild>
          <Link href="/users">
            <Users className="mr-2 h-4 w-4" /> Petugas
          </Link>
        </Button>
      </nav>
      <Button variant="ghost" className="justify-start text-destructive"
        onClick={handleLogout}>
        <LogOut className="mr-2 h-4 w-4" /> Logout
      </Button>
    </aside>
  );
}