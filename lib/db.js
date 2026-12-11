import { neon } from "@neondatabase/serverless";

// Kredensial hanya dari environment variable
export function db() {
  return neon(process.env.DATABASE_URL);
}

export async function siapkanTabel(sql) {
  try {
    await sql`create table if not exists produk (
      id serial primary key,
      nama text not null,
      harga integer not null check (harga >= 0),
      deskripsi text not null default '',
      dibuat timestamptz not null default now()
    )`;
  } catch (e) {
    // dua permintaan bersamaan bisa bertabrakan saat membuat tabel
    console.warn("siapkanTabel:", e.message);
  }
}
