import { Plus } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/shared/lib/utils";

interface TripActionsProps {
  tripId: string;
}

export function TripActions({ tripId }: TripActionsProps) {
  const actions = [
    { href: `/trips/${tripId}/compare`, label: "比較住宿" },
    { href: `/trips/${tripId}/vote`, label: "開始投票" },
    { href: `/trips/${tripId}/decision`, label: "查看推薦結果" },
  ];

  return (
    <nav aria-label="行程主要操作" className="flex flex-wrap gap-2">
      <Link
        href={`/trips/${tripId}/add-property`}
        className={cn(buttonVariants({ variant: "default" }))}
      >
        <Plus aria-hidden="true" />
        新增住宿
      </Link>
      {actions.map(({ href, label }) => (
        <Link key={href} href={href} className={cn(buttonVariants({ variant: "outline" }))}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
