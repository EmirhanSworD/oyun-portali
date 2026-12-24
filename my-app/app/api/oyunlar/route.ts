import { type NextRequest } from "next/server";
import { oyunlariGetir, oyunEkle } from "@/lib/oyunlar";

// GET /api/oyunlar veya /api/oyunlar?tur=Aksiyon
export async function GET(request: NextRequest) {
  const tur = request.nextUrl.searchParams.get("tur") ?? undefined;
  const liste = await oyunlariGetir(tur);
  return Response.json(liste);
}

// POST /api/oyunlar  gövde: { "baslik": "...", "tur": "...", "aciklama": "..." }
export async function POST(request: Request) {
  const govde = await request.json();
  if (!govde.baslik || !govde.tur) {
    return Response.json({ hata: "baslik ve tur zorunludur" }, { status: 400 });
  }
  const yeni = await oyunEkle({
    baslik: String(govde.baslik),
    tur: String(govde.tur),
    aciklama: String(govde.aciklama ?? ""),
  });
  return Response.json(yeni, { status: 201 });
}
