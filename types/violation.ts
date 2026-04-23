export interface Violation {
  id?: number;
  user_id: number;
  nama_pelanggar: string;
  nik: string;
  no_polisi: string;
  jenis_kendaraan: 'motor' | 'mobil';
  jenis_pelanggaran: 'tidak_pakai_helm' | 'helm_tidak_standar';
  tanggal_kejadian: string;
  lokasi: string;
  foto_bukti?: string | null;  // ← tambah | null
  denda: number;
  status: 'proses' | 'lunas' | 'banding';
  keterangan?: string;
  user?: { id: number; name: string; };
}