import { db } from "../../lib/db";
export const dynamic = "force-dynamic";

export async function GET() {
  // hanya benar/salah, nilai rahasia tidak ditampilkan
  const cek = {};
  for (const k of ["DATABASE_URL", "POSTGRES_URL", "DATABASE_URL_UNPOOLED"]) {
    const v = process.env[k];
    cek[k] = !v ? "tidak ada" : v.startsWith("postgres") ? "format benar" : "format salah";
  }
  try {
    const sql = db();
    await sql`select count(*) from produk`;
    return Response.json({ status: "ok", database: "terhubung", cek });
  } catch (e) {
    return Response.json({ status: "error", pesan: e.message, cek }, { status: 503 });
  }
}
