export default function PageIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="pageIntro">
      <p className="eyebrow">
        <span className="dot" /> {label}
      </p>
      <h1>
        {title}
        <span className="accent">.</span>
      </h1>
      <p>{description}</p>
    </div>
  );
}