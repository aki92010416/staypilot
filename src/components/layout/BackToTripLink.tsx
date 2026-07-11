import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { cn } from "@/shared/lib/utils";

interface BackToTripLinkProps {
  tripId: string;
  className?: string;
}

export function BackToTripLink({ tripId, className }: BackToTripLinkProps) {
  return (
    <Link
      href={`/trips/${tripId}`}
      className={cn(
        "text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm underline underline-offset-4 hover:no-underline",
        className
      )}
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      返回旅程
    </Link>
  );
}
