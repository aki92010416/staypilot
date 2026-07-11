import type { ReactNode } from "react";

interface TripPropertySectionProps {
  children: ReactNode;
}

export function TripPropertySection({ children }: TripPropertySectionProps) {
  return (
    <section>
      <h2 className="text-lg font-semibold">候選住宿</h2>
      <p className="text-muted-foreground mt-1">查看這趟行程目前考慮中的房源。</p>
      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </section>
  );
}
