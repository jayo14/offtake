import { cn } from "@/lib/utils";

interface MaterialIconProps {
  name: string;
  className?: string;
  filled?: boolean;
  size?: number;
}

export function MaterialIcon({
  name,
  className,
  filled = false,
  size,
}: MaterialIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "material-symbols-rounded select-none leading-none inline-flex items-center justify-center shrink-0",
        className
      )}
      style={{
        fontSize: size ? `${size}px` : undefined,
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' 450, 'GRAD' 0, 'opsz' 24`,
      }}
    >
      {name}
    </span>
  );
}
