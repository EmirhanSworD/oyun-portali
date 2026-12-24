import { Suspense } from "react";
import { notFound } from "next/navigation";
import { oyunGetir } from "@/lib/oyunlar";

async function OyunDetayIcerik({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const oyun = await oyunGetir(Number(id));
  if (!oyun) notFound();

  return (
    <main className="p-6 space-y-2">
      <h1 className="text-3xl font-bold">{oyun.baslik}</h1>
      <p className="text-sm text-slate-500">Tür: {oyun.tur}</p>
      <p>{oyun.aciklama}</p>
    </main>
  );
}

export default function OyunDetay({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<main className="p-6">Yükleniyor...</main>}>
      <OyunDetayIcerik params={params} />
    </Suspense>
  );
}
