export default function SectionHeading({
  eyebrow,
  title,
  description,
}) {
  return (
    <div className="max-w-2xl">

      {eyebrow && (
        <p className="text-[10px] font-bold uppercase tracking-[2px] text-red-500">
          {eyebrow}
        </p>
      )}

      <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-gray-600">
          {description}
        </p>
      )}

    </div>
  );
}