// lib/db.ts
import { Role } from "./roles";
import { lsGet, lsSet } from "./storage"; // IndexedDB wrapper
import { seedUsers } from "@/data/users";

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
};

export type Design = {
  id: string;
  title: string;
  image: string; // base64 or URL
  price: number;
  designerId: string;
};

export type Product = {
  id: string;
  title: string;
  image: string;
  price: number;
  type: "design" | "material";
  designerId?: string; // optional if a design
};

const USERS_KEY = "fh_users";
const DESIGNS_KEY = "fh_designs";
const PRODUCTS_KEY = "fh_products";

// In-memory cache
let userCache: User[] | null = null;
let designCache: Design[] | null = null;
let productCache: Product[] | null = null;

// ==========================
// Seed Users
// ==========================
export async function ensureSeed() {
  if (userCache) return;
  const users = await lsGet<User[]>(USERS_KEY, []);
  if (!users.length) {
    await lsSet(USERS_KEY, seedUsers);
    userCache = [...seedUsers];
  } else {
    userCache = users;
  }
}

// ==========================
// Users
// ==========================
export async function getUsers(): Promise<User[]> {
  await ensureSeed();
  return userCache || [];
}

export async function addUser(u: User) {
  if (!userCache) userCache = [];
  userCache.push(u);
  await lsSet(USERS_KEY, userCache);
}

export async function findUserByEmail(email: string): Promise<User | undefined> {
  await ensureSeed();
  return (userCache || []).find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export async function validateLogin(email: string, password: string): Promise<User | null> {
  const u = await findUserByEmail(email);
  if (!u) return null;
  return u.password === password ? u : null;
}

// ==========================
// Designs
// ==========================
export async function getDesigns(): Promise<Design[]> {
  if (!designCache) designCache = await lsGet<Design[]>(DESIGNS_KEY, []);
  return designCache;
}

export async function addDesign(d: Design) {
  if (!designCache) designCache = [];
  designCache.push(d);
  await lsSet(DESIGNS_KEY, designCache);

  // 🔑 ALSO sync into products as a "design"
  const productEquivalent: Product = {
    id: d.id,
    title: d.title,
    image: d.image,
    price: d.price,
    type: "design",
    designerId: d.designerId,
  };
  await addProduct(productEquivalent);
}

export async function getDesignsByDesigner(designerId: string): Promise<Design[]> {
  const designs = await getDesigns();
  return designs.filter((d) => d.designerId === designerId);
}

// ==========================
// Products
// ==========================
export async function getProducts(): Promise<Product[]> {
  if (!productCache) productCache = await lsGet<Product[]>(PRODUCTS_KEY, []);
  return productCache;
}

export async function addProduct(p: Product) {
  if (!productCache) productCache = [];
  productCache.push(p);
  await lsSet(PRODUCTS_KEY, productCache);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.id === id);
}

export async function getProductsByType(type?: "design" | "material"): Promise<Product[]> {
  const products = await getProducts();
  if (!type) return products;
  return products.filter((p) => p.type === type);
}

// ==========================
// Reset DB
// ==========================
export async function resetDB() {
  userCache = [...seedUsers];
  designCache = [];
  productCache = [];
  await lsSet(USERS_KEY, seedUsers);
  await lsSet(DESIGNS_KEY, []);
  await lsSet(PRODUCTS_KEY, []);
}
