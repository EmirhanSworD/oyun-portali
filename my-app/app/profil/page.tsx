import { Suspense } from "react";
import { girisGerekli } from "@/lib/dal";
import { kullaniciTamamlamalariniGetir } from "@/lib/gorevler";
import { cikisYap } from "../hesap/actions";

async function ProfilIcerik() {
  const kullanici = await girisGerekli(); // proxy olsa da olmasa da kontrol burada
  const { gorevler, toplamXp } = await kullaniciTamamlamalariniGetir(
    kullanici.id
  );

  return (
    <main className="p-6 space-y-6 max-w-xl">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Merhaba, {kullanici.ad}</h1>
        <p>
          Rolün:{" "}
          <b>{kullanici.rol === "yonetici" ? "Yönetici" : "Oyuncu"}</b>
        </p>
        <p>
          Toplam XP: <b>{toplamXp} XP</b>
        </p>
      </div>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Tamamlanan Görevler</h2>
        {gorevler.length === 0 ? (
          <p className="text-sm text-slate-500">
            Henüz tamamlanmış görev yok.
          </p>
        ) : (
          <ul className="space-y-2">
            {gorevler.map((g) => (
              <li
                key={g.gorevId}
                className="p-3 rounded-lg border dark:border-slate-700 flex items-center justify-between"
              >
                <span className="font-medium">{g.baslik}</span>
                <span className="text-sm text-emerald-500 font-semibold">
                  +{g.xp} XP
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <form action={cikisYap}>
        <button className="border px-4 py-2 rounded">Çıkış yap</button>
      </form>
    </main>
  );
}

export default function ProfilSayfasi() {
  return (
    <Suspense fallback={<main className="p-6">Yükleniyor...</main>}>
      <ProfilIcerik />
    </Suspense>
  );
}
