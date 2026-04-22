'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import api from '@/lib/axios';

export default function Navbar() {
  const router = useRouter();
  const user = JSON.parse(Cookies.get('user') || '{}');

  const handleLogout = async () => {
    try {
      await api.post('/logout');
    } finally {
      Cookies.remove('token');
      Cookies.remove('user');
      router.push('/login');
    }
  };

  return (
    <nav className="bg-blue-700 text-white px-6 py-3 flex justify-between items-center">
      <div className="flex items-center gap-6">
        <span className="font-bold text-lg">SisTilang</span>
        <Link href="/dashboard" className="hover:underline text-sm">Dashboard</Link>
        <Link href="/violations" className="hover:underline text-sm">Pelanggaran</Link>
        <Link href="/users" className="hover:underline text-sm">Petugas</Link>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm">{user?.name}</span>
        <button
          onClick={handleLogout}
          className="bg-white text-blue-700 text-sm px-3 py-1 rounded hover:bg-gray-100"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}