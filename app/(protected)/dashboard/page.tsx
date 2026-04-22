'use client';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import api from '@/lib/api';

export default function DashboardPage() {
  const [stats, setStats] = useState({ total: 0, proses: 0, lunas: 0, banding: 0 });

  useEffect(() => {
    api.get('/violations').then((res) => {
      const data = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
      setStats({
        total:   data.length,
        proses:  data.filter((v: any) => v.status === 'proses').length,
        lunas:   data.filter((v: any) => v.status === 'lunas').length,
        banding: data.filter((v: any) => v.status === 'banding').length,
      });
    });
  }, []);

  const cards = [
    { title: 'Total Pelanggaran', value: stats.total,   color: 'text-blue-600' },
    { title: 'Proses',            value: stats.proses,  color: 'text-red-600' },
    { title: 'Lunas',             value: stats.lunas,   color: 'text-green-600' },
    { title: 'Banding',           value: stats.banding, color: 'text-yellow-600' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold tracking-tight">Dashboard</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className={`text-3xl font-bold ${card.color}`}>{card.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}