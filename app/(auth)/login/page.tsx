import LoginForm from '@/components/ui/Auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">SisTilang</h1>
          <p className="text-muted-foreground mt-2">Sistem Pendataan Pelanggaran Helm</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}