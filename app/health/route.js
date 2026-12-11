import { db } from "../../lib/db";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await db()`select 1`;
    return Response.json({ status: "ok", database: "terhubung" });
  } catch {
    return Response.json({ status: "error", database: "tidak terhubung" }, { status: 503 });
  }
}
