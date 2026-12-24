import { Suspense } from "react";
import { redirect } from "next/navigation";
import { girisGerekli } from "@/lib/dal";
import GorevFormu from "./GorevFormu";

async function YeniGorevIcerik() {
  const kullanici = await girisGerekli();
  if (kullanici.rol !== "yonetici") redirect("/gorevler");

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Yeni görev</h1>
      <GorevFormu />
    </main>
  );
}

export default function YeniGorevSayfasi() {
  return (
    <Suspense fallback={<main className="p-6">Yükleniyor...</main>}>
      <YeniGorevIcerik />
    </Suspense>
  );
}
