'use client';
import { useAuthStore } from '@/lib/auth-store';

export default function Header() {
  const { user } = useAuthStore();
  return (
    <header className="border-b bg-card px-6 py-3 flex items-center justify-between">
      <h1 className="text-xl font-medium">Dashboard</h1>
      <span className="text-sm text-muted-foreground">{user?.name}</span>
    </header>
  );
}