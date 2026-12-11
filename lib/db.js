import { neon } from "@neondatabase/serverless";

// Kredensial hanya dari environment variable
export function db() {
  const url = [
    process.env.DATABASE_URL,
    process.env.POSTGRES_URL,
    process.env.DATABASE_URL_UNPOOLED,
  ].find((v) => v?.startsWith("postgres"));
  if (!url) throw new Error("Tidak ada alamat database yang valid");
  return neon(url);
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
    console.warn("siapkanTabel:", e.message);
  }
}
