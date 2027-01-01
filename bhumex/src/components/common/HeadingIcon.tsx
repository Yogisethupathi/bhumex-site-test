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
    <span className="inline-flex items-start gap-3">
      <span
        className="mt-[0.16em] inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#5328c8]/15 bg-[#5328c8]/[0.06] text-[#5328c8]"
        aria-hidden="true"
      >
        <Icon size={17} strokeWidth={1.6} />
      </span>
      <span>{children}</span>
    </span>
  );
}
