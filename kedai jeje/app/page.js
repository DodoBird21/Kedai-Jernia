import { revalidatePath } from "next/cache";
import { db, siapkanTabel } from "../lib/db";

export const dynamic = "force-dynamic";

// GANTI dengan data kamu
const NAMA = "Jernia Hartati Ndraha";
const NIM = "241011701346";

async function tambah(formData) {
  "use server";
  const nama = String(formData.get("nama") ?? "").trim().slice(0, 80);
  const harga = Number(formData.get("harga"));
  const deskripsi = String(formData.get("deskripsi") ?? "").trim().slice(0, 200);
  if (!nama || !Number.isInteger(harga) || harga < 0 || harga > 100000000) return;
  const sql = db();
  await sql`insert into produk (nama, harga, deskripsi) values (${nama}, ${harga}, ${deskripsi})`;
  revalidatePath("/");
}

export default async function Halaman() {
  const sql = db();
  await siapkanTabel(sql);
  const produk = await sql`select * from produk order by id desc`;
  return (
    <main>
      <header>
        <h1>Dapur Kue Jernia</h1>
        <p>Kue rumahan, dibuat sesuai pesanan.</p>
      </header>
      <div className="isi">
        <form action={tambah}>
          <h2>Tambah produk</h2>
          <label>Nama produk<input name="nama" required maxLength={80} /></label>
          <label>Harga (Rp)<input name="harga" type="number" min="0" max="100000000" required /></label>
          <label>Deskripsi<textarea name="deskripsi" maxLength={200} /></label>
          <button>Simpan produk</button>
        </form>
        <section>
          <h2>Daftar produk ({produk.length})</h2>
          {produk.length === 0 && <p>Belum ada produk. Tambahkan yang pertama.</p>}
          <ul>
            {produk.map((p) => (
              <li key={p.id}>
                <div><b>{p.nama}</b><small>{p.deskripsi}</small></div>
                <strong>Rp{p.harga.toLocaleString("id-ID")}</strong>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <footer>Dibuat oleh {Jernia}, NIM {241011701346}. Tugas Cloud Computing, di-deploy di Vercel.</footer>
    </main>
  );
}
