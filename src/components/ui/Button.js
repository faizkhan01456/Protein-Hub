import Link from "next/link";

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}) {
  const styles = {
    primary:
      "bg-red-600 text-white hover:bg-red-500",
    secondary:
      "border border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.07]",
    green:
      "bg-green-600 text-white hover:bg-green-500",
  };

  const classes = `
    inline-flex h-12 items-center justify-center rounded-xl
    px-5 text-xs font-extrabold transition
    ${styles[variant] || styles.primary}
    ${className}
  `;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes}>
      {children}
    </button>
  );
}