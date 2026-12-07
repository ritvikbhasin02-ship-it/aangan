export function PageHeader({ title, lede }: { title: string; lede?: string }) {
  return (
    <header className="border-b border-indigo/15 bg-sage/10">
      <div className="mx-auto max-w-5xl px-5 py-14 sm:py-20">
        <h1 className="text-4xl sm:text-5xl font-semibold">{title}</h1>
        {lede ? <p className="mt-4 max-w-2xl text-lg text-ink/85">{lede}</p> : null}
      </div>
    </header>
  );
}
