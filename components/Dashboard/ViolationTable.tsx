'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Violation } from '@/types/violation';
import { Edit3, Trash2, ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function ViolationTable({ onEdit }: { onEdit: (v: Violation) => void }) {
  const [violations, setViolations] = useState<Violation[]>([]);

  const fetchData = async () => {
    try {
      const res = await api.get('/violations');
      const data = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
      setViolations(data);
    } catch { 
      toast.error('Gagal memuat data'); 
    }
  };

  // --- PERBAIKAN FUNGSI HAPUS ---
  const handleDelete = async (item: Violation) => {
    // Cari ID yang tersedia (v.id atau v.id_pelanggaran)
    const targetId = item.id || (item as any).id_pelanggaran;

    if (!targetId) {
      toast.error('ID Data tidak ditemukan');
      return;
    }

    if (confirm(`Hapus data pelanggaran atas nama ${item.nama_pelanggar}?`)) {
      try {
        await api.delete(`/violations/${targetId}`);
        toast.success('Data berhasil dihapus');
        fetchData(); // Refresh tabel setelah hapus
      } catch (err) {
        console.error(err);
        toast.error('Gagal menghapus data dari server');
      }
    }
  };

  const statusConfig: any = {
    lunas: "text-emerald-700 bg-emerald-50 border-emerald-200",
    banding: "text-amber-700 bg-amber-50 border-amber-100",
    proses: "text-blue-700 bg-blue-50 border-blue-100",
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <div className="w-full px-6 mt-4">
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full border-collapse table-fixed">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[11px] font-bold uppercase tracking-wider">
              <th className="px-5 py-4 border-r border-slate-200 w-[15%]">Nama Lengkap</th>
              <th className="px-5 py-4 border-r border-slate-200 w-[12%]">No. Polisi</th>
              <th className="px-5 py-4 border-r border-slate-200 w-[18%]">Jenis Pelanggaran</th>
              <th className="px-4 py-4 border-r border-slate-200 w-[12%] text-center">Tanggal</th>
              <th className="px-5 py-4 border-r border-slate-200 w-[15%]">Lokasi</th>
              <th className="px-4 py-4 border-r border-slate-200 w-[12%] text-center">Bukti Visual</th>
              <th className="px-5 py-4 border-r border-slate-200 w-[12%]">Denda</th>
              <th className="px-4 py-4 border-r border-slate-200 w-[7%] text-center">Status</th>
              <th className="px-4 py-4 text-center w-[7%]">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {violations.map((v) => (
              <tr key={v.id || (v as any).id_pelanggaran} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-5 py-5 border-r border-slate-100 font-semibold text-slate-800 text-sm truncate">
                  {v.nama_pelanggar}
                </td>
                
                <td className="px-5 py-5 border-r border-slate-100">
                  <span className="bg-slate-100 px-2 py-1 rounded text-[10px] font-mono font-bold text-slate-700 border border-slate-200 uppercase whitespace-nowrap">
                    {v.no_polisi}
                  </span>
                </td>

                <td className="px-5 py-5 border-r border-slate-100 text-xs text-slate-600 truncate">
                  {v.jenis_pelanggaran?.replace(/_/g, ' ')}
                </td>

                <td className="px-4 py-5 border-r border-slate-100 text-xs text-slate-500 whitespace-nowrap text-center">
                  {v.tanggal || (v.created_at ? new Date(v.created_at).toLocaleDateString('id-ID') : '-')}
                </td>

                <td className="px-5 py-5 border-r border-slate-100 text-xs text-slate-500 truncate">
                  {v.lokasi}
                </td>

                <td className="px-4 py-5 border-r border-slate-100">
                  <div className="flex justify-center">
                    {v.foto_bukti ? (
                      <div className="h-16 w-24 rounded border border-slate-200 overflow-hidden shadow-sm">
                        <img 
                          src={`http://localhost:8000/storage/${v.foto_bukti}`} 
                          className="object-cover w-full h-full" 
                          alt="Bukti" 
                        />
                      </div>
                    ) : (
                      <ImageIcon className="h-6 w-6 text-slate-300" />
                    )}
                  </div>
                </td>

                <td className="px-5 py-5 border-r border-slate-100 font-bold text-slate-900 text-sm whitespace-nowrap">
                  Rp {Number(v.denda).toLocaleString('id-ID')}
                </td>

                <td className="px-4 py-5 border-r border-slate-100 text-center">
                  <span className={`text-[9px] px-2 py-1 rounded border ${statusConfig[v.status] || statusConfig.proses} font-bold uppercase`}>
                    {v.status}
                  </span>
                </td>

                <td className="px-4 py-5">
                  <div className="flex items-center justify-center gap-2">
                    <button 
                      onClick={() => onEdit(v)} 
                      className="p-1.5 text-blue-600 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(v)} 
                      className="p-1.5 text-red-600 hover:bg-red-100 rounded border border-red-200 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}