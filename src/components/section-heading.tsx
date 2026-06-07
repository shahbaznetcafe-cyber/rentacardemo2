export function SectionHeading({
  eyebrow,
  title,
  copy
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <p className="text-sm font-black uppercase tracking-[0.16em] text-gold">{eyebrow}</p> : null}
      <h2 className="mt-2 text-3xl font-black tracking-normal text-ink md:text-4xl">{title}</h2>
      {copy ? <p className="mt-3 text-base leading-7 text-gray-650 md:text-lg">{copy}</p> : null}
    </div>
  );
}
