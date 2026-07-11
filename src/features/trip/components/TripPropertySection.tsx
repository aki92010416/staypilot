import Link from "next/link";
import type { ReactNode } from "react";

interface TripPropertySectionProps {
  tripId: string;
  children: ReactNode;
}

export function TripPropertySection({ tripId, children }: TripPropertySectionProps) {
  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">候選住宿</h2>
        <span className="flex gap-4">
          <Link
            href={`/trips/${tripId}/compare`}
            className="text-sm underline underline-offset-4 hover:no-underline"
          >
            比較房源
          </Link>
          <Link
            href={`/trips/${tripId}/vote`}
            className="text-sm underline underline-offset-4 hover:no-underline"
          >
            排序投票
          </Link>
          <Link
            href={`/trips/${tripId}/decision`}
            className="text-sm underline underline-offset-4 hover:no-underline"
          >
            推薦結果
          </Link>
        </span>
      </div>
      <p className="text-muted-foreground mt-1">查看這趟行程目前考慮中的房源。</p>
      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </section>
  );
}
