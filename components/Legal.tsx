export function Legal({ title, updated, children }: { title: string; updated?: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-prose px-5 pb-20 pt-32 md:pt-40 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_li]:mt-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:font-semibold [&_a]:text-deep [&_a]:underline [&_a]:underline-offset-4">
      <h1 className="text-[2.25rem] font-extrabold leading-tight md:text-5xl">{title}</h1>
      {updated && <p className="mt-2 text-[13px] text-muted">{updated}</p>}
      <p className="mt-4 rounded-[14px] bg-yellow px-4 py-3 text-[15px]">Draft for review. Have a lawyer check this page before you publish it.</p>
      <div className="mt-6 text-ink/90">{children}</div>
    </article>
  );
}
