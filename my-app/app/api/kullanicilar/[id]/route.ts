import { kullaniciRolGuncelle } from "@/lib/kullanicilar";
import { RolGuncelleSemasi } from "@/lib/semalar";
import { dogrulamaHatasi, govdeOku, hata, idOku, yetkiKontrol } from "@/lib/api";

type Baglam = { params: Promise<{ id: string }> };

// Bonus ödev: PATCH /api/kullanicilar/[id] (yalnızca yönetici)
export async function PATCH(request: Request, { params }: Baglam) {
  const yetki = await yetkiKontrol("yonetici");
  if ("yanit" in yetki) return yetki.yanit;

  const id = idOku((await params).id);
  if (id === null) return hata(400, "Geçersiz id");

  const govde = await govdeOku(request);
  if (govde === undefined) {
    return hata(400, "İstek gövdesi geçerli JSON olmalı");
  }

  const sonuc = RolGuncelleSemasi.safeParse(govde);
  if (!sonuc.success) return dogrulamaHatasi(sonuc.error);

  const guncel = await kullaniciRolGuncelle(id, sonuc.data.rol);
  if (!guncel) return hata(404, "Kullanıcı bulunamadı");

  return Response.json({
    id: guncel.id,
    ad: guncel.ad,
    rol: guncel.rol,
  });
}
