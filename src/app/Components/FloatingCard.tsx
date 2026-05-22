export default function FloatingCard({
  text,
  children,
  icon,
  color,
  rotate,
  rotation,
  className,
}: Readonly<{
  text?: string;
  children?: React.ReactNode;
  icon?: React.ReactNode;
  color: string;
  rotate?: string;
  rotation?: string;
  className: string;
}>) {
  const tiltClass = rotate ?? rotation ?? "";
  const content = children ?? text;

  return (
    <div
      className={`
        absolute
        px-10
        py-5
        rounded-full
        text-white
        text-2xl
        font-semibold
        shadow-xl
        text-center


        ${color}
        ${tiltClass}
        ${className}
      `}
    >
      <div className="inline-flex  items-center gap-2">
        {icon}
        {content}
      </div>
    </div>
  );
}
