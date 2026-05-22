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
        px-6 lg:px-[2.77vw]
        py-3 lg:py-[1.38vw]
        rounded-full
        text-white
        text-base lg:text-[1.66vw]
        font-semibold
        shadow-xl
        text-center
        hover:scale-105
        transition-all
        duration-300
        animate-[float_5s_ease-in-out_infinite]


        ${color}
        ${tiltClass}
        ${className}
      `}
    >
      <div className="inline-flex items-center gap-2 lg:gap-[0.55vw]">
        {icon}
        {content}
      </div>
    </div>
  );
}
