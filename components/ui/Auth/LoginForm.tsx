'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import api from '@/lib/api';
import { useAuthStore } from '@/lib/auth-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from 'sonner';
import { ShieldAlert, Lock, User, ArrowRight, Loader2 } from 'lucide-react';

const formSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(1, 'Password wajib diisi'),
});

type FormData = z.infer<typeof formSchema>;

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [loading, setLoading] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await api.post('/login', data);
      login(res.data.access_token, res.data.user);
      toast.success('Login berhasil!');
      router.push('/dashboard');
    } catch {
      toast.error('Email atau password salah');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[420px] mx-auto">
      <Card className="bg-slate-900 border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden">
        <CardHeader className="space-y-4 pt-10 pb-6 text-center border-b border-slate-800/50">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-xl shadow-blue-600/20 ring-1 ring-blue-400/30">
            <ShieldAlert className="h-8 w-8 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl font-black text-white tracking-tight">SisTilang</CardTitle>
            <CardDescription className="text-slate-400 text-xs font-medium uppercase tracking-widest mt-1">
              Security System Access
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent className="p-8">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Email Address</Label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
                <Input 
                  {...form.register('email')}
                  className="bg-slate-800/80 border-slate-700 text-white pl-12 h-14 rounded-2xl focus:border-blue-500 focus:ring-0 transition-all placeholder:text-slate-600"
                  placeholder="admin@tilang.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Secure Password</Label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
                <Input 
                  {...form.register('password')}
                  type="password"
                  className="bg-slate-800/80 border-slate-700 text-white pl-12 h-14 rounded-2xl focus:border-blue-500 focus:ring-0 transition-all placeholder:text-slate-600"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/20 group transition-all active:scale-95"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <div className="flex items-center gap-2">
                  <span>Masuk Sistem</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </div>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}