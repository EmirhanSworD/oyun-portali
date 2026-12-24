import { revalidatePath } from "next/cache";
import { gorevGetir, gorevTamamla } from "@/lib/gorevler";
import { hata, idOku, yetkiKontrol } from "@/lib/api";

type Baglam = { params: Promise<{ id: string }> };

// POST /api/gorevler/[id]/tamamla (yalnızca giriş yapmış kullanıcı; rol şartı yok)
export async function POST(_request: Request, { params }: Baglam) {
  const yetki = await yetkiKontrol();
  if ("yanit" in yetki) return yetki.yanit;

  const id = idOku((await params).id);
  if (id === null) return hata(400, "Geçersiz id");

  const gorev = await gorevGetir(id);
  if (!gorev) return hata(404, "Görev bulunamadı");
  if (!gorev.aktif) return hata(409, "Pasif görev tamamlanamaz");

  const kayit = await gorevTamamla(yetki.kullanici.id, gorev);
  if (!kayit) {
    return hata(409, "Bu görevi zaten tamamladınız");
  }

  revalidatePath("/profil");
  return Response.json({
    kullaniciId: yetki.kullanici.id,
    oyuncu: yetki.kullanici.ad,
    gorevId: gorev.id,
    kazanilanXp: gorev.xp,
  });
}
