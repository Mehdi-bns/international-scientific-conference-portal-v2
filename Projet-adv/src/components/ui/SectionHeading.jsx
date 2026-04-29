export default function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl space-y-2">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="font-headline text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
          {title}
        </h2>
        {description ? <p className="text-base text-soft">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
