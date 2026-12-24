export interface Oyun {
  id: number;
  baslik: string;
  tur: string;
  aciklama: string;
}

// Şimdilik bellekte; Route Handler'lar ve sayfalar aynı diziyi görsün diye globalThis üzerinde tutulur
const depo = globalThis as unknown as { oyunlar?: Oyun[] };
depo.oyunlar ??= [
  {
    id: 1,
    baslik: "Uzay Avcısı",
    tur: "Aksiyon",
    aciklama: "Galaksiyi istilacılardan koru.",
  },
  {
    id: 2,
    baslik: "Bulmaca Krallığı",
    tur: "Bulmaca",
    aciklama: "100 bölümlük mantık macerası.",
  },
  {
    id: 3,
    baslik: "Orman Koşusu",
    tur: "Platform",
    aciklama: "Engelleri aş, rekoru kır.",
  },
];

const oyunlar = depo.oyunlar;

export async function oyunlariGetir(tur?: string): Promise<Oyun[]> {
  if (!tur) return oyunlar;
  return oyunlar.filter((o) => o.tur.toLowerCase() === tur.toLowerCase());
}

export async function oyunGetir(id: number): Promise<Oyun | undefined> {
  return oyunlar.find((o) => o.id === id);
}

export async function oyunEkle(veri: Omit<Oyun, "id">): Promise<Oyun> {
  const yeni: Oyun = {
    id: Math.max(0, ...oyunlar.map((o) => o.id)) + 1,
    ...veri,
  };
  oyunlar.push(yeni);
  return yeni;
}
