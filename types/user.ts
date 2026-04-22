export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;
  role: 'admin' | 'petugas';
  violations_count?: number;
}