type OyunKartiProps = {
  baslik: string;
  tur: string;
};

export default function OyunKarti({ baslik, tur }: OyunKartiProps) {
  return (
    <article className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors bg-white dark:bg-slate-900">
      <h2 className="text-lg font-semibold">{baslik}</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{tur}</p>
    </article>
  );
}
