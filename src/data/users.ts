import { Role } from '@/lib/roles';
export type User = { id: string; name: string; email: string; role: Role; password: string };
export const seedUsers: User[] = [
{ id: 'u1', name: 'Ada Buyer', email: 'buyer@demo.io', role: 'customer', password: 'password123' },
{ id: 'u2', name: 'Tola Designer', email: 'designer@demo.io', role: 'designer', password: 'password123' },
{ id: 'u3', name: 'Kemi Vendor', email: 'vendor@demo.io', role: 'vendor', password: 'password123' },
{ id: 'u4', name: 'Ike Rider', email: 'logistics@demo.io', role: 'logistics', password: 'password123' },
{ id: 'u5', name: 'Admin One', email: 'admin@demo.io', role: 'admin', password: 'password123' },
];