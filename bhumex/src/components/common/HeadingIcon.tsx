import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export function HeadingIcon({
  icon: Icon,
  children,
}: {
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Icon
        size={18}
        strokeWidth={1.5}
        className="shrink-0 text-[#5328c8]"
        aria-hidden="true"
      />
      <span>{children}</span>
    </span>
  );
}
